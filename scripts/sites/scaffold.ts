/**
 * Gathers the public facts about one business, so its site can be written from what is true.
 *
 *   node scripts/sites/scaffold.ts <shop id> <folder name>
 *
 * Published: src/sites/<folder name>/{business,street-map,landmarks,old-map}.json and the aerial
 * photos and old map in public/<folder name>/place/. Private, in data/private/work/<folder name>/: a
 * brief, and two sheets to look at, one of the aerial photos and maps and one of nearby pictures.
 */
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import timeZoneAt from "@photostructure/tz-lookup";
import { parseOpeningHours } from "../../src/lib/opening-hours.ts";
import type { Country, Shop } from "../shops/shop.ts";
import { picturesInCategories, picturesNear, type Picture } from "../pictures/commons.ts";
import { listPictures, saveContactSheet } from "../pictures/contact-sheet.ts";
import { takenElsewhere } from "../pictures/taken.ts";
import { fetchAddress } from "../place/address.ts";
import { saveAerials } from "../place/aerials.ts";
import { saveDrawnAerials } from "../place/drawn-aerials.ts";
import { saveThenAndNow } from "../place/old-map.ts";
import { savePlaceSheet } from "../place/place-sheet.ts";
import { fetchRoofs } from "../place/roofs.ts";
import { fetchSatellite } from "../place/satellite.ts";
import { fetchStreets } from "../place/street-map.ts";
import { tellApart } from "../place/tell-apart.ts";
import { US_STATES } from "../place/us-states.ts";
import { GROUND_METRES } from "../../src/components/descent/camera.ts";

const PICTURES_WITHIN_METRES = 6_000;
const MOST_PICTURES = 48;
const MOST_LANDMARKS = 90;
/** What this script writes itself, so that a run that broke off can be repeated. */
const ITS_OWN = new Set(["business.json", "street-map.json", "landmarks.json", "old-map.json"]);

/** The lookup is coarse: along a border it puts a town on its neighbor's clock. */
const CLOCKS: Partial<Record<Country, string>> = {
  IN: "Asia/Kolkata",
  NP: "Asia/Kathmandu",
  LK: "Asia/Colombo",
  BD: "Asia/Dhaka",
  BT: "Asia/Thimphu",
};

const [leadId, slug] = process.argv.slice(2);
if (!leadId || !slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  throw new Error("Usage: node scripts/sites/scaffold.ts <shop id> <folder-name>");
}

const shops = JSON.parse(await readFile("data/private/leads.json", "utf8")) as Shop[];
const shop = shops.find(({ id }) => id === leadId);
if (!shop) throw new Error(`No shop with id ${leadId}`);

const site = join("src/sites", slug);
const work = join("data/private/work", slug);
const there = await readdir(site).catch((): string[] => []);
const isAnothers =
  there.includes("business.json") &&
  !(await readFile(join(site, "business.json"), "utf8")).includes(`"osm": "${shop.id}"`);
if (isAnothers || there.some((file) => !ITS_OWN.has(file))) {
  throw new Error(`${site} is another shop's, or its story is begun: choose another folder name`);
}
await Promise.all([mkdir(site, { recursive: true }), mkdir(work, { recursive: true })]);

const json = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`;
const { country, kind, phone, lat, lon, social } = shop;
/** Listings typed in capitals would shout from the page. */
const name =
  /[a-z]/.test(shop.name) || !/[A-Z]{5}/.test(shop.name)
    ? shop.name
    : shop.name.toLowerCase().replace(/(?<![\p{L}'’])\p{L}/gu, (letter) => letter.toUpperCase());
const found = await fetchAddress(shop);
const [street, city, state, postcode] = (["street", "city", "state", "postcode"] as const).map(
  (part) => shop[part] || found[part],
) as [string, string, string, string];
const business = {
  // The owner's email address stays in the shop list. Nothing here is private.
  ...{ osm: shop.id, name, country, kind, phone, street, city, state, postcode, lat, lon },
  social,
  timeZone: CLOCKS[country] ?? timeZoneAt(lat, lon),
  week: parseOpeningHours(shop.openingHours),
};

const picturesOfTown = async () => {
  const taken = await takenElsewhere(slug);
  const isFree = ({ page }: Picture) => !taken.has(page);
  // Commons names American towns with their state, and Indian ones without.
  const category = country === "US" ? `${city}, ${US_STATES[state] ?? state}` : city;
  const candidates = await Promise.all([
    picturesNear(shop, PICTURES_WITHIN_METRES),
    city ? picturesInCategories([category], MOST_PICTURES, isFree) : [],
  ]);
  const pictures = [...new Map(candidates.flat().map((picture) => [picture.id, picture])).values()];
  const shown = pictures.filter(isFree).slice(0, MOST_PICTURES);
  if (shown.length > 0) await saveContactSheet(shown, join(work, "pictures.jpg"));
  return shown;
};

const place = join("public", slug, "place");
const [widest, wide] = GROUND_METRES;

/** The close aerial photos and the old maps are America's own. Elsewhere the roofs are drawn. */
async function viewsInAmerica(shop: Shop) {
  const [streets, oldMap] = await Promise.all([
    fetchStreets(shop),
    saveThenAndNow(shop, place),
    saveAerials(shop, place),
  ]);
  return { streets, oldMap };
}

async function viewsElsewhere(shop: Shop) {
  const [satellite, roofs] = await Promise.all([
    fetchSatellite(shop, widest),
    fetchRoofs(shop, wide / 2),
  ]);
  const streets = await fetchStreets(shop, roofs);
  await saveDrawnAerials(satellite, roofs, streets.map, place);
  return { streets, oldMap: null };
}

const [{ streets, oldMap }, pictures] = await Promise.all([
  country === "US" ? viewsInAmerica(shop) : viewsElsewhere(shop),
  picturesOfTown(),
  writeFile(join(site, "business.json"), json(business)),
]);
const landmarks = tellApart(streets.landmarks).slice(0, MOST_LANDMARKS);
await Promise.all([
  writeFile(join(site, "street-map.json"), json(streets.map)),
  writeFile(join(site, "landmarks.json"), json(landmarks)),
  writeFile(join(site, "old-map.json"), json(oldMap)),
  savePlaceSheet(place, join(work, "place.jpg")),
]);

const brief = `# ${name}
${shop.kind}. ${[street, city, state, postcode].filter(Boolean).join(", ")}. ${phone}
OpenStreetMap's own lookup: ${Object.values(found).filter(Boolean).join(", ")}
Hours as listed: ${shop.openingHours || "none"}${business.week ? "" : " (not understood, check by hand)"}
Listing last edited ${shop.lastEdited}. Social: ${shop.social || "none"}. ${shop.description}
Building outline found: ${streets.map.roof ? "yes" : "no"}
Old map: ${oldMap ? `${oldMap.year}, the ${oldMap.sheet} sheet` : "none"}

## Landmarks, in metres from the door
${landmarks.map((place) => `${place.metres} ${place.name} (${place.kind.split("=")[1]})`).join(" | ")}

## Pictures, numbered as on pictures.jpg
${listPictures(pictures)}
`;
await writeFile(join(work, "brief.md"), brief);
process.stdout.write(brief);
