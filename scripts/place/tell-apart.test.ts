import { describe, expect, it } from "vitest";
import { tellApart } from "./tell-apart.ts";

const place = (name: string, kind: string, east: number, north: number) => ({
  ...{ name, kind, east, north },
  metres: Math.round(Math.hypot(east, north)),
});

describe("tellApart", () => {
  it("leaves names alone that only one place has", () => {
    const places = [
      place("Civil Hospital", "amenity=hospital", 60, 20),
      place("Bus stand", "amenity=bus_station", 90, 0),
    ];
    expect(tellApart(places)).toEqual(places);
  });

  it("says what the further one is when two kinds of place share a name", () => {
    const names = tellApart([
      place("Morbi", "place=city", 54, 36),
      place("Morbi", "railway=station", -287, 784),
    ]).map(({ name }) => name);
    expect(names).toEqual(["Morbi", "Morbi (station)"]);
  });

  it("keeps one of two that stand together, or that are the same kind", () => {
    const names = tellApart([
      place("GTB Nagar", "railway=station", 84, -7),
      place("GTB Nagar", "railway=stop", 86, -5),
      place("Axis Bank", "amenity=bank", 79, 126),
      place("Axis Bank", "amenity=bank", -393, -257),
    ]).map(({ name }) => name);
    expect(names).toEqual(["GTB Nagar", "Axis Bank"]);
  });
});
