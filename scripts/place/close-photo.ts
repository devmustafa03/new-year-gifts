import type { Coordinates } from "./geometry.ts";
import { placeAt } from "./geometry.ts";

// The Department of Agriculture photographs every state from the air every two or three years, at
// 60 cm or finer. The photos are public domain, and Microsoft keeps an open copy.
const SEARCH = "https://planetarycomputer.microsoft.com/api/stac/v1/search";
const CROP = "https://planetarycomputer.microsoft.com/api/data/v1/item/bbox";
const PATIENCE_MS = 20_000;

/** The newest photo that holds the whole box, by its catalogue number. */
async function newestHolding(box: readonly number[]): Promise<string> {
  const [west = 0, south = 0, east = 0, north = 0] = box;
  const corners = [
    [west, south],
    [east, south],
    [east, north],
    [west, north],
    [west, south],
  ];
  const reply = await fetch(SEARCH, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      collections: ["naip"],
      limit: 1,
      sortby: [{ field: "datetime", direction: "desc" }],
      "filter-lang": "cql2-json",
      filter: {
        op: "s_contains",
        args: [{ property: "geometry" }, { type: "Polygon", coordinates: [corners] }],
      },
    }),
    signal: AbortSignal.timeout(PATIENCE_MS),
  });
  const { features = [] } = (await reply.json()) as { features?: { id: string }[] };
  const [newest] = features;
  if (!newest) throw new Error("No farm photo holds this whole view");
  return newest.id;
}

/** `metres` of ground around a place, sharp enough to count the parked cars. */
export async function fetchClosePhoto(
  place: Coordinates,
  metres: number,
  pixels: number,
): Promise<Buffer> {
  const half = metres / 2;
  const [low, high] = [placeAt(place, [-half, -half]), placeAt(place, [half, half])];
  const box = [low.lon, low.lat, high.lon, high.lat];
  const url = new URL(`${CROP}/${box.join(",")}/${pixels}x${pixels}.jpg`);
  url.search = new URLSearchParams({
    collection: "naip",
    item: await newestHolding(box),
    assets: "image",
    asset_bidx: "image|1,2,3",
    resampling: "cubic",
  }).toString();
  const reply = await fetch(url, { signal: AbortSignal.timeout(PATIENCE_MS) });
  if (!reply.ok) throw new Error(`The farm photo service answered ${reply.status}`);
  return Buffer.from(await reply.arrayBuffer());
}
