/** Where shops are looked for. */
export const COUNTRIES = ["IN", "NP", "LK", "BD", "BT", "US"] as const;
export type Country = (typeof COUNTRIES)[number];
export type Sector = "pharma" | "health" | "food" | "stay" | "service" | "shop";

export interface OsmElement {
  type: "node" | "way" | "relation";
  id: number;
  timestamp?: string;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

export interface Shop {
  id: string;
  name: string;
  country: Country;
  kind: string;
  sector: Sector;
  email: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  postcode: string;
  lat: number;
  lon: number;
  openingHours: string;
  social: string;
  description: string;
  /** Date of the last edit to the public listing, YYYY-MM-DD. */
  lastEdited: string;
}

type Tags = Readonly<Record<string, string>>;

// First match wins, so a church with a bookshop is read as a church.
const KIND_KEYS = ["amenity", "healthcare", "shop", "craft", "office", "tourism", "leisure"];

const LISTED_KINDS: Readonly<Record<Exclude<Sector, "shop">, readonly string[]>> = {
  pharma: ["amenity=pharmacy", "healthcare=pharmacy", "shop=chemist", "shop=medical_supply"],
  health: [
    "amenity=clinic",
    "amenity=dentist",
    "amenity=doctors",
    "amenity=veterinary",
    "healthcare=alternative",
    "healthcare=audiologist",
    "healthcare=clinic",
    "healthcare=dentist",
    "healthcare=doctor",
    "healthcare=laboratory",
    "healthcare=midwife",
    "healthcare=optometrist",
    "healthcare=physiotherapist",
    "healthcare=podiatrist",
    "healthcare=psychotherapist",
  ],
  food: [
    "amenity=bar",
    "amenity=biergarten",
    "amenity=cafe",
    "amenity=fast_food",
    "amenity=ice_cream",
    "amenity=pub",
    "amenity=restaurant",
    "craft=caterer",
    "craft=confectionery",
    "shop=bakery",
    "shop=butcher",
    "shop=cheese",
    "shop=chocolate",
    "shop=coffee",
    "shop=confectionery",
    "shop=dairy",
    "shop=deli",
    "shop=farm",
    "shop=greengrocer",
    "shop=pastry",
    "shop=seafood",
    "shop=spices",
    "shop=tea",
  ],
  stay: [
    "leisure=resort",
    "tourism=apartment",
    "tourism=camp_site",
    "tourism=caravan_site",
    "tourism=chalet",
    "tourism=guest_house",
    "tourism=hostel",
    "tourism=hotel",
    "tourism=motel",
  ],
  service: [
    "amenity=animal_boarding",
    "amenity=bicycle_rental",
    "amenity=boat_rental",
    "amenity=car_rental",
    "amenity=car_wash",
    "amenity=childcare",
    "amenity=coworking_space",
    "amenity=driving_school",
    "amenity=events_venue",
    "amenity=internet_cafe",
    "amenity=language_school",
    "amenity=music_school",
    "amenity=studio",
    "leisure=bowling_alley",
    "leisure=dance",
    "leisure=escape_game",
    "leisure=fitness_centre",
    "leisure=horse_riding",
    "leisure=sports_centre",
    "office=accountant",
    "office=architect",
    "office=company",
    "office=construction_company",
    "office=consulting",
    "office=engineer",
    "office=estate_agent",
    "office=financial_advisor",
    "office=insurance",
    "office=lawyer",
    "office=moving_company",
    "office=notary",
    "office=property_management",
    "office=surveyor",
    "office=tax_advisor",
    "office=therapist",
    "office=travel_agent",
    "tourism=gallery",
  ],
};

const SECTOR_BY_KIND: ReadonlyMap<string, Sector> = new Map(
  Object.entries(LISTED_KINDS).flatMap(([sector, kinds]) =>
    kinds.map((kind) => [kind, sector as Sector] as const),
  ),
);

// Not shops to pitch, or regulated trades that get mail accounts and hosts flagged.
const UNSUITABLE_SHOPS = new Set([
  "alcohol",
  "bookmaker",
  "cannabis",
  "e-cigarette",
  "erotic",
  "funeral_directors",
  "lottery",
  "mall",
  "money_lender",
  "no",
  "pawnbroker",
  "tobacco",
  "vacant",
  "weapons",
]);

const PHARMA_NAME =
  /\b(?:pharma\w*|chemists?|druggists?|medicos|medical (?:stores?|hall|shop|agency|agencies))\b/i;
const FREE_MAIL =
  /^[a-z0-9._%+-]+@(?:gmail|googlemail|yahoo|ymail|hotmail|outlook|live|msn|aol|icloud|me|mac|rediffmail|protonmail|comcast|att|sbcglobal|verizon|bellsouth)\.(?:com|net|in|co\.in|co\.uk)$/;
const WEBSITE_KEY = /^(?!source)(?:.+:)?(?:website|url)(?:[:_].+)?$/i;
const CLOSED_HOURS = /^\s*(?:24\/7\s+|mo-su\s+)?(?:closed|off)\b/i;

const YEAR_MS = 365.25 * 24 * 60 * 60 * 1000;
const MAX_BUSINESSES_PER_ADDRESS = 3;
const DETAIL_WEIGHTS = {
  phone: 2,
  openingHours: 2,
  city: 2,
  description: 2,
  social: 2,
  street: 1,
} as const satisfies Partial<Record<keyof Shop, number>>;

const CSV_COLUMNS = [
  "id",
  "name",
  "sector",
  "kind",
  "country",
  "state",
  "city",
  "street",
  "postcode",
  "phone",
  "email",
  "openingHours",
  "social",
  "description",
  "lat",
  "lon",
  "lastEdited",
] as const satisfies readonly (keyof Shop)[];

function kindOf(tags: Tags): string | null {
  const key = KIND_KEYS.find((candidate) => tags[candidate]);
  return key ? `${key}=${tags[key]?.split(";")[0]?.trim()}` : null;
}

function unlistedSector(kind: string): Sector | null {
  const [key, value = ""] = kind.split("=");
  if (key === "craft") return "service";
  if (key === "shop" && !UNSUITABLE_SHOPS.has(value)) return "shop";
  return null;
}

function sectorOf(kind: string, name: string): Sector | null {
  const sector = SECTOR_BY_KIND.get(kind) ?? unlistedSector(kind);
  return sector !== null && PHARMA_NAME.test(name) ? "pharma" : sector;
}

function firstEmail(tags: Tags): string {
  const addresses = (tags["email"] || tags["contact:email"] || "").toLowerCase().split(/[;,\s]+/);
  return addresses.map((address) => address.replace(/^mailto:/, "")).find(Boolean) ?? "";
}

function isOutOfScope(tags: Tags): boolean {
  const keys = Object.keys(tags);
  return (
    keys.some((key) => WEBSITE_KEY.test(key)) ||
    keys.some((key) => key.startsWith("brand")) ||
    CLOSED_HOURS.test(tags["opening_hours"] ?? "") ||
    tags["disused"] === "yes" ||
    tags["abandoned"] === "yes"
  );
}

/** Turns a public map listing into a shop, or null when it is not a business worth contacting. */
export function toShop(element: OsmElement, country: Country): Shop | null {
  const tags = element.tags ?? {};
  const name = tags["name"]?.trim() ?? "";
  const email = firstEmail(tags);
  const kind = kindOf(tags);
  const sector = kind === null ? null : sectorOf(kind, name);
  const { lat, lon } = element.center ?? element;

  if (!name || !FREE_MAIL.test(email) || isOutOfScope(tags)) return null;
  if (kind === null || sector === null || lat === undefined || lon === undefined) return null;

  const numberedStreet = [tags["addr:housenumber"], tags["addr:street"]].filter(Boolean).join(" ");
  return {
    id: `${element.type}/${element.id}`,
    name,
    country,
    kind,
    sector,
    email,
    phone: tags["phone"] || tags["contact:phone"] || tags["mobile"] || tags["contact:mobile"] || "",
    street: numberedStreet || tags["addr:full"] || "",
    city: tags["addr:city"] || tags["addr:town"] || tags["addr:village"] || "",
    state: tags["addr:state"] ?? "",
    postcode: tags["addr:postcode"] ?? "",
    lat,
    lon,
    openingHours: tags["opening_hours"] ?? "",
    social:
      tags["contact:facebook"] ||
      tags["facebook"] ||
      tags["contact:instagram"] ||
      tags["instagram"] ||
      "",
    description: tags["description"] ?? "",
    lastEdited: element.timestamp?.slice(0, 10) ?? "",
  };
}

function scoreShop(shop: Shop, now: Date): number {
  const ageInYears = (now.getTime() - Date.parse(shop.lastEdited)) / YEAR_MS;
  const fields = Object.entries(DETAIL_WEIGHTS) as [keyof typeof DETAIL_WEIGHTS, number][];
  const detail = fields.reduce((sum, [field, weight]) => sum + (shop[field] ? weight : 0), 0);
  if (ageInYears < 3) return detail + 3;
  if (ageInYears < 6) return detail + 1;
  return detail;
}

/** Pharma first, then the fullest and most recently checked listings. */
export function rankShops(shops: readonly Shop[], now: Date): Shop[] {
  const isPharma = (shop: Shop) => Number(shop.sector === "pharma");
  return shops.toSorted(
    (a, b) =>
      isPharma(b) - isPharma(a) ||
      scoreShop(b, now) - scoreShop(a, now) ||
      a.id.localeCompare(b.id),
  );
}

/** One shop per address. An address on many businesses belongs to a mapper or an agency. */
export function dedupeShops(shops: readonly Shop[], now: Date): Shop[] {
  return [...Map.groupBy(shops, ({ email }) => email).values()]
    .filter((group) => new Set(group.map(({ name }) => name)).size <= MAX_BUSINESSES_PER_ADDRESS)
    .flatMap((group) => rankShops(group, now).slice(0, 1));
}

function csvCell(value: string | number): string {
  const text = String(value);
  const isNumeric = /^[+\-\d\s().;,/]+$/.test(text);
  // Listings are publicly editable, so a name could carry a spreadsheet formula.
  const safe = /^[=+\-@\t\r]/.test(text) && !isNumeric ? `'${text}` : text;
  return /[",\r\n]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
}

export function toCsv(shops: readonly Shop[]): string {
  const rows = shops.map((shop) => CSV_COLUMNS.map((column) => csvCell(shop[column])).join(","));
  return [CSV_COLUMNS.join(","), ...rows].join("\n") + "\n";
}
