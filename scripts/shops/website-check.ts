import { Resolver } from "node:dns/promises";
import { BlockList } from "node:net";
import { setTimeout as wait } from "node:timers/promises";
import type { Country, Shop } from "./shop.ts";
import { mapPool } from "./map-pool.ts";

type NamedPlace = Pick<Shop, "name" | "phone" | "city" | "state" | "country"> &
  Partial<Pick<Shop, "email" | "social">>;

export interface Page {
  html: string;
  /** The server answered but refused to show the page to a script. */
  blocked: boolean;
}

const ENDINGS: Readonly<Record<Country, { common: readonly string[]; rare: readonly string[] }>> = {
  IN: { common: [".com", ".in"], rare: [".co.in", ".org", ".net", ".shop", ".store"] },
  NP: { common: [".com", ".com.np"], rare: [".org", ".net", ".org.np", ".shop"] },
  LK: { common: [".com", ".lk"], rare: [".com.lk", ".org", ".net"] },
  BD: { common: [".com", ".com.bd"], rare: [".org", ".net", ".shop"] },
  BT: { common: [".com", ".bt"], rare: [".com.bt", ".org", ".net"] },
  US: { common: [".com"], rare: [".net", ".org", ".co", ".us", ".shop", ".store", ".biz"] },
};
const COMPANY_SUFFIXES = new Set([
  "corp",
  "inc",
  "limited",
  "llc",
  "llp",
  "ltd",
  "pllc",
  "private",
  "pvt",
]);
// Words owners often leave out of their web address.
const OPTIONAL_ENDINGS = new Set(["center", "centre", "co", "company", "shop", "store", "stores"]);
const CONNECTORS = new Set(["and", "at", "by"]);
const MIN_GUESSABLE_LENGTH = 5;
/** Pages with a name of their own. Numbered and shared ones start with one of the words left out. */
const SOCIAL_PAGE =
  /(?:facebook|instagram)\.com\/(?!(?:p|profile\.php|people|share|groups|pages)\b)([\w.-]+)/i;
const PHONE_DIGITS = 10;
const PARKED =
  /\b(?:domain|website|site) (?:name )?(?:is|may be) for sale\b|buy this domain|domain (?:is )?parked|parked (?:free|domain)|hugedomains|sedoparking/i;
const REFUSED_STATUSES = new Set([401, 403, 405, 406, 429, 503]);

const DNS_SERVERS = ["1.1.1.1", "8.8.8.8"];
/** Tells "no such address" from "no connection": this one always exists. */
const ALWAYS_THERE = "openstreetmap.org";
const LOOKUPS_AT_ONCE = 40;
/** With 120 at once, two in five pages came too late and their shops passed as having no website. */
const PAGES_AT_ONCE = 30;
const PAGE_TIMEOUT_MS = 5_000;
/** For both schemes and the reading. A fetch can hang without ever timing out. */
const PAGE_DEADLINE_MS = 4 * PAGE_TIMEOUT_MS;
const MAX_PAGE_LENGTH = 250_000;

const PRIVATE_NETWORKS = new BlockList();
for (const [network, prefix] of [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.168.0.0", 16],
] as const) {
  PRIVATE_NETWORKS.addSubnet(network, prefix);
}

const digitsOf = (text: string) => text.replace(/\D/g, "");

const toWords = (text: string) =>
  text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f'’]/g, "")
    .toLowerCase()
    .replaceAll("&", " and ")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

const dropTrailing = (words: readonly string[], droppable: ReadonlySet<string>) =>
  words.slice(0, words.findLastIndex((word) => !droppable.has(word)) + 1);

