import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { GROUND_METRES } from "../../src/components/descent/camera.ts";
import { mercatorBox, type Coordinates } from "./geometry.ts";

// Public-domain aerial photography of the whole United States, from the US Geological Survey.
const QUICK =
  "https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/export";
/** Slow, and times out on wider views, but sharp enough to show the stripes of a crossing. */
const SHARP =
  "https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPPlus/ImageServer/exportImage";
const CLOSE_METRES = 500;
const PIXELS = 1600;
const TRIES = 3;

async function fetchAerial(
  place: Coordinates,
  metres: number,
  tries = TRIES,
): Promise<ArrayBuffer> {
  const url = new URL(metres < CLOSE_METRES ? SHARP : QUICK);
  url.search = new URLSearchParams({
    bbox: mercatorBox(place, metres).join(","),
    bboxSR: "3857",
    imageSR: "3857",
    size: `${PIXELS},${PIXELS}`,
    format: "jpg",
    interpolation: "RSP_CubicConvolution",
    f: "image",
  }).toString();
  const reply = await fetch(url, { signal: AbortSignal.timeout(60_000) });
  if (reply.ok && reply.headers.get("content-type")?.startsWith("image/")) {
    return reply.arrayBuffer();
  }
  if (tries > 1) return fetchAerial(place, metres, tries - 1);
  throw new Error(`No aerial photo at ${metres} m: the service answered ${reply.status}`);
}

async function saveAerial(place: Coordinates, metres: number, file: string): Promise<void> {
  // The wide views rush past; the close one is looked at.
  const quality = metres < CLOSE_METRES ? 44 : 34;
  const photo = sharp(await fetchAerial(place, metres));
  await writeFile(file, await photo.avif({ quality, effort: 2 }).toBuffer());
}

export async function saveAerials(place: Coordinates, folder: string): Promise<void> {
  await mkdir(folder, { recursive: true });
  await Promise.all(
    GROUND_METRES.map((metres, index) =>
      saveAerial(place, metres, join(folder, `aerial-${index + 1}.avif`)),
    ),
  );
}
