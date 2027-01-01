import type { FacesId } from "./faces";

/**
 * How the aerial photographs are printed.
 * - `mono`: black and white, darkened.
 * - `dark`: in shades of a deep ground colour.
 * - `bright`: in dark ink on a vivid ground colour, like a poster, under white words.
 * - `pale`: the same with soft shadows, so that dark words can be read on it.
 * - `natural`: as photographed, a little darker.
 */
export type Print = "mono" | "dark" | "bright" | "pale" | "natural";

/** Every other photograph: black and white, in the ground's own ink, or as it is. */
export type Photos = "mono" | "ink" | "natural";

export interface Theme {
  faces: FacesId;
  print: Print;
  photos: Photos;
  /** The colour the fall is printed on, and the words over it. */
  ground: string;
  onground: string;
  /** The light sections. */
  paper: string;
  ink: string;
  /** One strong colour for a section or two. */
  field: string;
  onfield: string;
  /** The shop's light: its roof, its button, and the day that is today. */
  lamp: string;
  onlamp: string;
  /** Fully round buttons, for the friendlier faces. Otherwise square. */
  round?: true;
}

const BLACK = "#0a0a0a";
const WHITE = "#ffffff";

export const themes = {
  putty: {
    faces: "newsreader",
    print: "mono",
    photos: "mono",
    ground: BLACK,
    onground: "#dedad3",
    paper: "#dedad3",
    ink: BLACK,
    field: "#256f82",
    onfield: WHITE,
    lamp: "#ffc23d",
    onlamp: BLACK,
  },
  bottle: {
    faces: "young",
    print: "dark",
    photos: "mono",
    ground: "#0f2e1c",
    onground: "#f3ecd0",
    paper: "#e8ece1",
    ink: "#12301f",
    field: "#e9c34f",
    onfield: "#12301f",
    lamp: "#f4d54a",
    onlamp: "#12301f",
  },
  cobalt: {
    faces: "spartan",
    print: "bright",
    photos: "ink",
    ground: "#1d46ec",
    onground: WHITE,
    paper: "#eef1f6",
    ink: "#0a1236",
    field: "#f6e04a",
    onfield: "#0a1236",
    lamp: "#fbe43c",
    onlamp: "#0a1236",
  },
  mustard: {
    faces: "anton",
    print: "pale",
    photos: "ink",
    ground: "#e7b116",
    onground: BLACK,
    paper: "#f0f0ec",
    ink: BLACK,
    field: BLACK,
    onfield: "#e7b116",
    lamp: "#d8281c",
    onlamp: WHITE,
  },
  oxblood: {
    faces: "bodoni",
    print: "dark",
    photos: "ink",
    ground: "#3a0a12",
    onground: "#f4dcd6",
    paper: "#eee3df",
    ink: "#2b0a10",
    field: "#7d0c1c",
    onfield: "#f8e4df",
    lamp: "#ff9e8a",
    onlamp: "#2b0a10",
  },
  harbour: {
    faces: "schibsted",
    print: "dark",
    photos: "mono",
    ground: "#0c1f2e",
    onground: "#e6eef2",
    paper: "#eaf0f2",
    ink: "#0c1f2e",
    field: "#ff5a2c",
    onfield: "#0c1f2e",
    lamp: "#ff6a3c",
    onlamp: "#0c1f2e",
  },
  carmine: {
    faces: "shoulders",
    print: "bright",
    photos: "ink",
    ground: "#cf2230",
    onground: WHITE,
    paper: "#f1efee",
    ink: "#190a0b",
    field: "#190a0b",
    onfield: WHITE,
    lamp: "#ffe071",
    onlamp: "#190a0b",
  },
  sky: {
    faces: "caprasimo",
    print: "pale",
    photos: "ink",
    ground: "#8cc4f0",
    onground: "#10233a",
    paper: "#f3f6f8",
    ink: "#10233a",
    field: "#ff8aa8",
    onfield: "#10233a",
    lamp: "#ff4d2e",
    onlamp: "#10233a",
    round: true,
  },
  walnut: {
    faces: "zilla",
    print: "dark",
    photos: "natural",
    ground: "#26190f",
    onground: "#ece2d2",
    paper: "#e6dfd3",
    ink: "#26190f",
    field: "#56651f",
    onfield: "#f5f0df",
    lamp: "#f2a93b",
    onlamp: "#26190f",
  },
  orchid: {
    faces: "bagel",
    print: "pale",
    photos: "ink",
    ground: "#ff9cc0",
    onground: "#35101f",
    paper: "#fff6f3",
    ink: "#35101f",
    field: "#35101f",
    onfield: "#ffc4d9",
    lamp: "#fff04a",
    onlamp: "#35101f",
    round: true,
  },
  graphite: {
    faces: "wide",
    print: "mono",
    photos: "mono",
    ground: "#16181a",
    onground: "#eff0f1",
    paper: "#eceded",
    ink: "#16181a",
    field: "#ff5a1f",
    onfield: "#16181a",
    lamp: "#ff5a1f",
    onlamp: "#16181a",
  },
  crypt: {
    faces: "grenze",
    print: "mono",
    photos: "mono",
    ground: "#0b0b0c",
    onground: "#f1efe9",
    paper: "#ecebe8",
    ink: "#0b0b0c",
    field: "#b3131f",
    onfield: "#ffffff",
    lamp: "#d8202d",
    onlamp: "#ffffff",
  },
  spruce: {
    faces: "bricolage",
    print: "dark",
    photos: "ink",
    ground: "#10312f",
    onground: "#e3f1e7",
    paper: "#eef2ee",
    ink: "#0f2b29",
    field: "#b7e27a",
    onfield: "#0f2b29",
    lamp: "#c9f26b",
    onlamp: "#0f2b29",
  },
  tangerine: {
    faces: "epilogue",
    print: "pale",
    photos: "ink",
    ground: "#ff7d24",
    onground: "#150a05",
    paper: "#f3f3f2",
    ink: "#150a05",
    field: "#1f3fd6",
    onfield: WHITE,
    lamp: WHITE,
    onlamp: "#150a05",
  },
  marquee: {
    faces: "limelight",
    print: "dark",
    photos: "mono",
    ground: "#15120f",
    onground: "#f4efe6",
    paper: "#ecebe8",
    ink: "#15120f",
    field: "#c8202f",
    onfield: "#fbeed6",
    lamp: "#ffcf4a",
    onlamp: "#1a1030",
  },
  slate: {
    faces: "work",
    print: "natural",
    photos: "natural",
    ground: "#1e2a30",
    onground: WHITE,
    paper: "#f2f5f5",
    ink: "#18242a",
    field: "#cfdcd6",
    onfield: "#18242a",
    lamp: "#ffb020",
    onlamp: "#18242a",
  },
  barn: {
    faces: "rokkitt",
    print: "dark",
    photos: "ink",
    ground: "#520d12",
    onground: "#f4ece6",
    paper: "#eae9e6",
    ink: "#2f0a0c",
    field: "#1f4d68",
    onfield: "#f4f0ea",
    lamp: "#ffcb45",
    onlamp: "#2f0a0c",
  },
  quarry: {
    faces: "archivo",
    print: "mono",
    photos: "mono",
    ground: "#20221f",
    onground: "#f2f2ea",
    paper: "#e9eae3",
    ink: "#20221f",
    field: "#f2e233",
    onfield: "#20221f",
    lamp: "#f8ea3a",
    onlamp: "#20221f",
  },
  linen: {
    faces: "imbue",
    print: "natural",
    photos: "natural",
    ground: "#2c2a26",
    onground: "#f7f3ec",
    paper: "#e9ece7",
    ink: "#24221f",
    field: "#c9d6c4",
    onfield: "#24221f",
    lamp: "#f3c9a5",
    onlamp: "#24221f",
  },
  prairie: {
    faces: "besley",
    print: "natural",
    photos: "natural",
    ground: "#1d2b1a",
    onground: "#fbf8ea",
    paper: "#eef0e8",
    ink: "#1d2b1a",
    field: "#c4420e",
    onfield: "#ffffff",
    lamp: "#ffc935",
    onlamp: "#1d2b1a",
  },
} as const satisfies Record<string, Theme>;

export type ThemeId = keyof typeof themes;