/** "Hill Drug Store & Gifts, LLC" gives whole "hilldrugstoreandgifts", main "hilldrugstore", short "hilldrug". */
function nameStems(name: string): {
  whole: string;
  hyphenated: string;
  main: string;
  short: string;
} {
  const whole = dropTrailing(toWords(name), COMPANY_SUFFIXES);
  const opening = toWords(name.split(/[(|:,/–]|\s-\s/)[0] ?? "");
  const connector = opening.findIndex((word) => CONNECTORS.has(word));
  const main = dropTrailing(
    connector > 0 ? opening.slice(0, connector) : opening,
    COMPANY_SUFFIXES,
  );
  return {
    whole: whole.join(""),
    hyphenated: whole.join("-"),
    main: main.join(""),
    short: dropTrailing(main, OPTIONAL_ENDINGS).join(""),
  };
}

/** The names a business goes by online. Many owners use the same one for their web address. */
function handlesOf({ email = "", social = "" }: NamedPlace): string[] {
  const page = social.includes("/") ? SOCIAL_PAGE.exec(social)?.[1] : social;
  return [email.split("@")[0], page].map((handle = "") =>
    handle.toLowerCase().replace(/[^a-z0-9]/g, ""),
  );
}

/** The web addresses a business with this name would most likely have bought. */
export function candidateDomains(place: NamedPlace): string[] {
  const { whole, hyphenated, main, short } = nameStems(place.name);
  const isGuessable = (stem: string) => stem.length >= MIN_GUESSABLE_LENGTH;
  const state = place.country === "US" && /^[a-z]{2}$/i.test(place.state) ? place.state : "";
  const city = toWords(place.city).join("");

  const mainStems = isGuessable(main)
    ? [main, short, `${short}co`, main + state.toLowerCase(), main + city]
    : [];
  const firstWord = toWords(place.name)[0] ?? "";
  const handles = handlesOf(place)
    .filter(isGuessable)
    .flatMap((handle) => [handle, handle + state.toLowerCase()]);
  const stems = new Set(
    [
      ...[whole, hyphenated, ...mainStems, ...handles],
      ...(city && isGuessable(firstWord) ? [firstWord + city] : []),
    ].filter(isGuessable),
  );
  const { common, rare } = ENDINGS[place.country];
  return [
    ...[...stems].flatMap((stem) => common.map((ending) => stem + ending)),
    ...(isGuessable(whole) ? rare.map((ending) => whole + ending) : []),
  ];
}

/** Errs towards "yes": there are more shops than sites to build, and a wrong "no" embarrasses. */
export function belongsTo(page: Page, domain: string, place: NamedPlace): boolean {
  const { whole, main } = nameStems(place.name);
  const stem = domain.split(".")[0]?.replaceAll("-", "") ?? "";
  const isWholeName = [whole, main].some((name) => name !== "" && stem.startsWith(name));
  if (page.blocked) return isWholeName;
  if (PARKED.test(page.html)) return false;

  const pageDigits = digitsOf(page.html);
  const phones = place.phone
    .split(/[;,/]/)
    .map(digitsOf)
    .filter((digits) => digits.length >= PHONE_DIGITS);
  if (phones.some((digits) => pageDigits.includes(digits.slice(-PHONE_DIGITS)))) return true;

  const text = toWords(page.html.replace(/<[^>]+>/g, " ")).join("");
  const city = toWords(place.city).join("");
  const showsName = main !== "" && text.includes(main);
  const showsCity = city !== "" && text.includes(city);
  return showsName && (isWholeName || showsCity);
}

const resolver = new Resolver({ timeout: 2_000, tries: 2 });
resolver.setServers(DNS_SERVERS);

async function resolvesPublicly(domain: string): Promise<boolean> {
  const addresses = await resolver.resolve4(domain).catch(() => []);
  return addresses.length > 0 && !addresses.some((address) => PRIVATE_NETWORKS.check(address));
}

async function readStart(response: Response): Promise<string> {
  const decoder = new TextDecoder();
  let html = "";
  for await (const chunk of response.body ?? []) {
    html += decoder.decode(chunk, { stream: true });
    if (html.length > MAX_PAGE_LENGTH) break;
  }
  return html;
}

async function fetchHomePage(domain: string): Promise<Page | null> {
  for (const scheme of ["https", "http"]) {
    try {
      const response = await fetch(`${scheme}://${domain}/`, {
        headers: { "User-Agent": "Mozilla/5.0 (compatible; website-check/1.0)" },
        signal: AbortSignal.timeout(PAGE_TIMEOUT_MS),
      });
      if (response.ok) return { html: await readStart(response), blocked: false };
      await response.body?.cancel();
      if (REFUSED_STATUSES.has(response.status)) return { html: "", blocked: true };
    } catch {
      // Many small sites have no working certificate, so plain http gets a try too.
    }
  }
  return null;
}

/**
 * Maps each shop's id to its website, for the shops that turn out to have one.
 *
 * shortcut: this only finds addresses that resemble the name. Every shop is still searched
 * on the web before its site is built, which catches free hosts and unrelated names.
 */
export async function findWebsites(shops: readonly Shop[]): Promise<ReadonlyMap<string, string>> {
  const guesses = shops.flatMap((shop) =>
    candidateDomains(shop).map((domain) => ({ domain, shop })),
  );
  const guessesByDomain = [...Map.groupBy(guesses, ({ domain }) => domain)];
  const isLive = await mapPool(guessesByDomain, LOOKUPS_AT_ONCE, ([domain]) =>
    resolvesPublicly(domain),
  );
  if (!(await resolvesPublicly(ALWAYS_THERE))) {
    throw new Error("The name servers don't answer. Is this computer offline?");
  }
  const live = guessesByDomain.filter((_, index) => isLive[index]);
  console.info(`${guessesByDomain.length} addresses tried, ${live.length} exist`);

  const matches = await mapPool(live, PAGES_AT_ONCE, async ([domain, owners]) => {
    const page = await Promise.race([fetchHomePage(domain), wait(PAGE_DEADLINE_MS, null)]);
    if (page === null) return [];
    return owners
      .filter(({ shop }) => belongsTo(page, domain, shop))
      .map(({ shop }) => [shop.id, domain] as const);
  });
  return new Map(matches.flat());
}
