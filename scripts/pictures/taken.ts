import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import type { SavedPicture } from "./commons.ts";

/** Every shop gets pictures of its own. Says which other shop shows a picture, by the picture's page. */
export async function takenElsewhere(
  slug: string,
  sites = "src/sites",
): Promise<Map<string, string>> {
  const others = (await readdir(sites)).filter((site) => site !== slug);
  const shown = await Promise.all(
    others.map(async (site) => {
      const credits = await readFile(join(sites, site, "pictures.json"), "utf8")
        .then((text) => JSON.parse(text) as Record<string, SavedPicture>)
        .catch(() => ({})); // no pictures yet, or being written right now
      return Object.values(credits).map(({ page }) => [page, site] as const);
    }),
  );
  return new Map(shown.flat());
}
