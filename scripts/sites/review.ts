/**
 * Checks shops before they are published: the words, then the built page on four screens.
 *
 *   node scripts/sites/review.ts <folder name>...
 *
 * Prints what is wrong, and saves every screen on one sheet, desktop above phone, to be looked at:
 * data/private/work/<folder name>/film.jpg
 */
import { spawn } from "node:child_process";
import { readFile, rm } from "node:fs/promises";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import type { Browser } from "playwright-core";
import sharp from "sharp";
import { neverCloses } from "../../src/lib/opening-hours.ts";
import type { Story } from "../../src/story/story.ts";
import { blanksIn, measure } from "../screenshots/measure.ts";
import {
  openChrome,
  photograph,
  sheetOf,
  visit,
  type Business,
  type Device,
} from "../screenshots/screens.ts";
import { serveBuild } from "../screenshots/serve.ts";
import { mapPool } from "../shops/map-pool.ts";
import { problemsIn } from "./story-rules.ts";

const BASE = "/new-year-gifts";
const AT_ONCE = 3;
const SHEET_WIDTH = 1500;
const SHEET_GAP = 12;
const ACROSS = { desktop: 4, phone: 10 } as const;

const readJson = async (...path: string[]) =>
  JSON.parse(await readFile(join(...path), "utf8")) as unknown;

async function wordsOf(slug: string, business: Business): Promise<string[]> {
  const folder = join("src/sites", slug);
  const { default: story } = (await import(pathToFileURL(resolve(folder, "story.ts")).href)) as {
    default: Story;
  };
  const [pictures, landmarks, oldMap, notes] = await Promise.all([
    readJson(folder, "pictures.json"),
    readJson(folder, "landmarks.json") as Promise<{ name: string }[]>,
    readJson(folder, "old-map.json") as Promise<{ year: number } | null>,
    readFile(join("data/private/work", slug, "facts.md"), "utf8").catch(() => {
      throw new Error(
        `Write down where the facts come from first: data/private/work/${slug}/facts.md`,
      );
    }),
  ]);
  return problemsIn(story, {
    country: business.country,
    pictures: Object.keys(pictures as object),
    landmarks: landmarks.map(({ name }) => name),
    hasHours: business.week !== null,
    neverCloses: business.week !== null && neverCloses(business.week),
    oldMapYear: oldMap?.year ?? null,
    notes,
  });
}

function build(slug: string): Promise<void> {
  const astro = spawn("node_modules/.bin/astro", ["build"], {
    env: { ...process.env, SHOP: slug },
    stdio: ["ignore", "pipe", "pipe"],
  });
  const output: Buffer[] = [];
  astro.stdout.on("data", (part: Buffer) => output.push(part));
  astro.stderr.on("data", (part: Buffer) => output.push(part));
  return new Promise((done, fail) => {
    astro.on("error", fail);
    astro.on("exit", (code) => {
      if (code === 0) done();
      else
        fail(
          new Error(`The page can't be built:\n${Buffer.concat(output).toString().slice(-1500)}`),
        );
    });
  });
}

/** Saves pictures of the same width one above the other. */
async function stack(pictures: readonly Buffer[], file: string): Promise<void> {
  const sizes = await Promise.all(pictures.map((picture) => sharp(picture).metadata()));
  const tops = sizes.map((_, index) =>
    sizes.slice(0, index).reduce((sum, { height }) => sum + height + SHEET_GAP, 0),
  );
  const height = (tops.at(-1) ?? 0) + (sizes.at(-1)?.height ?? 0);
  await sharp({ create: { width: SHEET_WIDTH, height, channels: 3, background: "#e0218a" } })
    .composite(pictures.map((input, index) => ({ input, left: 0, top: tops[index] ?? 0 })))
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(file);
}

async function pageOf(slug: string, business: Business, browser: Browser): Promise<string[]> {
  const folder = join(".builds", slug);
  await build(slug);
  const site = await serveBuild([folder, "public"], BASE);
  try {
    const on = async (device: Device, filmed: boolean) => {
      const { result, problems } = await visit(
        browser,
        `${site.url}/${slug}/`,
        business,
        device,
        async (page) => {
          const faults = await measure(page);
          return { faults, screens: filmed ? await photograph(page) : null };
        },
      );
      const blanks = result.screens ? await blanksIn(result.screens) : [];
      const found = [...problems, ...result.faults, ...blanks].map((line) => `${device}: ${line}`);
      return { found, screens: result.screens };
    };
    const [desktop, laptop, tablet, phone] = await Promise.all([
      on("desktop", true),
      on("laptop", false),
      on("tablet", false),
      on("phone", true),
    ]);
    const sheets = await Promise.all(
      (
        [
          [desktop.screens, ACROSS.desktop],
          [phone.screens, ACROSS.phone],
        ] as const
      ).flatMap(([screens, across]) => (screens ? [sheetOf(screens, across, SHEET_WIDTH)] : [])),
    );
    await stack(sheets, join("data/private/work", slug, "film.jpg"));
    return [desktop, laptop, tablet, phone].flatMap(({ found }) => found);
  } finally {
    site.close();
    await rm(folder, { recursive: true, force: true });
  }
}

const slugs = process.argv.slice(2);
if (slugs.length === 0) throw new Error("Usage: node scripts/sites/review.ts <folder name>...");

const browser = await openChrome();
try {
  const reports = await mapPool(slugs, AT_ONCE, async (slug) => {
    const business = (await readJson("src/sites", slug, "business.json")) as Business;
    const [words, page] = await Promise.all([
      wordsOf(slug, business),
      pageOf(slug, business, browser),
    ]);
    const problems = [...words, ...page];
    return [`${slug}: ${problems.length || "no"} problems`, ...problems].join("\n  ! ");
  });
  process.stdout.write(`${reports.join("\n")}\n`);
  process.exitCode = reports.every((report) => report.endsWith(": no problems")) ? 0 : 1;
} finally {
  await browser.close();
}
