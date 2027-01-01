import { metresFrom, roofAt, type Coordinates, type Outline, type Point } from "./geometry.ts";
import { fetchRoofs } from "./roofs.ts";

const OVERPASS = "https://overpass-api.de/api/interpreter";
const USER_AGENT = "new-year-gifts-map-maker/0.1 (node)";
/** Half the width of the map, in metres. */
const REACH = 600;

const ROAD_CLASS: Readonly<Record<string, RoadClass>> = {
  motorway: "major",
  trunk: "major",
  primary: "major",
  secondary: "major",
  tertiary: "minor",
  unclassified: "minor",
  residential: "minor",
  living_street: "minor",
  pedestrian: "minor",
  service: "path",
  footway: "path",
};
const LANDMARK_KEYS = [
  "historic",
  "tourism",
  "amenity",
  "leisure",
  "bridge",
  "railway",
  "man_made",
  "waterway",
  "natural",
  "place",
];
/** Named on the map, but nobody would give directions by them. */
const NOT_LANDMARKS =
  /parking|bicycle|clinic|doctors|dentist|kitchen|social|toilet|charging|childcare|bench|fuel|atm|outdoor_seating|waste|prep_school|car_wash|veterinary/;
/** Out in the country the nearest landmarks are a drive away, so only well-known ones count. */
const DRIVE_METRES = 30_000;
const FEW_LANDMARKS = 12;

type RoadClass = "major" | "minor" | "path";

/** Everything is drawn in decimetres from the shop, south down, ready for an SVG viewBox. */
export interface StreetMap {
  reach: number;
  /** Who drew the building outlines, for the credit line. */
  outlines?: "openstreetmap" | "overture";
  buildings: string;
  roads: Record<RoadClass, string>;
  rivers: string;
  water: string;
  parks: string;
  roof: string | null;
  labels: { name: string; x: number; y: number; angle: number }[];
}

/** A named place near the shop, with how far east and north of the door it is, in metres. */
export interface Landmark {
  name: string;
  kind: string;
  metres: number;
  east: number;
  north: number;
}

interface OverpassElement {
  type: "node" | "way";
  tags?: Record<string, string>;
  geometry?: Coordinates[];
  lat?: number;
  lon?: number;
}

const queryFor = ({ lat, lon }: Coordinates) => {
  const around = `(around:${REACH * 1.3},${lat},${lon})`;
  return `[out:json][timeout:40];
(
  way["building"](around:${REACH * 1.1},${lat},${lon});
  way["highway"~"^(${Object.keys(ROAD_CLASS).join("|")})$"]${around};
  way["waterway"~"^(river|stream|canal)$"]${around};
  way["natural"="water"]${around};
  way["leisure"~"^(park|garden|pitch)$"]${around};
);
out tags geom;
nwr["name"][~"^(${LANDMARK_KEYS.join("|")})$"~"."](around:900,${lat},${lon});
out tags center;`;
};

const svgPoint = ([east, north]: Point) =>
  [Math.round(east * 10), Math.round(-north * 10)] as const;

/** Relative moves keep the drawing small: most steps are two or three digits. */
export function pathOf(outline: Outline, closed: boolean): string {
  const points = outline.map(svgPoint);
  const [first, ...rest] = points;
  if (!first || rest.length === 0) return "";
  const steps = (closed ? rest.slice(0, -1) : rest).map(([x, y], index) => {
    const [fromX, fromY] = points[index] ?? first;
    return `${x - fromX} ${y - fromY}`;
  });
  return `M${first.join(" ")}l${steps.join(" ")}${closed ? "z" : ""}`;
}

function labelsFor(roads: readonly { name: string; outline: Outline }[]): StreetMap["labels"] {
  const longest = new Map<string, { name: string; length: number; from: Point; to: Point }>();
  for (const { name, outline } of roads) {
    for (const [index, to] of outline.slice(1).entries()) {
      const from = outline[index];
      if (!from || Math.max(...from.map(Math.abs), ...to.map(Math.abs)) > REACH * 0.8) continue;
      const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
      if (length > (longest.get(name)?.length ?? 60)) longest.set(name, { name, length, from, to });
    }
  }
  return [...longest.values()]
    .sort((a, b) => b.length - a.length)
    .slice(0, 8)
    .map(({ name, from, to }) => {
      const [x, y] = svgPoint([(from[0] + to[0]) / 2, (from[1] + to[1]) / 2]);
      const tilt = (Math.atan2(from[1] - to[1], to[0] - from[0]) * 180) / Math.PI;
      // Turned so the name never reads upside down.
      const angle = tilt > 90 ? tilt - 180 : tilt <= -90 ? tilt + 180 : tilt;
      return { name, x, y, angle: Math.round(angle * 10) / 10 };
    });
}

