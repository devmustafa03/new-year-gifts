/**
 * Looks for free pictures of a shop's world on Wikimedia Commons, and puts them on one numbered sheet.
 *
 *   node scripts/pictures/find.ts <folder name> "category:Juneau, Alaska" "near:Ocqueoc Falls" "<words>"
 *
 * "near:" takes a name from the shop's landmarks.json. Searching by words is the least reliable of the
 * three. Pictures that another shop shows are left out. Prints each picture's id for save.ts. The sheet
 * is data/private/work/<folder name>/found.jpg.
 */
import { mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { placeAt, type Coordinates } from "../place/geometry.ts";
import type { Landmark } from "../place/street-map.ts";
import { mapPool } from "../shops/map-pool.ts";
import { picturesInCategories, picturesMatching, picturesNear, type Picture } from "./commons.ts";
import { listPictures, saveContactSheet } from "./contact-sheet.ts";
import { takenElsewhere } from "./taken.ts";

const MOST = 48;
/** Results get less and less to do with the search, so only the first few are worth a look. */
const PER_SEARCH = 14;
const NEAR_METRES = 2_500;
const CATEGORIES_AT_ONCE = 3;

const [slug, ...searches] = process.argv.slice(2);
if (!slug || searches.length === 0) {
  throw new Error(
    'Usage: find.ts <folder name> "category:<name>" "near:<landmark>" "<words to search for>"',
  );
}

async function picturesNearLandmark(folder: string, name: string): Promise<Picture[]> {
  const read = async (file: string) =>
    JSON.parse(await readFile(join("src/sites", folder, file), "utf8")) as unknown;
  const landmark = ((await read("landmarks.json")) as Landmark[]).find(
    (place) => place.name === name,
  );
  if (!landmark) throw new Error(`No landmark called "${name}" in ${folder}/landmarks.json`);
  const shop = (await read("business.json")) as Coordinates;
  return picturesNear(placeAt(shop, [landmark.east, landmark.north]), NEAR_METRES);
}

const taken = await takenElsewhere(slug);
const isFree = ({ page }: Picture) => !taken.has(page);

const CATEGORY = /^category:\s*/;
const categories = searches
  .filter((words) => CATEGORY.test(words))
  .map((words) => words.replace(CATEGORY, ""));
const inThrees = Array.from(
  { length: Math.ceil(categories.length / CATEGORIES_AT_ONCE) },
  (_, row) => categories.slice(row * CATEGORIES_AT_ONCE, (row + 1) * CATEGORIES_AT_ONCE),
);

const questions = [
  ...inThrees.map((names) => ({
    words: names.join(", "),
    ask: () => picturesInCategories(names, PER_SEARCH, isFree),
  })),
  ...searches
    .filter((words) => !CATEGORY.test(words))
    .map((words) => ({
      words,
      ask: async () => {
        const near = /^near:\s*(.+)$/.exec(words)?.[1];
        const found = near ? picturesNearLandmark(slug, near) : picturesMatching(words);
        return (await found).filter(isFree).slice(0, PER_SEARCH);
      },
    })),
];

// One at a time: Commons turns away visitors who ask several things at once.
const found = await mapPool(questions, 1, async ({ words, ask }) => {
  try {
    const pictures = await ask();
    if (pictures.length === 0) process.stdout.write(`! nothing for "${words}"\n`);
    return pictures;
  } catch (error) {
    process.stdout.write(`! "${words}" failed: ${(error as Error).message}\n`);
    return [];
  }
});
const pictures = [...new Map(found.flat().map((picture) => [picture.id, picture])).values()];
const shown = pictures.slice(0, MOST);
const folder = join("data/private/work", slug);
await mkdir(folder, { recursive: true });
if (shown.length > 0) await saveContactSheet(shown, join(folder, "found.jpg"));
process.stdout.write(`${listPictures(shown)}\n`);
