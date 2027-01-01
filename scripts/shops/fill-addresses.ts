/**
 * Fills in the street, town, state and postcode that a shop's listing leaves out, from where it stands.
 *
 *   node scripts/shops/fill-addresses.ts [--country IN]
 *
 * The lookup allows one question a second, so a thousand shops take twenty minutes. Answers are kept in
 * data/private/addresses.json, and a second run only asks about new shops.
 */
import { readFile, writeFile } from "node:fs/promises";
import { setTimeout } from "node:timers/promises";
import { parseArgs } from "node:util";
import { fetchAddress, type Address } from "../place/address.ts";
import { toCsv, type Shop } from "./shop.ts";

const LEADS = "data/private/leads.json";
const ANSWERS = "data/private/addresses.json";
const PAUSE_MS = 1_200;
const SAVE_EVERY = 25;
const PARTS = ["street", "city", "state", "postcode"] as const;

const { values } = parseArgs({ options: { country: { type: "string" } } });

const shops = JSON.parse(await readFile(LEADS, "utf8")) as Shop[];
const answers = await readFile(ANSWERS, "utf8").then(
  (text) => JSON.parse(text) as Record<string, Address>,
  () => ({}) as Record<string, Address>,
);
const unknown = shops.filter(
  (shop) =>
    !answers[shop.id] &&
    (!values.country || shop.country === values.country) &&
    (!shop.city || !shop.state),
);

const save = () => writeFile(ANSWERS, JSON.stringify(answers, null, 2));
for (const [index, shop] of unknown.entries()) {
  try {
    answers[shop.id] = await fetchAddress(shop);
  } catch (error) {
    console.warn(`${shop.id}: ${String(error)}`);
  }
  if (index % SAVE_EVERY === 0) await save();
  await setTimeout(PAUSE_MS);
}
await save();

// Read again: the list may have been rebuilt in the meantime.
const latest = JSON.parse(await readFile(LEADS, "utf8")) as Shop[];
const filled = latest.map((shop) => {
  const answer = answers[shop.id];
  if (!answer) return shop;
  const parts = PARTS.map((part) => [part, shop[part] || answer[part]] as const);
  return { ...shop, ...Object.fromEntries(parts) };
});
await writeFile(LEADS, JSON.stringify(filled, null, 2));
await writeFile(LEADS.replace(".json", ".csv"), toCsv(filled));
console.info(
  `${unknown.length} looked up, ${filled.filter(({ city }) => !city).length} without a town`,
);
