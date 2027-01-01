import { readFile, writeFile } from "node:fs/promises";
import {
  dedupeShops,
  rankShops,
  toCsv,
  toShop,
  type Country,
  type Shop,
  type OsmElement,
} from "./shop.ts";
import { findWebsites } from "./website-check.ts";

const DATA_DIR = new URL("../../data/private/", import.meta.url);
const COUNTRIES = ["IN", "US"] as const satisfies readonly Country[];
const TARGET = 1_000;

function isOsmElement(value: unknown): value is OsmElement {
  return typeof value === "object" && value !== null && "type" in value && "id" in value;
}

async function readListings(country: Country): Promise<OsmElement[]> {
  const file = new URL(`osm/${country}.json`, DATA_DIR);
  const listings: unknown = JSON.parse(await readFile(file, "utf8"));
  if (!Array.isArray(listings)) {
    throw new Error(`osm/${country}.json is not a list. Run "pnpm shops:fetch" again.`);
  }
  return listings.filter(isOsmElement);
}

function countBy(shops: readonly Shop[], key: "sector" | "country"): string {
  const groups = Map.groupBy(shops, (shop) => shop[key]);
  return [...groups].map(([value, group]) => `${value} ${group.length}`).join(", ");
}

const now = new Date();
const leadsByCountry = await Promise.all(
  COUNTRIES.map(async (country) =>
    (await readListings(country)).flatMap((element) => toShop(element, country) ?? []),
  ),
);
const candidates = rankShops(dedupeShops(leadsByCountry.flat(), now), now);
console.info(
  `${candidates.length} businesses pass the filters (${countBy(candidates, "country")})`,
);

const websites = await findWebsites(candidates);
const shops = candidates.filter(({ id }) => !websites.has(id));
console.info(`${websites.size} dropped because they have a website after all`);

// Everyone past the target is a spare, for shops that fail the web search before building.
await writeFile(new URL("leads.json", DATA_DIR), JSON.stringify(shops, null, 2));
await writeFile(new URL("leads.csv", DATA_DIR), toCsv(shops));

const main = shops.slice(0, TARGET);
console.info(`${main.length} shops, plus ${shops.length - main.length} spares`);
console.info(`All without a website: ${countBy(shops, "country")}; ${countBy(shops, "sector")}`);
console.info(`First ${main.length}: ${countBy(main, "country")}; ${countBy(main, "sector")}`);
