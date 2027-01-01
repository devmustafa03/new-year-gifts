/**
 * Saves one long picture per built site, named after the business, and the small picture that chat
 * apps show beside a link to it: public/<folder name>/share.jpg
 *
 *   node scripts/screenshots/capture.ts <folder name>... --out <folder> [--phone]
 */
import { existsSync } from "node:fs";
import { mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import type { Page } from "playwright-core";
import { mapPool } from "../shops/map-pool.ts";
import { readStory } from "../sites/read-story.ts";
import { openChrome, photograph, stitch, visit, type Business } from "./screens.ts";
import { serveBuild } from "./serve.ts";

const BASE = "/new-year-gifts";
const AT_ONCE = 4;
const SETTLE_MS = 600;
/**
 * Nothing goes by in one long picture: what waits on the screen for the words beside it would be
 * there twice, a sentence that lights up as it is read would stay half dark, and a row that walks
 * past would be cut wherever it happened to be.
 */
const ALL_AT_ONCE = `
  .year, .ledger > .side, [class~="lg:sticky"] { position: static !important }
  .spread > .view { position: relative !important; height: 100% !important }
  .statement span { animation: none !important }
  .strip, .strip > .window { height: auto !important }
  .strip > .window { position: static !important; display: block !important; padding-block: var(--spacing-section) !important }
  .strip .track { display: grid !important; gap: 4.5rem var(--spacing-gutter) !important; width: auto !important; animation: none !important }
  .strip .frame { width: auto !important }
  .strip .words { animation: none !important }
`;

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { out: { type: "string" }, phone: { type: "boolean", default: false } },
});
const { out, phone } = values;
if (positionals.length === 0 || !out) {
  throw new Error("Usage: capture.ts <folder name>... --out <folder> [--phone]");
}
await mkdir(out, { recursive: true });

/** The shop and the town as its page writes them: map listings forget capitals and name districts. */
async function pictureName(slug: string, { name, city, state }: Business): Promise<string> {
  const page = existsSync(join("src/sites", slug, "story.ts"))
    ? (await readStory(slug)).story
    : null;
  const words = page
    ? [page.name.join(" "), page.town]
    : [name, [city, state].filter(Boolean).join(" ")];
  return `${words.join(", ").replace(/[/\\:*?"<>|]/g, "-")}${phone ? " (phone)" : ""}.jpg`;
}

/** The first screen without its small print, which nobody could read at the size of a thumbnail. */
async function savePreview(page: Page, slug: string): Promise<void> {
  await page.addStyleTag({
    content: `
      [aria-label="About this website"] { display: none !important }
      main nav, [data-open-light], main .button { visibility: hidden !important }
    `,
  });
  await page.waitForTimeout(SETTLE_MS);
  await page.screenshot({ path: join("public", slug, "share.jpg"), type: "jpeg", quality: 80 });
}

const site = await serveBuild(["dist"], BASE);
const browser = await openChrome();
try {
  const reports = await mapPool(positionals, AT_ONCE, async (slug) => {
    const business = JSON.parse(
      await readFile(join("src/sites", slug, "business.json"), "utf8"),
    ) as Business;
    const url = `${site.url}/${slug}/`;
    const { result: screens, problems } = await visit(
      browser,
      url,
      business,
      phone ? "phone" : "desktop",
      async (page) => {
        await page.addStyleTag({ content: ALL_AT_ONCE });
        return photograph(page, "png");
      },
    );
    if (!phone) await visit(browser, url, business, "preview", (page) => savePreview(page, slug));
    await stitch(screens)
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(join(out, await pictureName(slug, business)));
    return [`${slug}: ${screens.shots.length} screens`, ...problems].join("\n  ! ");
  });
  process.stdout.write(`${reports.join("\n")}\n`);
} finally {
  await browser.close();
  site.close();
}
