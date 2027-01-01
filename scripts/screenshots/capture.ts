/**
 * Saves one long picture per built site, named after the business.
 *
 *   node scripts/screenshots/capture.ts <folder name>... --out <folder> [--phone]
 */
import { mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { mapPool } from "../shops/map-pool.ts";
import { openChrome, photograph, stitch, visit, type Business } from "./screens.ts";
import { serveBuild } from "./serve.ts";

const BASE = "/new-year-gifts";
const AT_ONCE = 4;

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { out: { type: "string" }, phone: { type: "boolean", default: false } },
});
const { out, phone } = values;
if (positionals.length === 0 || !out) {
  throw new Error("Usage: capture.ts <folder name>... --out <folder> [--phone]");
}
await mkdir(out, { recursive: true });

function pictureName({ name, city, state }: Business): string {
  const town = [city, state].filter(Boolean).join(" ");
  const words = [name, town].filter(Boolean).join(", ");
  return `${words.replace(/[/\\:*?"<>|]/g, "-")}${phone ? " (phone)" : ""}.jpg`;
}

const site = await serveBuild(["dist"], BASE);
const browser = await openChrome();
try {
  const reports = await mapPool(positionals, AT_ONCE, async (slug) => {
    const business = JSON.parse(
      await readFile(join("src/sites", slug, "business.json"), "utf8"),
    ) as Business;
    const { result: screens, problems } = await visit(
      browser,
      `${site.url}/${slug}/`,
      business,
      phone ? "phone" : "desktop",
      (page) => photograph(page, "png"),
    );
    await stitch(screens)
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(join(out, pictureName(business)));
    return [`${slug}: ${screens.shots.length} screens`, ...problems].join("\n  ! ");
  });
  process.stdout.write(`${reports.join("\n")}\n`);
} finally {
  await browser.close();
  site.close();
}
