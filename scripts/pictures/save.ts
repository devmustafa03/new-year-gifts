/**
 * Downloads chosen Wikimedia Commons pictures into a site, in two sizes, with what their credit
 * line needs.
 *
 *   node scripts/pictures/save.ts <folder name> <id>=<file name>[@left,top,width,height] ...
 *
 * The optional crop is in percent of the picture. Only crop pictures whose licence allows changes
 * without sharing alike: public domain, CC0 and CC BY.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { mapPool } from "../shops/map-pool.ts";
import { creditFor, picturesById, type Credit } from "./commons.ts";

const USER_AGENT = "new-year-gifts-picture-finder/0.1 (node)";
const WIDTHS = [1600, 800] as const;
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

async function download(url: string): Promise<Buffer> {
  const reply = await fetch(url, {
    headers: { "user-agent": USER_AGENT },
    signal: AbortSignal.timeout(40_000),
  });
  if (!reply.ok) throw new Error(`${url} answered ${reply.status}`);
  return Buffer.from(await reply.arrayBuffer());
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

const [slug, ...choices] = process.argv.slice(2);
if (!slug || choices.length === 0) {
  throw new Error("Usage: node scripts/pictures/save.ts <folder name> <id>=<file name> ...");
}
const folder = join("src/sites", slug, "pictures");
const creditsFile = join("src/sites", slug, "pictures.json");
await mkdir(folder, { recursive: true });

const wanted = choices.map(readChoice);
const found = await picturesById(
  wanted.map(({ id }) => id),
  1920,
);

const credits = await mapPool(wanted, 3, async ({ id, file, crop }) => {
  const picture = found.find((candidate) => candidate.id === id);
  if (!picture) throw new Error(`Picture ${id} is missing, too small or not free to use`);
  if (crop && SHARE_ALIKE.test(picture.licence)) {
    throw new Error(`Picture ${id} is ${picture.licence}: use it whole, or pick another`);
  }
  const image = await cropped(await download(picture.thumb), crop);
  await Promise.all(
    WIDTHS.map(async (width) => {
      const resized = sharp(image).resize({ width, withoutEnlargement: true });
      await writeFile(
        join(folder, `${file}-${width}.avif`),
        await resized.avif({ quality: 46, effort: 3 }).toBuffer(),
      );
    }),
  );
  return [file, creditFor(picture)] as const;
});

const earlier = await readFile(creditsFile, "utf8").then(
  (text) => JSON.parse(text) as Record<string, Credit>,
  () => ({}),
);
await writeFile(
  creditsFile,
  `${JSON.stringify({ ...earlier, ...Object.fromEntries(credits) }, null, 2)}\n`,
);
