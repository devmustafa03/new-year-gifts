import { fontProviders } from "astro/config";
import type { fontNames } from "./story/faces";

const google = fontProviders.google();

type FontName = (typeof fontNames)[number];

interface Font {
  /** The name on Google Fonts. */
  family: string;
  weights: [number, ...number[]];
  serif?: true;
  /** Which drawing to fetch, in families that come in more than one width or optical size. */
  axes?: { opsz?: [string]; wdth?: [string] };
}

const TEXT: Font["weights"] = [400, 600];

/** Each page downloads only the two it asks for. */
const library: Record<FontName, Font> = {
  anton: { family: "Anton", weights: [400] },
  "archivo-narrow-black": { family: "Archivo", weights: [800], axes: { wdth: ["62"] } },
  bagel: { family: "Bagel Fat One", weights: [400] },
  barlow: { family: "Barlow", weights: TEXT },
  besley: { family: "Besley", weights: [800], serif: true },
  "big-shoulders": { family: "Big Shoulders", weights: [800], axes: { opsz: ["72"] } },
  bodoni: { family: "Bodoni Moda", weights: [500], serif: true, axes: { opsz: ["28"] } },
  "bricolage-display": { family: "Bricolage Grotesque", weights: [700], axes: { opsz: ["96"] } },
  "bricolage-text": { family: "Bricolage Grotesque", weights: TEXT, axes: { opsz: ["14"] } },
  caprasimo: { family: "Caprasimo", weights: [400], serif: true },
  "epilogue-display": { family: "Epilogue", weights: [900] },
  "epilogue-text": { family: "Epilogue", weights: TEXT },
  figtree: { family: "Figtree", weights: TEXT },
  franklin: { family: "Libre Franklin", weights: TEXT },
  grenze: { family: "Grenze Gotisch", weights: [600], serif: true },
  imbue: { family: "Imbue", weights: [400], serif: true, axes: { opsz: ["100"] } },
  jost: { family: "Jost", weights: TEXT },
  "league-spartan": { family: "League Spartan", weights: [700] },
  limelight: { family: "Limelight", weights: [400], serif: true },
  literata: { family: "Literata", weights: TEXT, serif: true, axes: { opsz: ["14"] } },
  "newsreader-display": {
    family: "Newsreader",
    weights: [300],
    serif: true,
    axes: { opsz: ["72"] },
  },
  "newsreader-text": {
    family: "Newsreader",
    weights: [400, 500],
    serif: true,
    axes: { opsz: ["16"] },
  },
  "public-sans": { family: "Public Sans", weights: TEXT },
  rokkitt: { family: "Rokkitt", weights: [800], serif: true },
  "schibsted-display": { family: "Schibsted Grotesk", weights: [800] },
  "schibsted-text": { family: "Schibsted Grotesk", weights: TEXT },
  "source-serif": { family: "Source Serif 4", weights: TEXT, serif: true, axes: { opsz: ["14"] } },
  "wide-display": { family: "TikTok Sans", weights: [800], axes: { wdth: ["150"] } },
  "wide-text": { family: "TikTok Sans", weights: TEXT },
  "work-display": { family: "Work Sans", weights: [300] },
  "work-text": { family: "Work Sans", weights: TEXT },
  "young-serif": { family: "Young Serif", weights: [400], serif: true },
  "zilla-display": { family: "Zilla Slab", weights: [600], serif: true },
  "zilla-text": { family: "Zilla Slab", weights: TEXT, serif: true },
};

export const fonts = Object.entries(library).map(([name, { family, weights, serif, axes }]) => ({
  provider: google,
  name: family,
  cssVariable: `--font-${name}` as const,
  weights,
  styles: ["normal"] as ["normal"],
  subsets: ["latin"] as ["latin"],
  fallbacks: (serif ? ["Georgia", "serif"] : ["Arial", "sans-serif"]) as [string, string],
  options: axes ? { experimental: { variableAxis: axes } } : undefined,
}));
