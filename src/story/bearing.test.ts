import { describe, expect, it } from "vitest";
import { bearingOf, distanceOf } from "./bearing";

describe("bearingOf", () => {
  it("counts clockwise from north", () => {
    expect(bearingOf({ east: 0, north: 50 })).toEqual({ degrees: 0, way: "north" });
    expect(bearingOf({ east: 50, north: 0 })).toEqual({ degrees: 90, way: "east" });
    expect(bearingOf({ east: -50, north: 50 })).toEqual({ degrees: 315, way: "north-west" });
  });

  it("calls a hair west of north north", () => {
    expect(bearingOf({ east: -1, north: 200 }).way).toBe("north");
  });
});

describe("distanceOf", () => {
  it("gives a walk in minutes", () => {
    expect(distanceOf({ east: 30, north: 0 }, "US")).toBe("1 minute on foot");
    expect(distanceOf({ east: 250, north: 0 }, "IN")).toBe("4 minutes on foot");
  });

  it("gives a drive in the country's own measure", () => {
    expect(distanceOf({ east: 11_339, north: 0 }, "US")).toBe("7 miles");
    expect(distanceOf({ east: 1_700, north: 0 }, "US")).toBe("1 mile");
    expect(distanceOf({ east: 11_339, north: 0 }, "IN")).toBe("11 kilometres");
  });
});
