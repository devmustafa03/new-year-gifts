import { fontProviders } from "astro/config";

const google = fontProviders.google();

interface Face {
  /** The name on Google Fonts. */
  family: string;
  weights: [number, ...number[]];
  fallbacks: [string, ...string[]];
  /** Which size the letters were drawn for, in families that have more than one drawing. */
  opsz?: string;
}

const face = <Name extends string>(name: Name, { family, weights, fallbacks, opsz }: Face) => ({
  provider: google,
  name: family,
  cssVariable: `--font-${name}` as const,
  weights,
  styles: ["normal"] as ["normal"],
  subsets: ["latin"] as ["latin"],
  fallbacks,
  options: opsz ? { experimental: { variableAxis: { opsz: [opsz] as [string] } } } : undefined,
});

/** Typefaces the sites can use. Each page downloads only the ones it asks for. */
export const fonts = [
  face("newsreader-display", {
    family: "Newsreader",
    weights: [300],
    fallbacks: ["Georgia", "serif"],
    opsz: "72",
  }),
  face("newsreader-text", {
    family: "Newsreader",
    weights: [400, 500],
    fallbacks: ["Georgia", "serif"],
    opsz: "16",
  }),
];
