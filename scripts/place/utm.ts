import type { Coordinates, Point } from "./geometry.ts";

const EARTH_RADIUS = 6_378_137;
const FLATTENING = 1 / 298.257223563;
/** Every UTM zone is drawn a little small, so that its edges don't come out too large. */
const SCALE = 0.9996;
const FALSE_EASTING = 500_000;

const n = FLATTENING / (2 - FLATTENING);
const MEAN_RADIUS = (EARTH_RADIUS / (1 + n)) * (1 + n ** 2 / 4 + n ** 4 / 64);
/** The first terms of Krüger's series, which leave an error of less than a millimetre. */
const SERIES = [
  n / 2 - (2 / 3) * n ** 2 + (5 / 16) * n ** 3,
  (13 / 48) * n ** 2 - (3 / 5) * n ** 3,
  (61 / 240) * n ** 3,
];

const radians = (degrees: number) => (degrees * Math.PI) / 180;

/** Metres east and north on the map grid that satellite photos are cut to. Northern half only. */
export function utmFrom({ lat, lon }: Coordinates, zone: number): Point {
  const fromMiddle = radians(lon - (zone * 6 - 183));
  const sine = Math.sin(radians(lat));
  const e = (2 * Math.sqrt(n)) / (1 + n);
  const t = Math.sinh(Math.atanh(sine) - e * Math.atanh(e * sine));
  const xi = Math.atan2(t, Math.cos(fromMiddle));
  const eta = Math.atanh(Math.sin(fromMiddle) / Math.sqrt(1 + t * t));
  const along = (wave: (k: number) => number, start: number) =>
    SERIES.reduce((sum, term, index) => sum + term * wave(2 * (index + 1)), start);
  const east = along((k) => Math.cos(k * xi) * Math.sinh(k * eta), eta);
  const north = along((k) => Math.sin(k * xi) * Math.cosh(k * eta), xi);
  return [FALSE_EASTING + SCALE * MEAN_RADIUS * east, SCALE * MEAN_RADIUS * north];
}
