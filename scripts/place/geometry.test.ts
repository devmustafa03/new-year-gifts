import { describe, expect, it } from "vitest";
import { mercatorBox, metresFrom, roofAt } from "./geometry.ts";

const SHOP = { lat: 36.3482558, lon: -82.2141905 };

describe("mercatorBox", () => {
  it("is centred on the place and covers the asked-for ground, not the stretched map", () => {
    const [west, south, east, north] = mercatorBox(SHOP, 240);
    expect((west + east) / 2).toBeCloseTo(-9_152_041.8, 0);
    expect((south + north) / 2).toBeCloseTo(4_348_647.3, 0);
    expect((east - west) * Math.cos((SHOP.lat * Math.PI) / 180)).toBeCloseTo(240, 6);
  });
});

describe("metresFrom", () => {
  it("counts metres east and north", () => {
    const [east, north] = metresFrom(SHOP, { lat: SHOP.lat + 0.001, lon: SHOP.lon - 0.001 });
    expect(north).toBeCloseTo(111.3, 0);
    expect(east).toBeCloseTo(-89.7, 0);
  });
});

describe("roofAt", () => {
  const square = (x: number, y: number, size: number) =>
    [
      [x, y],
      [x + size, y],
      [x + size, y + size],
      [x, y + size],
      [x, y],
    ] as const;

  it("picks the building the shop stands in", () => {
    expect(roofAt([square(20, 20, 10), square(-5, -5, 10)])).toEqual(square(-5, -5, 10));
  });

  it("falls back to the nearest wall when the point was placed on the pavement", () => {
    expect(roofAt([square(40, 0, 10), square(6, -20, 40)])).toEqual(square(6, -20, 40));
  });

  it("gives up when nothing is close, so no neighbour is lit by mistake", () => {
    expect(roofAt([square(30, 30, 10)])).toBeNull();
    expect(roofAt([])).toBeNull();
  });
});
