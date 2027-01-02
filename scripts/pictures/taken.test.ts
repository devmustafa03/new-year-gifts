import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it } from "vitest";
import { takenElsewhere } from "./taken.ts";

it("finds the pictures of every other shop, and none of the shop's own", async () => {
  const sites = await mkdtemp(join(tmpdir(), "sites-"));
  const give = async (shop: string, credits: object | null) => {
    await mkdir(join(sites, shop));
    if (credits) await writeFile(join(sites, shop, "pictures.json"), JSON.stringify(credits));
  };
  await give("tea-stall", { kettle: { page: "File:Kettle" }, cups: { page: "File:Cups" } });
  await give("new-shop", { door: { page: "File:Door" } });
  await give("without-pictures-yet", null);

  expect(await takenElsewhere("new-shop", sites)).toEqual(
    new Map([
      ["File:Kettle", "tea-stall"],
      ["File:Cups", "tea-stall"],
    ]),
  );
});
