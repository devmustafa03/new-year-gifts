import type { Coordinates } from "./geometry.ts";

const SERVICE = "https://nominatim.openstreetmap.org/reverse";
const USER_AGENT = "new-year-gifts-map-maker/0.1 (node)";

export interface Address {
  street: string;
  neighbourhood: string;
  city: string;
  state: string;
  postcode: string;
}

/** The address that OpenStreetMap works out for a place, for listings that leave parts of it out. */
export async function fetchAddress({ lat, lon }: Coordinates): Promise<Address> {
  const url = `${SERVICE}?${new URLSearchParams({
    ...{ lat: String(lat), lon: String(lon) },
    ...{ format: "jsonv2", zoom: "18", "accept-language": "en" },
  })}`;
  const reply = await fetch(url, {
    headers: { "user-agent": USER_AGENT },
    signal: AbortSignal.timeout(20_000),
  });
  if (!reply.ok) throw new Error(`The address lookup answered ${reply.status}`);
  const { address = {} } = (await reply.json()) as { address?: Record<string, string> };
  const first = (...keys: string[]) => keys.map((key) => address[key]).find(Boolean) ?? "";
  return {
    street: first("road", "pedestrian"),
    neighbourhood: first("neighbourhood", "suburb", "quarter", "residential"),
    city: first("city", "town", "village", "municipality", "county"),
    state: first("state"),
    postcode: first("postcode"),
  };
}
