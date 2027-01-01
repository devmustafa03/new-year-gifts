import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { setTimeout } from "node:timers/promises";
import sharp from "sharp";
import { avifWithin } from "../pictures/avif.ts";
import { GROUND_METRES } from "../../src/components/descent/camera.ts";
import { fetchClosePhoto } from "./close-photo.ts";
import { mercatorBox, type Coordinates } from "./geometry.ts";

// Public-domain aerial photography of the whole United States, from the US Geological Survey.
const SERVICE =
  "https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/export";
const CLOSE_METRES = 500;
const PIXELS = 1600;
const PATIENCE_MS = 25_000;
/** A photo with less variety of colour than this is a blank. */
const FLAT = 3;
/** Parts of the photo's width that each pass of `carryOnWater` averages over, widest first. */
const PASSES = [1, 2, 4, 10, 40, 160];

async function ask(place: Coordinates, metres: number, format: "jpg" | "png32"): Promise<Buffer> {
  const url = new URL(SERVICE);
  url.search = new URLSearchParams({
    bbox: mercatorBox(place, metres).join(","),
    bboxSR: "3857",
    imageSR: "3857",
    size: `${PIXELS},${PIXELS}`,
    format,
    transparent: String(format === "png32"),
    f: "image",
  }).toString();
  const reply = await fetch(url, { signal: AbortSignal.timeout(PATIENCE_MS) });
  if (!reply.ok || !reply.headers.get("content-type")?.startsWith("image/")) {
    throw new Error(`No aerial photo at ${metres} m: the service answered ${reply.status}`);
  }
  return Buffer.from(await reply.arrayBuffer());
}

/** Whether part of the photo is the pure white that the service sends where it has no photo. */
async function hasBlank(photo: Buffer): Promise<boolean> {
  const pixels = await sharp(photo).resize(200, 200, { kernel: "nearest" }).raw().toBuffer();
  const white = pixels.filter((value) => value > 252).length;
  return white / pixels.length > 0.005;
}

/** The photos stop a few kilometres from shore. This carries the nearest colours on outwards. */
async function carryOnWater(photo: Buffer): Promise<Buffer> {
  const layers = await Promise.all(
    PASSES.map(async (cells) => {
      const averaged = await sharp(photo).resize(cells, cells, { fit: "fill" }).png().toBuffer();
      return sharp(averaged).resize(PIXELS, PIXELS, { kernel: "cubic" }).png().toBuffer();
    }),
  );
  const [widest, ...finer] = layers;
  return sharp(widest)
    .removeAlpha()
    .composite([...finer, photo].map((input) => ({ input })))
    .png()
    .toBuffer();
}

async function fetchWide(place: Coordinates, metres: number): Promise<Buffer> {
  const photo = await ask(place, metres, "jpg");
  if (!(await hasBlank(photo))) return photo;
  const cutOut = await ask(place, metres, "png32");
  return (await sharp(cutOut).stats()).isOpaque ? photo : carryOnWater(cutOut);
}

async function refuseFlat(photo: Buffer): Promise<Buffer> {
  const { channels } = await sharp(photo).stats();
  if (channels.every(({ stdev }) => stdev < FLAT)) throw new Error("The aerial photo is blank");
  return photo;
}

/** The sharpest photo there is of `metres` of ground around a place. */
export async function fetchAerial(place: Coordinates, metres: number): Promise<Buffer> {
  const wide = () => fetchWide(place, metres);
  const close = () => fetchClosePhoto(place, metres, PIXELS);
  const failures: unknown[] = [];
  for (const attempt of [...(metres < CLOSE_METRES ? [close, close] : []), wide, wide, wide]) {
    try {
      return await refuseFlat(await attempt());
    } catch (error) {
      failures.push(error);
      await setTimeout(1_000 * failures.length);
    }
  }
  throw new AggregateError(failures, `No aerial photo at ${metres} m from either service`);
}

async function saveAerial(place: Coordinates, metres: number, file: string): Promise<void> {
  // The wide views rush past; the close one is looked at.
  const mostBytes = metres < CLOSE_METRES ? 170_000 : 110_000;
  await writeFile(file, await avifWithin(sharp(await fetchAerial(place, metres)), mostBytes));
}

export async function saveAerials(place: Coordinates, folder: string): Promise<void> {
  await mkdir(folder, { recursive: true });
  await Promise.all(
    GROUND_METRES.map((metres, index) =>
      saveAerial(place, metres, join(folder, `aerial-${index + 1}.avif`)),
    ),
  );
}
