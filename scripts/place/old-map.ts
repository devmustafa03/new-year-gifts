import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { avifWithin } from "../pictures/avif.ts";
import { mercatorBox, type Coordinates } from "./geometry.ts";
import { fetchAerial } from "./aerials.ts";

// Every topographic map the US Geological Survey printed since 1884. Public domain, served by Esri.
const SERVICE =
  "https://historical1.arcgis.com/arcgis/rest/services/USA_Historical_Topo_Maps/ImageServer";
export const THEN_METRES = 2_560;
const PIXELS = 1300;
const MOST_BYTES = 110_000;
/** Sheets with larger numbers show too little of a town to recognise a corner. */
const DETAILED = 63_360;
const USABLE = 125_000;
/** A town on the edge of a sheet needs its neighbour, surveyed within this many years. */
const NEIGHBOUR_YEARS = 18;
const MOST_BLANK = 0.02;
const PATIENCE_MS = 30_000;

export interface OldMap {
  year: number;
  /** The sheet's own name, which is usually the nearest town. */
  sheet: string;
}

interface Sheet {
  OBJECTID: number;
  Map_Name: string | null;
  Date_On_Map: number | null;
  Map_Scale: number | null;
}

async function sheetsAt({ lat, lon }: Coordinates): Promise<Sheet[]> {
  const url = new URL(`${SERVICE}/query`);
  url.search = new URLSearchParams({
    geometry: `${lon},${lat}`,
    geometryType: "esriGeometryPoint",
    inSR: "4326",
    spatialRel: "esriSpatialRelIntersects",
    outFields: "OBJECTID,Map_Name,Date_On_Map,Map_Scale",
    returnGeometry: "false",
    f: "json",
  }).toString();
  const reply = await fetch(url, { signal: AbortSignal.timeout(PATIENCE_MS) });
  // An error comes as a page of its own, with status 200 and no features.
  const { features } = (await reply.json()) as { features?: { attributes: Sheet }[] };
  if (!reply.ok || !features) throw new Error(`The old map service answered ${reply.status}`);
  return features.map(({ attributes }) => attributes).filter((sheet) => sheet.Map_Name);
}

/** The oldest sheet that shows streets, or the oldest usable one. */
export function oldestUseful(sheets: readonly Sheet[]): Sheet | null {
  const oldestUpTo = (scale: number) =>
    sheets
      .filter((sheet) => sheet.Date_On_Map && (sheet.Map_Scale ?? Infinity) <= scale)
      .sort((a, b) => (a.Date_On_Map ?? 0) - (b.Date_On_Map ?? 0))[0];
  return oldestUpTo(DETAILED) ?? oldestUpTo(USABLE) ?? null;
}

async function draw(place: Coordinates, mosaicRule: object): Promise<Buffer> {
  const url = new URL(`${SERVICE}/exportImage`);
  url.search = new URLSearchParams({
    bbox: mercatorBox(place, THEN_METRES).join(","),
    bboxSR: "3857",
    imageSR: "3857",
    size: `${PIXELS},${PIXELS}`,
    format: "jpg",
    interpolation: "RSP_BilinearInterpolation",
    mosaicRule: JSON.stringify(mosaicRule),
    f: "image",
  }).toString();
  const reply = await fetch(url, { signal: AbortSignal.timeout(PATIENCE_MS) });
  if (!reply.ok || !reply.headers.get("content-type")?.startsWith("image/")) {
    throw new Error(`The old map service answered ${reply.status}`);
  }
  return Buffer.from(await reply.arrayBuffer());
}

/** The share of the picture where no sheet was laid down. The service leaves that part black. */
async function blankShare(image: Buffer): Promise<number> {
  const { data } = await sharp(image)
    .resize(100, 100, { kernel: "nearest" })
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return data.filter((value) => value < 4).length / data.length;
}

/** Saves then.avif and now.avif: the same ground, a lifetime apart. Null where no map is good enough. */
export async function saveThenAndNow(place: Coordinates, folder: string): Promise<OldMap | null> {
  const sheet = oldestUseful(await sheetsAt(place));
  if (!sheet?.Date_On_Map || !sheet.Map_Scale) return null;
  const { OBJECTID, Date_On_Map: year, Map_Scale: scale, Map_Name } = sheet;
  const alone = await draw(place, {
    mosaicMethod: "esriMosaicLockRaster",
    lockRasterIds: [OBJECTID],
  });
  const whole =
    (await blankShare(alone)) < MOST_BLANK
      ? alone
      : await draw(place, {
          mosaicMethod: "esriMosaicAttribute",
          sortField: "Date_On_Map",
          sortValue: String(year),
          ascending: true,
          where: `Map_Scale BETWEEN ${scale * 0.9} AND ${scale * 1.1} AND Date_On_Map BETWEEN ${year - NEIGHBOUR_YEARS} AND ${year + NEIGHBOUR_YEARS}`,
        });
  if ((await blankShare(whole)) >= MOST_BLANK) return null;
  await mkdir(folder, { recursive: true });
  const now = await fetchAerial(place, THEN_METRES);
  const save = async (name: string, picture: Buffer) =>
    writeFile(
      join(folder, `${name}.avif`),
      await avifWithin(sharp(picture).resize(PIXELS), MOST_BYTES),
    );
  await Promise.all([save("then", whole), save("now", now)]);
  return { year, sheet: Map_Name ?? "" };
}
