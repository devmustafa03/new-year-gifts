/**
 * Hands out the next shops to look at, best first.
 *
 *   node scripts/shops/next.ts <how many> [--country US] [--sector pharma]
 *
 * Leaves out every shop in data/private/checked.csv, which holds one line for each shop that has been
 * looked at: id,verdict,folder,reason. The verdict is built, dropped or later.
 */
import { readFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import type { Shop } from "./shop.ts";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { country: { type: "string" }, sector: { type: "string" } },
});
const many = Number(positionals[0]);
if (!Number.isInteger(many) || many < 1) {
  throw new Error("Usage: node scripts/shops/next.ts <how many> [--country US] [--sector pharma]");
}

const shops = JSON.parse(await readFile("data/private/leads.json", "utf8")) as Shop[];
const lines = (await readFile("data/private/checked.csv", "utf8")).split("\n");
const checked = new Set(lines.map((line) => line.split(",")[0]));
const next = shops
  .filter(({ id }) => !checked.has(id))
  .filter(({ country }) => !values.country || country === values.country)
  .filter(({ sector }) => !values.sector || sector === values.sector)
  .slice(0, many);

// The owner's email address is left out: nobody needs it to make the site.
for (const shop of next) {
  const { id, name, kind, street, city, state, postcode, phone, lat, lon } = shop;
  const where = [street, city, state, postcode].filter(Boolean).join(", ") || "no address";
  process.stdout.write(
    `${id} | ${name} | ${kind} | ${where} | ${phone || "no phone"} | ${lat},${lon} | ` +
      `hours: ${shop.openingHours || "none"} | ${shop.social || "no social page"}\n`,
  );
}
