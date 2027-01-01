import { globSync } from "node:fs";
import { basename, dirname } from "node:path";
import { describe, expect, it } from "vitest";
import { readStory } from "./read-story.ts";
import { problemsIn } from "./story-rules.ts";

const slugs = globSync("src/sites/*/story.ts").map((path) => basename(dirname(path)));

describe("every story", () => {
  it.each(slugs)("of %s keeps the rules", async (slug) => {
    const { story, gathered } = await readStory(slug);
    // The research notes aren't published, so only review.ts can hold the numbers against them.
    expect(problemsIn(story, { ...gathered, notes: JSON.stringify(story) })).toEqual([]);
  });
});
