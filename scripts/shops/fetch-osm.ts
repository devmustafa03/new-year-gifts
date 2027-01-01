import { mkdir, writeFile } from "node:fs/promises";
import { setTimeout as sleep } from "node:timers/promises";

const ENDPOINT = "https://overpass-api.de/api/interpreter";
const OUTPUT_DIR = new URL("../../data/private/osm/", import.meta.url);
const COUNTRIES = ["IN", "US"] as const;
const REQUEST_TIMEOUT_MS = 280_000;
const PAUSE_BETWEEN_QUERIES_MS = 5_000;
const FREE_MAIL =
  "@(gmail|googlemail|yahoo|ymail|hotmail|outlook|live|msn|aol|icloud|me|mac|rediffmail|protonmail|comcast|att|sbcglobal|verizon|bellsouth)[.]";
const INDEPENDENT_WITHOUT_SITE = '["name"][!"website"][!"contact:website"][!"url"][!"brand"]';

interface OverpassAnswer {
  elements: unknown[];
  remark?: string;
}

function isOverpassAnswer(body: unknown): body is OverpassAnswer {
  return (
    typeof body === "object" && body !== null && "elements" in body && Array.isArray(body.elements)
  );
}

function buildQuery(country: string): string {
  const match = (key: string) =>
    `nwr["${key}"~"${FREE_MAIL}",i]${INDEPENDENT_WITHOUT_SITE}(area.country);`;
  return (
    `[out:json][timeout:240];area["ISO3166-1"="${country}"][admin_level=2]->.country;` +
    `(${match("email")}${match("contact:email")});out meta center;`
  );
}

async function fetchCountry(country: string): Promise<number> {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "User-Agent": "lead-research/1.0" },
    body: new URLSearchParams({ data: buildQuery(country) }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`Overpass answered ${response.status} for ${country}`);

  const body: unknown = await response.json();
  if (!isOverpassAnswer(body)) throw new Error(`Overpass sent an unexpected answer for ${country}`);
  // Overpass reports a timeout as a 200 with partial data and a remark.
  if (body.remark) throw new Error(`Overpass stopped early for ${country}: ${body.remark}`);

  await writeFile(new URL(`${country}.json`, OUTPUT_DIR), JSON.stringify(body.elements));
  return body.elements.length;
}

await mkdir(OUTPUT_DIR, { recursive: true });
for (const country of COUNTRIES) {
  console.info(`${country}: ${await fetchCountry(country)} listings saved`);
  await sleep(PAUSE_BETWEEN_QUERIES_MS);
}
