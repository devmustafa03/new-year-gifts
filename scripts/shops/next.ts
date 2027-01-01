/**
 * Hands out the next shops, best first.
 *
 *   node scripts/shops/next.ts <how many> [--scouted] [--country US] [--sector pharma]
 *
 * Without --scouted: shops that nobody has looked up yet. With it: shops that were looked up and
 * should get a site, with the facts that were found.
 *
 * data/private/scouted/*.json holds what was found about each shop, and data/private/checked.csv one
 * line for each shop that is finished with: id,verdict,folder,reason.
 */
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import type { Shop } from "./shop.ts";

const SCOUTED = "data/private/scouted";

interface Scouted {
  id: string;
  verdict: "go" | "drop";
  reason: string;
  facts: { fact: string; url: string; read: boolean }[];
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    scouted: { type: "boolean", default: false },
    country: { type: "string" },
    sector: { type: "string" },
  },
});
const many = Number(positionals[0]);
if (!Number.isInteger(many) || many < 1) {
  throw new Error("Usage: node scripts/shops/next.ts <how many> [--scouted] [--country US]");
}

const readJson = async <Value>(file: string) => JSON.parse(await readFile(file, "utf8")) as Value;

const shops = await readJson<Shop[]>("data/private/leads.json");
const files = (await readdir(SCOUTED)).filter((file) => file.endsWith(".json"));
const notes = await Promise.all(files.map((file) => readJson<Scouted[]>(join(SCOUTED, file))));
const scouted = new Map(notes.flat().map((note) => [note.id, note]));
const lines = (await readFile("data/private/checked.csv", "utf8")).split("\n");
const finished = new Set(lines.map((line) => line.split(",")[0]));

const next = shops
  .filter(({ id }) => !finished.has(id))
  .filter(({ id }) => (values.scouted ? scouted.get(id)?.verdict === "go" : !scouted.has(id)))
  .filter(({ country }) => !values.country || country === values.country)
  .filter(({ sector }) => !values.sector || sector === values.sector)
  .slice(0, many);

// The owner's email address is left out: nobody needs it to make the site.
for (const shop of next) {
  const { id, name, kind, street, city, state, postcode, phone, lat, lon } = shop;
  const where = [street, city, state, postcode].filter(Boolean).join(", ") || "no address";
  const facts = scouted.get(id)?.facts ?? [];
  process.stdout.write(
    `${id} | ${name} | ${kind} | ${where} | ${phone || "no phone"} | ${lat},${lon} | ` +
      `hours: ${shop.openingHours || "none"} | ${shop.social || "no social page"}\n` +
      (shop.description ? `    listing: ${shop.description}\n` : "") +
      facts
        .map(({ fact, url, read }) => `    ${read ? "read" : "seen"}: ${fact} ${url}\n`)
        .join(""),
  );
}
