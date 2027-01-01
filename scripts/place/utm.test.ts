import { describe, expect, it } from "vitest";
import { utmFrom } from "./utm.ts";

describe("utmFrom", () => {
  // Worked out with PROJ.
  it.each([
    ["Indore", { lat: 22.737194, lon: 75.9008633 }, 43, [592_502.3, 2_514_708.78]],
    ["Surat", { lat: 21.2063, lon: 72.8372 }, 43, [275_493.44, 2_346_512.97]],
    ["Siliguri", { lat: 26.7188, lon: 88.4264 }, 45, [641_879.65, 2_956_084.53]],
    ["Nagercoil", { lat: 8.1829, lon: 77.4326 }, 43, [768_027.5, 905_328.04]],
  ] as const)("agrees with PROJ about %s", (_, place, zone, [east, north]) => {
    const [x, y] = utmFrom(place, zone);
    expect(x).toBeCloseTo(east, 1);
    expect(y).toBeCloseTo(north, 1);
  });
});
