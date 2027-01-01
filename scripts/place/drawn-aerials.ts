import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { avifWithin } from "../pictures/avif.ts";
import { GROUND_METRES } from "../../src/components/descent/camera.ts";
import type { Outline } from "./geometry.ts";
import { pathOf, type StreetMap } from "./street-map.ts";

const PIXELS = 1600;
/** The drawing is in decimetres, like the street map. */
const PER_METRE = 10;
const STONE = ["#8d8880", "#a19b92", "#b4aea4", "#c6c0b6", "#d9d3c8"];
/** The shadow of a house of two floors in the afternoon, in metres. */
const SHADOW_METRES = 3.2;
const STREET_METRES = { major: 12, minor: 6, path: 3 } as const;
/** Satellite photos are sharp enough to show as they are down to this width of ground. */
const SHARP_METRES = 2_000;
/** How bright a town is in most of the photos, out of 255. */
const USUAL_BRIGHTNESS = 105;

const isNear = (roof: Outline, metres: number) =>
  roof.some(([east, north]) => Math.max(Math.abs(east), Math.abs(north)) < metres / 2);

/** Every roof and street of `metres` of ground, seen from straight above. */
function drawing(roofs: readonly Outline[], map: StreetMap, metres: number): Buffer {
  const width = metres * PER_METRE;
  const near = roofs.filter((roof) => isNear(roof, metres)).map((roof) => pathOf(roof, true));
  const close = metres < SHARP_METRES;
  const streets = Object.entries(STREET_METRES)
    .map(
      ([size, across]) =>
        `<path d="${map.roads[size as keyof typeof STREET_METRES]}" stroke-width="${across * PER_METRE}"/>`,
    )
    .join("");
  // Neighbours get different tones, and the same street gets the same ones every time.
  const tones = STONE.map(
    (tone, index) =>
      `<path fill="${tone}" d="${near.filter((_, at) => (at * 7 + Math.floor(at / 3)) % STONE.length === index).join("")}"/>`,
  ).join("");
  const shadow = Math.max(SHADOW_METRES * PER_METRE, (0.7 * width) / PIXELS);
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${PIXELS}" height="${PIXELS}" viewBox="${-width / 2} ${-width / 2} ${width} ${width}">
      ${close ? `<g fill="none" stroke="#e9e4da" stroke-opacity=".3" stroke-linecap="round" stroke-linejoin="round">${streets}</g>` : ""}
      <path transform="translate(${shadow * 0.8} ${shadow * 0.55})" fill="#000" fill-opacity=".5" d="${near.join("")}"/>
      <g${close ? "" : ` opacity=".55"`}>${tones}</g>
    </svg>`,
  );
}

/**
 * Woods in winter light come out nearly black and dry fields nearly white. This gives every photo its
 * full contrast and the same brightness, so that one way of printing suits them all.
 */
export async function evenlyExposed(photo: Buffer): Promise<Buffer> {
  const stretched = await sharp(photo).normalise({ lower: 0.5, upper: 99.5 }).png().toBuffer();
  const { channels } = await sharp(stretched).stats();
  const mean = channels.reduce((sum, channel) => sum + channel.mean, 0) / channels.length;
  const brighter = Math.log(mean / 255) / Math.log(USUAL_BRIGHTNESS / 255);
  const darker = 1 / brighter;
  return sharp(stretched)
    .gamma(Math.min(Math.max(darker, 1), 3), Math.min(Math.max(brighter, 1), 3))
    .png()
    .toBuffer();
}

/**
 * The same four views as `saveAerials`, for countries whose close aerial photos aren't free to use:
 * satellite photos from high up, and lower down every roof drawn from its outline.
 */
export async function saveDrawnAerials(
  satellite: sharp.Sharp,
  roofs: readonly Outline[],
  map: StreetMap,
  folder: string,
): Promise<void> {
  await mkdir(folder, { recursive: true });
  const widest = GROUND_METRES[0];
  const photo = await evenlyExposed(await satellite.png().toBuffer());
  const { width: across } = await sharp(photo).metadata();
  for (const [index, metres] of GROUND_METRES.entries()) {
    const size = Math.round((across * metres) / widest);
    const edge = Math.round((across - size) / 2);
    const ground = await sharp(photo)
      .extract({ left: edge, top: edge, width: size, height: size })
      .resize(PIXELS, PIXELS, { kernel: "cubic" })
      .png()
      .toBuffer();
    const soft = sharp(ground).blur(metres < 500 ? 40 : 14);
    const view =
      metres < SHARP_METRES
        ? await soft.modulate({ brightness: 0.82, saturation: 0.7 }).png().toBuffer()
        : ground;
    const layers = index === 0 ? [] : [{ input: drawing(roofs, map, metres) }];
    const mostBytes = metres < 500 ? 170_000 : 130_000;
    await writeFile(
      join(folder, `aerial-${index + 1}.avif`),
      await avifWithin(sharp(await sharp(view).composite(layers).png().toBuffer()), mostBytes),
    );
  }
}
