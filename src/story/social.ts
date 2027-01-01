const NETWORKS = [
  ["facebook.com", "Facebook"],
  ["instagram.com", "Instagram"],
] as const;

/** What to call a shop's own page elsewhere. Null for a link that leads to neither network. */
export function networkOf(link: string): string | null {
  const { protocol, hostname } = URL.parse(link) ?? {};
  if (protocol !== "https:" || !hostname) return null;
  return NETWORKS.find(([host]) => `.${hostname}`.endsWith(`.${host}`))?.[1] ?? null;
}
