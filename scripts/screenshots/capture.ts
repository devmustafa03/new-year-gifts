/**
 * Photographs built sites the way a visitor scrolls them: one screen after another.
 *
 *   node scripts/screenshots/capture.ts <folder name>... [--out <folder>] [--sheet <folder>] [--phone]
 *
 * --out saves one long picture per site, named after the business.
 * --sheet saves the same screens side by side and smaller, for checking by eye.
 */
import { mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { chromium, type Browser } from "playwright-core";
import sharp from "sharp";
import { shopStatus, type Week } from "../../src/lib/opening-hours.ts";
import { mapPool } from "../shops/map-pool.ts";
import { serveBuild } from "./serve.ts";

const BASE = "/new-year-gifts";
const SCREENS = { desktop: [1440, 900], phone: [390, 844] } as const;
/** Long enough for the camera to catch up and the last item of a section to arrive. */
const SETTLE_MS = 900;
const AT_ONCE = 4;

interface Business {
  name: string;
  city?: string;
  state?: string;
  timeZone: string;
  week: Week | null;
}

/** A moment when the shop is open with time to spare, so its light is on in the picture. */
function openMoment({ week, timeZone }: Business): Date {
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

async function screensOf(browser: Browser, url: string, business: Business, phone: boolean) {
  const [width, height] = SCREENS[phone ? "phone" : "desktop"];
  const context = await browser.newContext({ viewport: { width, height }, isMobile: phone });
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
    const length = await page.evaluate(() => document.documentElement.scrollHeight);
    const sideways = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    if (sideways > 0) problems.push(`scrolls sideways by ${sideways} px`);
    const shots: Buffer[] = [];
    for (let top = 0; top < length; top += height) {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top);
      await page.waitForTimeout(SETTLE_MS);
      const shot = await page.screenshot({ type: "png" });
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
    return { width, height, length, shots, problems };
  } finally {
    await context.close();
  }
}

type Screens = Awaited<ReturnType<typeof screensOf>>;

async function saveLong({ width, height, length, shots }: Screens, file: string): Promise<void> {
  await sharp({ create: { width, height: length, channels: 3, background: "#000" } })
    .composite(shots.map((input, index) => ({ input, left: 0, top: index * height })))
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(file);
}

async function saveSheet({ width, height, shots }: Screens, file: string): Promise<void> {
  const columns = width > height ? 3 : 6;
  const cell = Math.round(1560 / columns);
  const row = Math.round((cell * height) / width);
  const rows = Math.ceil(shots.length / columns);
  const small = await Promise.all(
    shots.map((shot) =>
      sharp(shot)
        .resize({ width: cell - 8 })
        .png()
        .toBuffer(),
    ),
  );
  await sharp({
    create: { width: cell * columns, height: row * rows, channels: 3, background: "#e33" },
  })
    .composite(
      small.map((input, index) => ({
        input,
        left: (index % columns) * cell,
        top: Math.floor(index / columns) * row,
      })),
    )
    .jpeg({ quality: 80 })
    .toFile(file);
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    out: { type: "string" },
    sheet: { type: "string" },
    phone: { type: "boolean", default: false },
  },
});
if (positionals.length === 0 || (!values.out && !values.sheet)) {
  throw new Error(
    "Usage: capture.ts <folder name>... [--out <folder>] [--sheet <folder>] [--phone]",
  );
}
for (const folder of [values.out, values.sheet])
  if (folder) await mkdir(folder, { recursive: true });

const site = await serveBuild("dist", BASE);
const browser = await chromium.launch({ channel: "chrome" });
try {
  const reports = await mapPool(positionals, AT_ONCE, async (slug) => {
    const business = JSON.parse(
      await readFile(join("src/sites", slug, "business.json"), "utf8"),
    ) as Business;
    const screens = await screensOf(browser, `${site.url}/${slug}/`, business, values.phone);
    const kind = values.phone ? " (phone)" : "";
    if (values.out) {
      const town = [business.city, business.state].filter(Boolean).join(" ");
      const name = [business.name, town]
        .filter(Boolean)
        .join(", ")
        .replace(/[/\\:*?"<>|]/g, "-");
      await saveLong(screens, join(values.out, `${name}${kind}.jpg`));
    }
    if (values.sheet) {
      await saveSheet(screens, join(values.sheet, `${slug}${values.phone ? "-phone" : ""}.jpg`));
    }
    return `${slug}: ${screens.shots.length} screens${screens.problems.map((line) => `\n  ! ${line}`).join("")}`;
  });
  process.stdout.write(`${reports.join("\n")}\n`);
} finally {
  await browser.close();
  site.close();
}
