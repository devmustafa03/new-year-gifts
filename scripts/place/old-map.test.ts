import { afterEach, describe, expect, it, vi } from "vitest";
import { oldestUseful, saveThenAndNow } from "./old-map.ts";

const sheet = (Date_On_Map: number, Map_Scale: number) => ({
  OBJECTID: Date_On_Map,
  Map_Name: "Elk",
  Date_On_Map,
  Map_Scale,
});

afterEach(() => vi.unstubAllGlobals());

describe("oldestUseful", () => {
  it("takes the oldest sheet that shows streets over an older one that doesn't", () => {
    expect(oldestUseful([sheet(1950, 24_000), sheet(1910, 62_500), sheet(1890, 125_000)])).toEqual(
      sheet(1910, 62_500),
    );
  });

  it("makes do with a coarse sheet, but not with one that shows no town at all", () => {
    expect(oldestUseful([sheet(1890, 125_000)])).toEqual(sheet(1890, 125_000));
    expect(oldestUseful([sheet(1890, 250_000)])).toBeNull();
  });
});

describe("saveThenAndNow", () => {
  const place = { lat: 42.5, lon: -90.1 };
  const answering = (body: object, status = 200) =>
    vi.stubGlobal("fetch", () => Promise.resolve(Response.json(body, { status })));

  it("finds no map where none was printed", async () => {
    answering({ features: [] });
    await expect(saveThenAndNow(place, "nowhere")).resolves.toBeNull();
  });

  it.each([
    [{ error: { code: 500 } }, 200],
    [{ features: [] }, 503],
  ])(
    "doesn't take a service that is down for a town without a map: %j, %i",
    async (body, status) => {
      answering(body, status);
      await expect(saveThenAndNow(place, "nowhere")).rejects.toThrow(/old map service/);
    },
  );
});