/** Uses `roofs`, when there are any, in place of OpenStreetMap's own buildings. */
export function drawMap(
  elements: readonly OverpassElement[],
  shop: Coordinates,
  roofs: readonly Outline[] = [],
): StreetMap {
  const ways = elements.flatMap(({ tags = {}, geometry }) =>
    geometry ? [{ tags, outline: geometry.map((point) => metresFrom(shop, point)) }] : [],
  );
  const draw = (wanted: (tags: Record<string, string>) => boolean, closed: boolean) =>
    ways
      .filter(({ tags }) => wanted(tags))
      .map(({ outline }) => pathOf(outline, closed))
      .join("");
  const roads = (wanted: RoadClass) =>
    draw((tags) => ROAD_CLASS[tags["highway"] ?? ""] === wanted, false);
  const near = roofs.filter((roof) =>
    roof.some(([east, north]) => Math.max(Math.abs(east), Math.abs(north)) < REACH),
  );
  const buildings =
    near.length > 0
      ? near
      : ways.filter(({ tags }) => tags["building"]).map(({ outline }) => outline);
  const roof = roofAt(buildings);
  return {
    reach: REACH * 10,
    outlines: near.length > 0 ? "overture" : "openstreetmap",
    buildings: buildings.map((outline) => pathOf(outline, true)).join(""),
    roads: { major: roads("major"), minor: roads("minor"), path: roads("path") },
    rivers: draw((tags) => "waterway" in tags, false),
    water: draw((tags) => tags["natural"] === "water", true),
    parks: draw((tags) => "leisure" in tags && !("building" in tags), true),
    roof: roof && pathOf(roof, true),
    labels: labelsFor(
      ways.flatMap(({ tags, outline }) =>
        tags["name"] && ["major", "minor"].includes(ROAD_CLASS[tags["highway"] ?? ""] ?? "")
          ? [{ name: tags["name"], outline }]
          : [],
      ),
    ),
  };
}

function landmarksIn(
  elements: readonly (OverpassElement & { center?: Coordinates })[],
  shop: Coordinates,
): Landmark[] {
  return elements
    .flatMap(({ tags = {}, lat, lon, center, geometry }) => {
      const at = center ?? (lat !== undefined && lon !== undefined ? { lat, lon } : null);
      const key = LANDMARK_KEYS.find((candidate) => tags[candidate]);
      if (geometry || !at || !key || !tags["name"] || NOT_LANDMARKS.test(tags[key] ?? ""))
        return [];
      const [east, north] = metresFrom(shop, at).map(Math.round) as [number, number];
      const metres = Math.round(Math.hypot(east, north));
      return [{ name: tags["name"], kind: `${key}=${tags[key]}`, metres, east, north }];
    })
    .sort((a, b) => a.metres - b.metres);
}

async function askOverpass(data: string, tries = 4): Promise<OverpassElement[]> {
  const reply = await fetch(OVERPASS, {
    method: "POST",
    headers: { "user-agent": USER_AGENT },
    body: new URLSearchParams({ data }),
    signal: AbortSignal.timeout(50_000),
  });
  if (reply.ok) return ((await reply.json()) as { elements: OverpassElement[] }).elements;
  // The server shares itself out, and answers 429 or 504 when it is busy.
  if (tries <= 1) throw new Error(`OpenStreetMap answered ${reply.status}`);
  await new Promise((resolve) => setTimeout(resolve, 8_000));
  return askOverpass(data, tries - 1);
}

const knownPlacesAround = ({ lat, lon }: Coordinates) =>
  `[out:json][timeout:40];
nwr["name"]["wikidata"][~"^(${LANDMARK_KEYS.join("|")})$"~"."](around:${DRIVE_METRES},${lat},${lon});
out tags center 120;`;

/** `roofs` are the outlines already fetched for this shop, if any. */
export async function fetchStreets(shop: Coordinates, roofs: readonly Outline[] = []) {
  const elements = await askOverpass(queryFor(shop));
  const close = landmarksIn(elements, shop);
  const landmarks =
    close.length >= FEW_LANDMARKS
      ? close
      : [...close, ...landmarksIn(await askOverpass(knownPlacesAround(shop)), shop)];
  const map = drawMap(elements, shop, roofs);
  // Not every building is on OpenStreetMap, and the page can't light a roof it doesn't have.
  if (map.roof || roofs.length > 0) return { map, landmarks };
  return { map: drawMap(elements, shop, await fetchRoofs(shop, REACH)), landmarks };
}
