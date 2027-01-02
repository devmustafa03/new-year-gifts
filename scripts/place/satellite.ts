import { fromUrl } from "geotiff";
import sharp from "sharp";
import { patiently } from "../pictures/commons.ts";
import { encloses, metresFrom, placeAt, type Coordinates } from "./geometry.ts";
import { utmFrom } from "./utm.ts";

// Free photos of the whole world by the Sentinel-2 satellites, one pixel for every ten metres.
const SEARCH = "https://earth-search.aws.element84.com/v1/search";
const METRES_PER_PIXEL = 10;
const MOST_CLOUD_PERCENT = 5;
/** The photo store drops a download now and then. */
const RETRY_WAITS_MS = [2_000, 5_000, 10_000];
const SINCE = "2023-10-01T00:00:00Z";

interface Scene {
  id: string;
  geometry: { type: string; coordinates: [number, number][][] };
  properties: { datetime: string };
  assets: { visual: { href: string } };
}

/** Scenes that one satellite took in one go, all cut to the same grid, so they join up exactly. */
type Pass = readonly Scene[];

function cornersOf(shop: Coordinates, metres: number): Coordinates[] {
  const half = metres / 2;
  return (
    [
      [-half, -half],
      [-half, half],
      [half, half],
      [half, -half],
    ] as const
  ).map((corner) => placeAt(shop, corner));
}

async function findPasses(shop: Coordinates, metres: number): Promise<Pass[]> {
  const ring = cornersOf(shop, metres).map(({ lat, lon }) => [lon, lat]);
  const reply = await fetch(SEARCH, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      collections: ["sentinel-2-l2a"],
      intersects: { type: "Polygon", coordinates: [[...ring, ring[0]]] },
      datetime: `${SINCE}/..`,
      query: { "eo:cloud_cover": { lt: MOST_CLOUD_PERCENT } },
      sortby: [{ field: "properties.eo:cloud_cover", direction: "asc" }],
      limit: 100,
    }),
    signal: AbortSignal.timeout(30_000),
  });
  if (!reply.ok) throw new Error(`The satellite photo search answered ${reply.status}`);
  const { features } = (await reply.json()) as { features: Scene[] };
  const passes = Map.groupBy(
    features,
    (scene) => `${scene.properties.datetime.slice(0, 10)} ${zoneOf(scene)}`,
  );
  return [...passes.values()];
}

/** Scenes are named for their grid square: S2B_43QEF_20241201_0_L2A is in zone 43. */
const zoneOf = (scene: Scene) => Number(/^S2._(\d+)/.exec(scene.id)?.[1]);

/** Whether the scenes of one pass have a photo of every corner of the square around the shop. */
function holds(pass: Pass, shop: Coordinates, metres: number): boolean {
  return cornersOf(shop, metres).every((corner) =>
    pass.some(({ geometry }) =>
      geometry.coordinates.some((ring) =>
        encloses(ring.map(([lon, lat]) => metresFrom(corner, { lat, lon }))),
      ),
    ),
  );
}

async function photoFrom(pass: Pass, shop: Coordinates, size: number): Promise<Buffer | null> {
  const photo = Buffer.alloc(size * size * 3);
  for (const scene of pass) {
    const image = await (await fromUrl(scene.assets.visual.href)).getImage();
    const [west = 0, north = 0] = image.getOrigin();
    const [x, y] = utmFrom(shop, zoneOf(scene));
    const left = Math.round((x - west) / METRES_PER_PIXEL - size / 2);
    const top = Math.round((north - y) / METRES_PER_PIXEL - size / 2);
    const [fromX, fromY] = [Math.max(0, left), Math.max(0, top)];
    const [toX, toY] = [
      Math.min(image.getWidth(), left + size),
      Math.min(image.getHeight(), top + size),
    ];
    if (fromX >= toX || fromY >= toY) continue;
    const pixels = (await image.readRasters({
      window: [fromX, fromY, toX, toY],
      interleave: true,
    })) as unknown as Uint8Array;
    const width = toX - fromX;
    for (let row = fromY; row < toY; row++) {
      for (let column = fromX; column < toX; column++) {
        const from = ((row - fromY) * width + column - fromX) * 3;
        const to = ((row - top) * size + column - left) * 3;
        // Black is where a scene has nothing, so the next one may fill it.
        if (photo[to] || photo[to + 1] || photo[to + 2]) continue;
        photo.set(pixels.subarray(from, from + 3), to);
      }
    }
  }
  const empty = Array.from({ length: size * size }, (_, index) => index * 3).filter(
    (at) => !photo[at] && !photo[at + 1] && !photo[at + 2],
  );
  return empty.length / (size * size) < 0.0005 ? photo : null;
}

/** The clearest satellite photo of `metres` of ground around a place, at ten metres a pixel. */
export async function fetchSatellite(shop: Coordinates, metres: number): Promise<sharp.Sharp> {
  const size = Math.round(metres / METRES_PER_PIXEL);
  const found = await patiently(() => findPasses(shop, metres), RETRY_WAITS_MS);
  const passes = found.filter((pass) => holds(pass, shop, metres));
  for (const pass of passes.slice(0, 4)) {
    const photo = await patiently(() => photoFrom(pass, shop, size), RETRY_WAITS_MS);
    if (photo) return sharp(photo, { raw: { width: size, height: size, channels: 3 } });
  }
  throw new Error(
    `None of ${passes.length} satellite passes shows all ${metres} m around the shop`,
  );
}
