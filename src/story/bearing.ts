const WALKED_IN_A_MINUTE = 78;
/** Streets are never straight, so a walk is about this much longer than the crow's way. */
const DETOUR = 1.25;
const LONGEST_WALK_METRES = 1_600;
const METRES_PER_MILE = 1_609.34;
const WAYS = [
  "north",
  "north-east",
  "east",
  "south-east",
  "south",
  "south-west",
  "west",
  "north-west",
] as const;

interface Offset {
  east: number;
  north: number;
}

/** Which way a place lies from the door, in degrees clockwise from north, and how to say it. */
export function bearingOf({ east, north }: Offset): { degrees: number; way: string } {
  const degrees = (Math.round((Math.atan2(east, north) * 180) / Math.PI) + 360) % 360;
  return { degrees, way: WAYS[Math.round(degrees / 45) % WAYS.length] ?? "north" };
}

/** How far a place is: minutes on foot when it is close, else miles in America and kilometres elsewhere. */
export function distanceOf({ east, north }: Offset, country: string): string {
  const metres = Math.hypot(east, north);
  if (metres > LONGEST_WALK_METRES) {
    const [length, unit] = country === "US" ? [METRES_PER_MILE, "mile"] : [1_000, "kilometre"];
    const count = Math.round(metres / length);
    return `${count} ${unit}${count === 1 ? "" : "s"}`;
  }
  const minutes = Math.max(1, Math.round((metres * DETOUR) / WALKED_IN_A_MINUTE));
  return `${minutes} minute${minutes === 1 ? "" : "s"} on foot`;
}
