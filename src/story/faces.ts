/** A display face and a text face that belong together, with the settings that suit large letters. */
export interface Faces {
  display: FontVariable;
  text: FontVariable;
  weight: number;
  /** In em. */
  tracking: number;
  leading: number;
  caps?: true;
  /** Narrow faces are set larger, so that headings carry the same weight on the page. */
  scale?: number;
}

type FontVariable = (typeof fontNames)[number];

export const fontNames = [
  "anton",
  "archivo-narrow-black",
  "bagel",
  "barlow",
  "besley",
  "big-shoulders",
  "bodoni",
  "bricolage-display",
  "bricolage-text",
  "caprasimo",
  "epilogue-display",
  "epilogue-text",
  "figtree",
  "franklin",
  "grenze",
  "imbue",
  "jost",
  "league-spartan",
  "limelight",
  "literata",
  "newsreader-display",
  "newsreader-text",
  "public-sans",
  "rokkitt",
  "schibsted-display",
  "schibsted-text",
  "source-serif",
  "wide-display",
  "wide-text",
  "work-display",
  "work-text",
  "young-serif",
  "zilla-display",
  "zilla-text",
] as const;

export const faces = {
  newsreader: {
    display: "newsreader-display",
    text: "newsreader-text",
    weight: 300,
    tracking: -0.05,
    leading: 0.9,
  },
  schibsted: {
    display: "schibsted-display",
    text: "schibsted-text",
    weight: 800,
    tracking: -0.05,
    leading: 0.88,
  },
  bricolage: {
    display: "bricolage-display",
    text: "bricolage-text",
    weight: 700,
    tracking: -0.045,
    leading: 0.9,
  },
  anton: {
    display: "anton",
    text: "work-text",
    weight: 400,
    tracking: -0.01,
    leading: 0.96,
    caps: true,
    scale: 1.15,
  },
  shoulders: {
    display: "big-shoulders",
    text: "public-sans",
    weight: 800,
    tracking: -0.005,
    leading: 0.9,
    caps: true,
    scale: 1.25,
  },
  archivo: {
    display: "archivo-narrow-black",
    text: "barlow",
    weight: 800,
    tracking: -0.015,
    leading: 0.9,
    caps: true,
    scale: 1.2,
  },
  epilogue: {
    display: "epilogue-display",
    text: "epilogue-text",
    weight: 900,
    tracking: -0.045,
    leading: 0.94,
    scale: 0.95,
  },
  spartan: {
    display: "league-spartan",
    text: "figtree",
    weight: 700,
    tracking: -0.045,
    leading: 0.86,
  },
  bodoni: { display: "bodoni", text: "jost", weight: 500, tracking: -0.025, leading: 0.95 },
  imbue: {
    display: "imbue",
    text: "jost",
    weight: 400,
    tracking: -0.015,
    leading: 0.9,
    scale: 1.25,
  },
  young: {
    display: "young-serif",
    text: "source-serif",
    weight: 400,
    tracking: -0.025,
    leading: 0.98,
    scale: 0.95,
  },
  zilla: {
    display: "zilla-display",
    text: "zilla-text",
    weight: 600,
    tracking: -0.03,
    leading: 0.92,
  },
  besley: {
    display: "besley",
    text: "franklin",
    weight: 800,
    tracking: -0.03,
    leading: 0.96,
    scale: 0.92,
  },
  rokkitt: {
    display: "rokkitt",
    text: "literata",
    weight: 800,
    tracking: -0.015,
    leading: 0.86,
    caps: true,
    scale: 1.1,
  },
  work: {
    display: "work-display",
    text: "work-text",
    weight: 300,
    tracking: -0.045,
    leading: 0.96,
  },
  wide: {
    display: "wide-display",
    text: "wide-text",
    weight: 800,
    tracking: -0.03,
    leading: 0.94,
    scale: 0.82,
  },
  caprasimo: {
    display: "caprasimo",
    text: "figtree",
    weight: 400,
    tracking: -0.02,
    leading: 0.96,
    scale: 0.95,
  },
  bagel: { display: "bagel", text: "figtree", weight: 400, tracking: -0.02, leading: 0.92 },
  grenze: {
    display: "grenze",
    text: "franklin",
    weight: 600,
    tracking: -0.01,
    leading: 0.84,
    scale: 1.2,
  },
  limelight: { display: "limelight", text: "jost", weight: 400, tracking: -0.02, leading: 0.98 },
} as const satisfies Record<string, Faces>;

export type FacesId = keyof typeof faces;
