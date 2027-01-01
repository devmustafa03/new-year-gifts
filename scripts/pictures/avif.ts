import type { Sharp } from "sharp";

const QUALITIES = [44, 36, 29, 24, 20];

/**
 * The best-looking AVIF that stays under `mostBytes`. Leaves and waves take far more bytes than walls
 * do, so pictures of them step down in quality.
 */
export async function avifWithin(picture: Sharp, mostBytes: number): Promise<Buffer> {
  let smallest: Buffer = Buffer.alloc(0);
  for (const quality of QUALITIES) {
    smallest = await picture.clone().avif({ quality, effort: 3 }).toBuffer();
    if (smallest.length <= mostBytes) break;
  }
  return smallest;
}
