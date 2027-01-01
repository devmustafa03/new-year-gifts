import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { metresFrom, placeAt, type Coordinates, type Outline } from "./geometry.ts";

// Overture joins OpenStreetMap's buildings with the ones Google and Microsoft traced from the air.
// Its download tool runs through uv: https://docs.astral.sh/uv/
const DOWNLOAD = ["--quiet", "overturemaps", "download", "-f", "geojsonseq", "--type=building"];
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
  const { stdout } = await promisify(execFile)(
    "uvx",
    [...DOWNLOAD, `--bbox=${box.map((degrees) => degrees.toFixed(5)).join(",")}`],
    { maxBuffer: MOST_BYTES },
  );
  return roofsIn(stdout, shop);
}
