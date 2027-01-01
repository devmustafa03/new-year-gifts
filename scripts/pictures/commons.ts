import type { Coordinates } from "../place/geometry.ts";

const API = "https://commons.wikimedia.org/w/api.php";
const USER_AGENT = "new-year-gifts-picture-finder/0.1 (node)";
/** Free to reuse with a credit. Non-commercial, no-derivatives and GFDL-only pictures stay out. */
const FREE_LICENCE = /^(cc0|public domain|pd\b|cc by(-sa)? \d)/i;
const MIN_WIDTH = 1000;
/** Space station photos and iNaturalist species records: near every town, and about none of them. */
const NOT_THE_PLACE = /^ISS\d+-E-\d+|\s\d{7,}$/;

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
}

interface ImageInfo {
  mime: string;
  width: number;
  height: number;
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
  return name.replace(SURNAME_FIRST, "$2 $1");
};

export const creditFor = ({ title, creator, licence, licenceUrl, page }: Credit): Credit => ({
  title: tidyTitle(title),
  creator: tidyCreator(creator),
  licence,
  licenceUrl,
  page,
});

/** Commons asks visitors to slow down when it is busy, so wait longer before each new try. */
async function ask(url: URL, waits: readonly number[] = [3_000, 8_000, 15_000, 25_000]) {
  const reply = await fetch(url, {
    headers: { "user-agent": USER_AGENT },
    signal: AbortSignal.timeout(25_000),
  });
  const body = reply.ok ? ((await reply.json()) as CommonsResponse) : null;
  if (body && !body.error) return body;
  const [wait, ...later] = waits;
  if (wait === undefined) {
    throw new Error(`Wikimedia Commons: ${body?.error?.info ?? `status ${reply.status}`}`);
  }
  await new Promise((resolve) => setTimeout(resolve, wait));
  return ask(url, later);
}

async function query(parameters: Record<string, string>, thumbWidth: number): Promise<Picture[]> {
  const url = new URL(API);
  url.search = new URLSearchParams({
    action: "query",
    format: "json",
    formatversion: "2",
    prop: "imageinfo",
    iiprop: "url|size|mime|extmetadata",
    iiurlwidth: String(thumbWidth),
    iiextmetadatafilter: "LicenseShortName|LicenseUrl|Artist|DateTimeOriginal|ImageDescription",
    ...parameters,
  }).toString();
  return toPictures(await ask(url));
}

export const picturesNear = ({ lat, lon }: Coordinates, metres: number) =>
  query(
    {
      generator: "geosearch",
      ggsnamespace: "6",
      ggscoord: `${lat}|${lon}`,
      ggsradius: String(metres),
      ggslimit: "50",
    },
    500,
  );

/** `name` is a Commons category such as "Elizabethton, Tennessee". Most towns have one. */
export const picturesInCategory = (name: string) =>
  query(
    { generator: "categorymembers", gcmtitle: `Category:${name}`, gcmtype: "file", gcmlimit: "50" },
    500,
  );

export const picturesMatching = (words: string) =>
  query(
    {
      generator: "search",
      gsrnamespace: "6",
      gsrsearch: `${words} filetype:bitmap`,
      gsrlimit: "30",
    },
    500,
  );

export const picturesById = (ids: readonly number[], width: number) =>
  query({ pageids: ids.join("|") }, width);
