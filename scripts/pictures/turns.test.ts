import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { takeTurn } from "./turns.ts";

describe("takeTurn", () => {
  let folder = "";
  beforeEach(async () => {
    folder = await mkdtemp(join(tmpdir(), "turns-"));
  });
  afterEach(() => rm(folder, { recursive: true }));

  it("never gives two callers the same turn", async () => {
    const turns = await Promise.all([1, 2, 3].map(() => takeTurn(folder, 20)));
    expect(new Set(turns).size).toBe(3);
  });

  it("waits until the turn has come", async () => {
    await takeTurn(folder, 40);
    const turn = await takeTurn(folder, 40);
    expect(Date.now()).toBeGreaterThanOrEqual(turn * 40 - 2);
  });
});
