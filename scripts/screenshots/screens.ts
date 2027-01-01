import { chromium, type Browser, type Page } from "playwright-core";
import sharp, { type Sharp } from "sharp";
import { shopStatus, type Week } from "../../src/lib/opening-hours.ts";

export const DEVICES = {
  desktop: { width: 1440, height: 900 },
  /** What a browser leaves of the screen of a Windows laptop that shows everything at 150%. */
  laptop: { width: 1280, height: 600 },
  tablet: { width: 768, height: 1024 },
  phone: { width: 390, height: 844 },
  /** What a browser leaves of the screen of a common Android phone. */
  handset: { width: 360, height: 640 },
  /** An iPhone whose owner asked for less motion: no camera, two still pictures. */
  still: { width: 390, height: 664, reducedMotion: "reduce" },
  /** The picture that a chat app shows beside a link. */
  preview: { width: 1200, height: 630 },
} as const;
export type Device = keyof typeof DEVICES;
const SMALLEST_TABLET = 600;

/** Long enough for the scroll to reach the camera. */
const SETTLE_MS = 450;
/** Long enough for the last thing on the page to finish arriving. */
const ARRIVE_MS = 1_400;
const GLANCE_MS = 60;
const LABEL_HEIGHT = 20;

export interface Business {
  name: string;
  country: string;
  city?: string;
  state?: string;
  timeZone: string;
  week: Week | null;
}

export interface Screens {
  width: number;
  height: number;
  length: number;
  shots: Buffer[];
}

export const openChrome = () => chromium.launch({ channel: "chrome" });

/** A moment when the shop is open with time to spare, so its light is on in the picture. */
export function openMoment({ week, timeZone }: Pick<Business, "week" | "timeZone">): Date {
  const hours = Array.from(
    { length: 24 * 7 },
    (_, hour) => new Date(Date.UTC(2027, 0, 4, hour, 18)),
  );
  const open = hours.find((moment) => {
    const status = week && shopStatus(week, moment, timeZone);
    return status?.open && status.minutes > 90;
  });
  return open ?? new Date(Date.UTC(2027, 0, 4, 18));
}

/** A page behind another one never gets to the end of a fade by itself. */
const endFades = (page: Page) =>
  page.evaluate(() => {
    const fades = document
      .getAnimations()
      .filter(({ timeline }) => timeline === document.timeline)
      .filter(({ effect }) => effect?.getComputedTiming().iterations !== Infinity);
    fades.forEach((fade) => fade.finish());
  });

/** Opens a page as a visitor with that device would, and hands over whatever went wrong. */
export async function visit<Result>(
  browser: Browser,
  url: string,
  business: Business,
  device: Device,
  look: (page: Page) => Promise<Result>,
): Promise<{ result: Result; problems: string[] }> {
  const { width, height, ...settings } = DEVICES[device];
  const context = await browser.newContext({
    viewport: { width, height },
    isMobile: width < SMALLEST_TABLET,
    ...settings,
  });
  try {
    const page = await context.newPage();
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(error.message));
    page.on("requestfailed", (request) => problems.push(`failed: ${request.url()}`));
    page.on("response", (reply) => {
      if (reply.status() >= 400) problems.push(`${reply.status()}: ${reply.url()}`);
    });
    await page.clock.setFixedTime(openMoment(business));
    await page.goto(url, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    await endFades(page);
    return { result: await look(page), problems };
  } finally {
    await context.close();
  }
}

const scrollTo = (page: Page, top: number) =>
  page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top);

/** Waits for the camera and the words on the screen to catch up, however busy the computer is. */
async function settle(page: Page): Promise<void> {
  await page.waitForTimeout(SETTLE_MS);
  await page.evaluate(async () => {
    const frame = () => new Promise(requestAnimationFrame);
    const camera = () =>
      [...document.querySelectorAll<HTMLElement>("[data-layer]")]
        .map(({ style }) => style.scale)
        .join();
    // As in reveal.ts: words come in once they are a tenth of the screen above its edge.
    const wordsToCome = () =>
      [...document.querySelectorAll(".is-waiting")].some(
        (words) =>
          words.checkVisibility() &&
          words.getBoundingClientRect().top < window.innerHeight * 0.9 - 1,
      );
    let before: string;
    do {
      before = camera();
      await frame();
      await frame();
    } while (wordsToCome() || camera() !== before);
  });
  await endFades(page);
}

/** Photographs a page the way a visitor scrolls it: one screen after another. */
export async function photograph(page: Page, type: "jpeg" | "png" = "jpeg"): Promise<Screens> {
  const { width, height } = page.viewportSize() ?? DEVICES.desktop;
  const length = await page.evaluate(() => document.documentElement.scrollHeight);
  const tops = Array.from({ length: Math.ceil(length / height) }, (_, index) => index * height);
  // Once through first: things arrive when they are scrolled to, and a picture can't wait for them.
  for (const top of tops) {
    await scrollTo(page, top);
    await page.waitForTimeout(GLANCE_MS);
  }
  await page.waitForTimeout(ARRIVE_MS);
  const shots: Buffer[] = [];
  for (const top of tops) {
    await scrollTo(page, top);
    await settle(page);
    const shot = await page.screenshot(type === "png" ? { type } : { type, quality: 90 });
    // The page stops before a full last screen, so keep only the part not seen yet.
    const unseen = Math.min(height, length - top);
    shots.push(
      unseen === height
        ? shot
        : await sharp(shot)
            .extract({ left: 0, top: height - unseen, width, height: unseen })
            .toBuffer(),
    );
  }
  return { width, height, length, shots };
}

/** The whole page as one long picture. */
export const stitch = ({ width, height, length, shots }: Screens): Sharp =>
  sharp({ create: { width, height: length, channels: 3, background: "#000" } }).composite(
    shots.map((input, index) => ({ input, left: 0, top: index * height })),
  );

const numberLabel = (index: number) =>
  Buffer.from(
    `<svg width="26" height="${LABEL_HEIGHT}"><rect width="26" height="${LABEL_HEIGHT}"/><text x="4" y="15" font-size="14" font-family="Helvetica" fill="#fff">${index}</text></svg>`,
  );

/** The same screens side by side and smaller, numbered from 0, for checking by eye. */
export async function sheetOf(
  { width, height, shots }: Screens,
  columns: number,
  sheetWidth: number,
): Promise<Buffer> {
  const gap = 6;
  const cell = Math.floor((sheetWidth - gap * (columns - 1)) / columns);
  const row = Math.round((cell * height) / width);
  const small = await Promise.all(
    shots.map(async (shot, index) => {
      const { data, info } = await sharp(shot)
        .resize({ width: cell })
        .png()
        .toBuffer({ resolveWithObject: true });
      if (info.height < LABEL_HEIGHT) return data;
      return sharp(data)
        .composite([{ input: numberLabel(index), left: 0, top: 0 }])
        .png()
        .toBuffer();
    }),
  );
  const rows = Math.ceil(shots.length / columns);
  return sharp({
    create: {
      width: sheetWidth,
      height: rows * (row + gap) - gap,
      channels: 3,
      background: "#e0218a",
    },
  })
    .composite(
      small.map((input, index) => ({
        input,
        left: (index % columns) * (cell + gap),
        top: Math.floor(index / columns) * (row + gap),
      })),
    )
    .png()
    .toBuffer();
}
