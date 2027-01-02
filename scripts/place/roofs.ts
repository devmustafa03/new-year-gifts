import { execFile } from "node:child_process";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { patiently } from "../pictures/commons.ts";
import { metresFrom, placeAt, type Coordinates, type Outline } from "./geometry.ts";

// Overture joins OpenStreetMap's buildings with the ones Google and Microsoft traced from the air.
// The download runs through uv: https://docs.astral.sh/uv/
const DOWNLOAD = ["--quiet", "--from", "overturemaps", "python"];
const SCRIPT = fileURLToPath(new URL("roofs.py", import.meta.url));
const RETRY_WAITS_MS = [5_000, 15_000];
const MOST_BYTES = 1_000_000_000;

interface Building {
  geometry:
    | { type: "Polygon"; coordinates: [number, number][][] }
    | { type: "MultiPolygon"; coordinates: [number, number][][][] };
}

/** One building to a line, as metres from the shop. Courtyards are left out. */
export function roofsIn(lines: string, shop: Coordinates): Outline[] {
  return lines
    .split("\n")
    .filter((line) => line.trim())
    .flatMap((line) => {
      // Each line may open with the separator that the GeoJSON sequence format allows.
      const { geometry } = JSON.parse(line.replace("\u001e", "")) as Building;
      const parts = geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
      return parts.flatMap(([outside]) => (outside ? [outside] : []));
    })
    .map((ring) => ring.map(([lon, lat]) => metresFrom(shop, { lat, lon })));
}

/** Every roof within `reach` metres east, west, north and south of a place. */
export async function fetchRoofs(shop: Coordinates, reach: number): Promise<Outline[]> {
  const [southWest, northEast] = [placeAt(shop, [-reach, -reach]), placeAt(shop, [reach, reach])];
  const box = [southWest.lon, southWest.lat, northEast.lon, northEast.lat];
  const sides = box.map((degrees) => degrees.toFixed(5)).join(",");
  const { stdout } = await patiently(
    () =>
      promisify(execFile)("uvx", [...DOWNLOAD, SCRIPT, `--box=${sides}`], {
        maxBuffer: MOST_BYTES,
      }),
    RETRY_WAITS_MS,
  );
  return roofsIn(stdout, shop);
}
