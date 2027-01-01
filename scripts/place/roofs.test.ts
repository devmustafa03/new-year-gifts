import { describe, expect, it } from "vitest";
import { roofsIn } from "./roofs.ts";

const SHOP = { lat: 0, lon: 0 };
const square = (at: number) => [
  [at, 0],
  [at + 0.001, 0],
  [at + 0.001, 0.001],
  [at, 0],
];
const line = (type: string, coordinates: unknown) =>
  JSON.stringify({ type: "Feature", geometry: { type, coordinates } });

describe("roofsIn", () => {
  it("measures each roof from the shop, and leaves courtyards out", () => {
    const [roof, ...more] = roofsIn(`\u001e${line("Polygon", [square(0), square(0)])}\n`, SHOP);
    expect(more).toEqual([]);
    expect(roof?.[2]?.map(Math.round)).toEqual([111, 111]);
  });

  it("takes every part of a building that stands in parts", () => {
    const parts = line("MultiPolygon", [[square(0)], [square(1)]]);
    expect(roofsIn(`${parts}\n${line("Polygon", [square(2)])}`, SHOP)).toHaveLength(3);
  });
});
