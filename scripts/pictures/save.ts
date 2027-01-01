/**
 * Downloads chosen Wikimedia Commons pictures into a site, in two sizes, with what their credit
 * line needs.
 *
 *   node scripts/pictures/save.ts <folder name> <id>=<file name>[@left,top,width,height] ...
 *   node scripts/pictures/save.ts <folder name> --remove <file name> ...
 *
 * The optional crop is in percent of the picture. Only crop pictures whose licence allows changes
 * without sharing alike: public domain, CC0 and CC BY.
 */
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { mapPool } from "../shops/map-pool.ts";
import { avifWithin } from "./avif.ts";
import { atWidth, creditFor, download, picturesById, type SavedPicture } from "./commons.ts";

const DOWNLOAD_WIDTH = 1920;
/** Each saved width, and the most bytes it may take. */
const SIZES = [
  [1600, 170_000],
  [800, 60_000],
] as const;
const SHARE_ALIKE = /-sa/i;

interface Choice {
  id: number;
  file: string;
  crop: readonly number[] | null;
}

function readChoice(argument: string): Choice {
  const match = /^(\d+)=([a-z0-9-]+)(?:@([\d.]+(?:,[\d.]+){3}))?$/.exec(argument);
  if (!match?.[1] || !match[2]) throw new Error(`Cannot read "${argument}": use id=file-name`);
  return { id: Number(match[1]), file: match[2], crop: match[3]?.split(",").map(Number) ?? null };
}

async function cropped(image: Buffer, crop: Choice["crop"]): Promise<Buffer> {
  if (!crop) return image;
  const { width, height } = await sharp(image).metadata();
  const [left = 0, top = 0, wide = 100, high = 100] = crop;
  return sharp(image)
    .extract({
      left: Math.round((width * left) / 100),
      top: Math.round((height * top) / 100),
      width: Math.round((width * wide) / 100),
      height: Math.round((height * high) / 100),
    })
    .toBuffer();
}

const [slug, ...rest] = process.argv.slice(2);
const isRemoval = rest[0] === "--remove";
const removed = isRemoval ? rest.slice(1) : [];
const choices = isRemoval ? [] : rest;
if (!slug || choices.length + removed.length === 0) {
  throw new Error("Usage: node scripts/pictures/save.ts <folder name> <id>=<file name> ...");
}
const folder = join("public", slug, "pictures");
const creditsFile = join("src/sites", slug, "pictures.json");
await mkdir(folder, { recursive: true });

const wanted = choices.map(readChoice);
const found = await picturesById(wanted.map(({ id }) => id));

async function save({ id, file, crop }: Choice): Promise<readonly [string, SavedPicture]> {
  const picture = found.find((candidate) => candidate.id === id);
  if (!picture) throw new Error(`Picture ${id} is missing, too small or not free to use`);
  if (crop && SHARE_ALIKE.test(picture.licence)) {
    throw new Error(`Picture ${id} is ${picture.licence}: use it whole, or pick another`);
  }
  const image = await cropped(await download(atWidth(picture, DOWNLOAD_WIDTH)), crop);
  const [large] = await Promise.all(
    SIZES.map(async ([width, mostBytes]) => {
      const resized = sharp(image).resize({ width, withoutEnlargement: true });
      const saved = await avifWithin(resized, mostBytes);
      await writeFile(join(folder, `${file}-${width}.avif`), saved);
      return saved;
    }),
  );
  const { width, height } = await sharp(large).metadata();
  return [file, { ...creditFor(picture), width, height }];
}

const faults: string[] = [];
const saved = await mapPool(wanted, 2, (choice) =>
  save(choice).catch((error: unknown) => {
    faults.push((error as Error).message);
    return null;
  }),
);

const earlier = await readFile(creditsFile, "utf8").then(
  (text) => JSON.parse(text) as Record<string, SavedPicture>,
  () => ({}),
);
await Promise.all(
  removed.flatMap((file) => SIZES.map(([width]) => rm(join(folder, `${file}-${width}.avif`)))),
);
const credits = Object.fromEntries(saved.filter((entry) => entry !== null));
const kept = Object.entries({ ...earlier, ...credits }).filter(([file]) => !removed.includes(file));
await writeFile(creditsFile, `${JSON.stringify(Object.fromEntries(kept), null, 2)}\n`);
// Every shop gets pictures of its own.
const others = (await readdir("src/sites")).filter((site) => site !== slug);
const theirs = await Promise.all(
  others.map((site) => readFile(join("src/sites", site, "pictures.json"), "utf8").catch(() => "")),
);
for (const [file, { page }] of Object.entries(credits)) {
  const sites = others.filter((_, index) => theirs[index]?.includes(`"${page}"`));
  if (sites.length > 0) {
    process.stdout.write(
      `${file} is already on ${sites.join(", ")}: take another picture and --remove this one\n`,
    );
  }
}
// After the credits of the others are written, so that one bad picture doesn't cost the rest.
if (faults.length > 0) throw new Error(faults.join("\n"));
