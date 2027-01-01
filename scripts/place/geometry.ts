/** East and north of a shop, in metres. */
export type Point = readonly [east: number, north: number];
export type Outline = readonly Point[];

export interface Coordinates {
  lat: number;
  lon: number;
}

const EARTH_RADIUS = 6_378_137;
const METRES_PER_DEGREE = 111_320;
/** Map points are often dropped on the pavement, so a wall this close still counts as the shop's. */
const PAVEMENT_METRES = 15;

const radians = (degrees: number) => (degrees * Math.PI) / 180;

/** Web Mercator box covering `metres` of real ground on each side, centred on a place. */
export function mercatorBox({ lat, lon }: Coordinates, metres: number) {
  const x = EARTH_RADIUS * radians(lon);
  const y = EARTH_RADIUS * Math.log(Math.tan(Math.PI / 4 + radians(lat) / 2));
  // Web Mercator stretches the ground by 1 / cos(latitude).
  const half = metres / 2 / Math.cos(radians(lat));
  return [x - half, y - half, x + half, y + half] as const;
}

/** Treats the ground as flat, which is right to a few centimetres across one town. */
export function metresFrom(origin: Coordinates, place: Coordinates): Point {
  return [
    (place.lon - origin.lon) * METRES_PER_DEGREE * Math.cos(radians(origin.lat)),
    (place.lat - origin.lat) * METRES_PER_DEGREE,
  ];
}

/** The reverse of `metresFrom`. */
export function placeAt(origin: Coordinates, [east, north]: Point): Coordinates {
  return {
    lat: origin.lat + north / METRES_PER_DEGREE,
    lon: origin.lon + east / (METRES_PER_DEGREE * Math.cos(radians(origin.lat))),
  };
}

function edges(outline: Outline): [from: Point, to: Point][] {
  return outline.slice(1).flatMap((to, index) => {
    const from = outline[index];
    return from ? [[from, to]] : [];
  });
}

/** Whether the place that an outline is measured from lies inside it. */
export function encloses(outline: Outline): boolean {
  const crossings = edges(outline).filter(
    ([[x1, y1], [x2, y2]]) => y1 > 0 !== y2 > 0 && ((x2 - x1) * -y1) / (y2 - y1) + x1 > 0,
  );
  return crossings.length % 2 === 1;
}

function metresToWall(outline: Outline): number {
  const distances = edges(outline).map(([[x1, y1], [x2, y2]]) => {
    const [dx, dy] = [x2 - x1, y2 - y1];
    const along = Math.min(1, Math.max(0, -(x1 * dx + y1 * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(x1 + along * dx, y1 + along * dy);
  });
  return Math.min(...distances);
}

/** The building a shop is in, from outlines measured from the shop, or null if none is close. */
export function roofAt(buildings: readonly Outline[]): Outline | null {
  const around = buildings.find(encloses);
  if (around) return around;
  const [nearest] = buildings
    .map((outline) => ({ outline, distance: metresToWall(outline) }))
    .sort((a, b) => a.distance - b.distance);
  return nearest && nearest.distance <= PAVEMENT_METRES ? nearest.outline : null;
}
