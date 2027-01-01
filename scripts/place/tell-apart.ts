import type { Landmark } from "./street-map.ts";

/** Two places of one name this close together are one place to anyone asking the way. */
const TOGETHER_METRES = 300;

/**
 * Stories name landmarks, so no two may share a name. The nearest keeps it, nearest being first;
 * another kind of place further off says what it is: "Morbi (station)".
 */
export function tellApart(places: readonly Landmark[]): Landmark[] {
  return places.flatMap((place, index) => {
    const nearer = places.slice(0, index).filter(({ name }) => name === place.name);
    if (nearer.length === 0) return [place];
    const isSame = nearer.some(
      ({ kind, east, north }) =>
        kind === place.kind || Math.hypot(east - place.east, north - place.north) < TOGETHER_METRES,
    );
    return isSame ? [] : [{ ...place, name: `${place.name} (${place.kind.split("=")[1]})` }];
  });
}
