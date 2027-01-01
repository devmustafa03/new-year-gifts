import { access } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const NAMES = ["aerial-1", "aerial-2", "aerial-3", "aerial-4", "then", "now"];
const TILE = 480;
const GAP = 8;
const COLUMNS = 3;

const exists = (file: string) =>
  access(file).then(
    () => true,
    () => false,
  );

/** The four aerial photos, the old map and the same ground today, in reading order, to be looked at. */
export async function savePlaceSheet(folder: string, file: string): Promise<void> {
  const files = NAMES.map((name) => join(folder, `${name}.avif`));
  const there = (await Promise.all(files.map(exists))).flatMap((is, index) =>
    is ? [files[index] ?? ""] : [],
  );
  if (there.length === 0) return;
  const tiles = await Promise.all(
    there.map(async (source, index) => ({
      input: await sharp(source).resize(TILE, TILE).png().toBuffer(),
      left: (index % COLUMNS) * (TILE + GAP),
      top: Math.floor(index / COLUMNS) * (TILE + GAP),
    })),
  );
  await sharp({
    create: {
      width: COLUMNS * (TILE + GAP) - GAP,
      height: Math.ceil(there.length / COLUMNS) * (TILE + GAP) - GAP,
      channels: 3,
      background: "#e0218a",
    },
  })
    .composite(tiles)
    .jpeg({ quality: 80 })
    .toFile(file);
}
