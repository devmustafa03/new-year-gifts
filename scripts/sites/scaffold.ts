/**
 * Gathers the public facts about one business, so its site can be written from what is true.
 *
 *   node scripts/sites/scaffold.ts <shop id> <folder name>
 *
 * Writes src/sites/<folder name>/{business,street-map}.json and place/aerial-*.avif, which are
 * published, and a brief with nearby landmarks and photos to data/private/work/<folder name>/.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import timeZoneAt from "@photostructure/tz-lookup";
import { parseOpeningHours } from "../../src/lib/opening-hours.ts";
import type { Shop } from "../shops/shop.ts";
import { picturesNear } from "../pictures/commons.ts";
import { saveContactSheet } from "../pictures/contact-sheet.ts";
import { saveAerials } from "../place/aerials.ts";
import { fetchStreets } from "../place/street-map.ts";

const [leadId, slug] = process.argv.slice(2);
if (!leadId || !slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  throw new Error("Usage: node scripts/sites/scaffold.ts <shop id> <folder-name>");
}

const shops = JSON.parse(await readFile("data/private/leads.json", "utf8")) as Shop[];
const shop = shops.find(({ id }) => id === leadId);
if (!shop) throw new Error(`No shop with id ${leadId}`);

const site = join("src/sites", slug);
const work = join("data/private/work", slug);
await Promise.all([mkdir(site, { recursive: true }), mkdir(work, { recursive: true })]);

const json = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`;
const { name, country, kind, phone, street, city, state, postcode, lat, lon, social } = shop;
const business = {
  // The owner's email address stays in the shop list. Nothing here is private.
  ...{ osm: shop.id, name, country, kind, phone, street, city, state, postcode, lat, lon },
  social,
  timeZone: timeZoneAt(lat, lon),
  week: parseOpeningHours(shop.openingHours),
};

const pictures = async () => {
  const found = await picturesNear(shop, 6_000);
  await writeFile(join(work, "pictures.json"), json(found));
  if (found.length > 0) await saveContactSheet(found, join(work, "pictures.jpg"));
  return found;
};

const [, streets, found] = await Promise.all([
  country === "US" ? saveAerials(shop, join(site, "place")) : null,
  fetchStreets(shop),
  pictures(),
  writeFile(join(site, "business.json"), json(business)),
]);
await writeFile(join(site, "street-map.json"), json(streets.map));

const brief = [
  `# ${name}`,
  `${shop.kind}. ${[street, city, state, postcode].filter(Boolean).join(", ")}`,
  `Hours as listed: ${shop.openingHours || "none"}${business.week ? "" : " (not understood, check by hand)"}`,
  `Listing last edited ${shop.lastEdited}. Social: ${shop.social || "none"}. ${shop.description}`,
  `Building outline found: ${streets.map.roof ? "yes" : "no"}`,
  "",
  "## Landmarks, in metres from the door",
  ...streets.landmarks
    .slice(0, 40)
    .map((place) => `- ${place.metres} ${place.name} (${place.kind})`),
  "",
  "## Photos taken nearby",
  ...found.map(
    (picture, index) =>
      `${index + 1}. [${picture.id}] ${picture.title}. ${picture.width}x${picture.height}, ${picture.licence}, ${picture.creator}. ${picture.about.slice(0, 160)}`,
  ),
].join("\n");
await writeFile(join(work, "brief.md"), `${brief}\n`);
process.stdout.write(`${brief}\n`);
