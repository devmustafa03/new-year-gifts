import { mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import type { Coordinates } from "../place/geometry.ts";
import { takeTurn } from "./turns.ts";

const API = "https://commons.wikimedia.org/w/api.php";
const USER_AGENT = "new-year-gifts-picture-finder/0.1 (node)";
/** Free to reuse with a credit. Non-commercial, no-derivatives and GFDL-only pictures stay out. */
const FREE_LICENCE = /^(cc0|public domain|pd\b|cc by(-sa)? \d)/i;
const MIN_WIDTH = 1000;
const THUMB_WIDTH = 500;
/** The sizes that Wikimedia keeps ready. It turns programs away that ask for the original. */
const COPY_WIDTHS = [3840, 1920, 1280, 960];
/** All programs on this computer together start this many milliseconds apart with a download. */
const DOWNLOAD_PACE_MS = 300;
const DOWNLOAD_TURNS = join(tmpdir(), "new-year-gifts-downloads");
/** Told to stay away for longer than this, a program stops, so that other work can be done first. */
const LONGEST_PAUSE_MS = 60_000;
const KNOWN = "data/private/pictures";
/** Space station photos and iNaturalist species records: near every town, and about none of them. */
const NOT_THE_PLACE = /^ISS\d+-E-\d+|\s\d{7,}$/;
/** Read in titles and categories only: descriptions of old temples and plants use such words too. */
const NOT_FOR_A_SHOP =
  /\b(nudes?|nudity|penis|genital(s|ia)?|vulvas?|vaginas?|scrotum|masturbation)\b/i;

export interface Picture {
  id: number;
  title: string;
  creator: string;
  licence: string;
  licenceUrl: string;
  /** Page that describes the picture, for the credit line. */
  page: string;
  thumb: string;
  width: number;
  height: number;
  taken: string;
  about: string;
  categories: string[];
}

interface ImageInfo {
  mime: string;
  width: number;
  height: number;
  url: string;
  descriptionurl: string;
  thumburl: string;
  extmetadata?: Record<string, { value: string | number }>;
}

export interface CommonsResponse {
  query?: { pages?: { pageid: number; title: string; imageinfo?: ImageInfo[] }[] };
  error?: { info: string };
}

const plainText = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replace(/&#0?39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

export function toPictures(response: CommonsResponse): Picture[] {
  return (response.query?.pages ?? []).flatMap(({ pageid, title: file, imageinfo }) => {
    const info = imageinfo?.[0];
    if (!info || !/^image\/(jpeg|png|tiff)$/.test(info.mime) || info.width < MIN_WIDTH) return [];
    const title = file.replace(/^File:/, "").replace(/\.\w+$/, "");
    if (NOT_THE_PLACE.test(title)) return [];
    const detail = (key: string) => plainText(String(info.extmetadata?.[key]?.value ?? ""));
    const categories = detail("Categories");
    if (NOT_FOR_A_SHOP.test(`${title}|${categories}`)) return [];
    const licence = detail("LicenseShortName");
    if (!FREE_LICENCE.test(licence)) return [];
    return [
      {
        id: pageid,
        title,
        creator: detail("Artist"),
        licence,
        licenceUrl: detail("LicenseUrl"),
        page: info.descriptionurl,
        thumb: info.thumburl,
        width: info.width,
        height: info.height,
        taken: detail("DateTimeOriginal"),
        about: detail("ImageDescription"),
        categories: categories.split("|"),
      },
    ];
  });
}

export type Credit = Pick<Picture, "title" | "creator" | "licence" | "licenceUrl" | "page">;
/** What a page needs to show a picture saved in its folder, and to credit it. */
export type SavedPicture = Credit & Pick<Picture, "width" | "height">;

/** "VIEW - Structure, street, town HABS TENN,10-ELIZ,2-3", as the US building surveys name photos. */
const SURVEY = /^(.+?)\.? - ([^,]+),.* (?:HABS|HAER|HALS) /;
/** "Boucher, Jack E." or "Lowe, Jet, creator", as libraries name people. */
const SURNAME_FIRST = /^([\p{L}'-]+), ([\p{L}'. -]+?)(?:, creator)?$/u;
/** "Unknown author Unknown author": one is a link and the other its label. */
const SAID_TWICE = /^(.+) \1$/;
/** The French national library's own number for a picture. */
const LIBRARY_CODE = / - btv1b\w+$/;
const LONG_NAME = 60;

const tidyTitle = (title: string) => {
  const [, view, structure] = SURVEY.exec(title) ?? [];
  if (view && structure) {
    const words = view.toLowerCase().replaceAll(". ", ", ");
    return `${structure}, ${words.replace(/(?<=looking )[nsew]+$/, (way) => way.toUpperCase())}`;
  }
  return title.includes(" ") ? title.replace(LIBRARY_CODE, "") : title.replace(/[-_]+/g, " ");
};

const tidyCreator = (creator: string) => {
  const name =
    creator.length > LONG_NAME ? (creator.split(/\. (?=\p{Lu})/u)[0] ?? creator) : creator;
  return name.replace(SAID_TWICE, "$1").replace(SURNAME_FIRST, "$2 $1");
};

export const creditFor = ({ title, creator, licence, licenceUrl, page }: Credit): Credit => ({
  title: tidyTitle(title),
  creator: tidyCreator(creator),
  licence,
  licenceUrl,
  page,
});

/** Wikimedia's "retry after" so many seconds. */
export class ToldToWait extends Error {
  readonly milliseconds: number;

  constructor(seconds: number) {
    super(
      `Wikimedia asks for a pause of ${Math.ceil(seconds / 60)} minutes: do other work first, and run this again then`,
    );
    this.milliseconds = seconds * 1000;
  }
}

/** Tries again after each wait, because Commons turns visitors away when it is busy. */
export async function patiently<Result>(
  attempt: () => Promise<Result>,
  waits: readonly number[] = [5_000, 10_000, 20_000, 40_000],
): Promise<Result> {
  try {
    return await attempt();
  } catch (error) {
    const [wait, ...later] = waits;
    const pause = error instanceof ToldToWait ? error.milliseconds : 0;
    if (wait === undefined || pause > LONGEST_PAUSE_MS) throw error;
    await sleep(Math.max(wait, pause));
    return patiently(attempt, later);
  }
}

async function visit(url: URL | string, timeout: number): Promise<Response> {
  const reply = await fetch(url, {
    headers: { "user-agent": USER_AGENT },
    signal: AbortSignal.timeout(timeout),
  });
  if (reply.ok) return reply;
  const seconds = Number(reply.headers.get("retry-after"));
  throw seconds > 0 ? new ToldToWait(seconds) : new Error(`${url} answered ${reply.status}`);
}

const ask = (url: URL) =>
  patiently(async () => {
    await takeTurn();
    const body = (await (await visit(url, 25_000)).json()) as CommonsResponse;
    if (body.error) throw new Error(`Wikimedia Commons: ${body.error.info}`);
    return body;
  });

/** The address of the largest ready copy that is at most `width` wide. */
export const atWidth = (
  { thumb, width: own }: Pick<Picture, "thumb" | "width">,
  width: number,
): string => {
  const copy = COPY_WIDTHS.find((wide) => wide <= width && wide < own) ?? THUMB_WIDTH;
  return thumb.replace(/\d+px-(?=[^/]+$)/, `${copy}px-`);
};

export const download = (url: string) =>
  patiently(async () => {
    await takeTurn(DOWNLOAD_TURNS, DOWNLOAD_PACE_MS);
    return Buffer.from(await (await visit(url, 40_000)).arrayBuffer());
  });

const fileOf = (id: number) => join(KNOWN, `${id}.json`);

/** Keeps what Commons said about each picture, so that saving one later costs no question. */
async function remember(pictures: readonly Picture[]): Promise<void> {
  await mkdir(KNOWN, { recursive: true });
  await Promise.all(
    pictures.map((picture) => writeFile(fileOf(picture.id), JSON.stringify(picture))),
  );
}

const recall = (id: number) =>
  readFile(fileOf(id), "utf8").then(
    (text) => JSON.parse(text) as Picture,
    () => null,
  );

async function query(parameters: Record<string, string>): Promise<Picture[]> {
  const url = new URL(API);
  url.search = new URLSearchParams({
    action: "query",
    format: "json",
    formatversion: "2",
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
    iiurlwidth: String(THUMB_WIDTH),
    iiextmetadatafilter:
      "LicenseShortName|LicenseUrl|Artist|DateTimeOriginal|ImageDescription|Categories",
    ...parameters,
  }).toString();
  const pictures = toPictures(await ask(url));
  await remember(pictures);
  return pictures;
}

export const picturesNear = ({ lat, lon }: Coordinates, metres: number) =>
  query({
    generator: "geosearch",
    ggsnamespace: "6",
    ggscoord: `${lat}|${lon}`,
    ggsradius: String(metres),
    ggslimit: "50",
  });

/** At most `each` pictures of every category, so that a large one doesn't crowd out the others. */
export function fairShare<Found extends Pick<Picture, "categories">>(
  found: readonly Found[],
  names: readonly string[],
  each: number,
): Found[] {
  const groups = Map.groupBy(
    found,
    ({ categories }) => names.find((name) => categories.includes(name)) ?? null,
  );
  return [...groups.values()].flatMap((group) => group.slice(0, each));
}

/**
 * Names are Commons categories such as "Elizabethton, Tennessee". Most towns have one. All of them
 * are asked for in one question, because Commons answers only a few a minute.
 */
export async function picturesInCategories(
  names: readonly string[],
  each: number,
  isWanted: (picture: Picture) => boolean,
): Promise<Picture[]> {
  const found = await query({
    generator: "search",
    gsrnamespace: "6",
    gsrsearch: `filetype:bitmap incategory:"${names.join("|").replaceAll('"', "")}"`,
    gsrlimit: "50",
  });
  return fairShare(found.filter(isWanted), names, each);
}

export const picturesMatching = (words: string) =>
  query({
    generator: "search",
    gsrnamespace: "6",
    gsrsearch: `${words} filetype:bitmap`,
    gsrlimit: "30",
  });

export async function picturesById(ids: readonly number[]): Promise<Picture[]> {
  const known = (await Promise.all(ids.map(recall))).filter((picture) => picture !== null);
  const unknown = ids.filter((id) => !known.some((picture) => picture.id === id));
  return unknown.length > 0 ? [...known, ...(await query({ pageids: unknown.join("|") }))] : known;
}
