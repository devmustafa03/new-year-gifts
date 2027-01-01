import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { neverCloses, type Week } from "../../src/lib/opening-hours.ts";
import type { Story } from "../../src/story/story.ts";
import type { Gathered } from "./story-rules.ts";

/** A shop's story, and what its folder holds for the story to be held against. */
export async function readStory(
  slug: string,
): Promise<{ story: Story; gathered: Omit<Gathered, "notes"> }> {
  const folder = join("src/sites", slug);
  const readJson = async <Facts>(file: string) =>
    JSON.parse(await readFile(join(folder, file), "utf8")) as Facts;
  const [module, { country, week }, pictures, landmarks, oldMap] = await Promise.all([
    import(pathToFileURL(resolve(folder, "story.ts")).href) as Promise<{ default: Story }>,
    readJson<{ country: string; week: Week | null }>("business.json"),
    readJson<object>("pictures.json"),
    readJson<{ name: string }[]>("landmarks.json"),
    readJson<{ year: number } | null>("old-map.json"),
  ]);
  return {
    story: module.default,
    gathered: {
      country,
      pictures: Object.keys(pictures),
      landmarks: landmarks.map(({ name }) => name),
      hasHours: week !== null,
      neverCloses: week !== null && neverCloses(week),
      oldMapYear: oldMap?.year ?? null,
    },
  };
}
