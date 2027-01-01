import type { Week } from "@/lib/opening-hours";
import type { SavedPicture } from "../../scripts/pictures/commons";
import type { OldMap } from "../../scripts/place/old-map";
import type { Landmark, StreetMap } from "../../scripts/place/street-map";
import type { Photos, ThemeId } from "./themes";

/** The colours a section is printed in. `deep` is the paper, one step darker. */
export type On = "ground" | "paper" | "deep" | "field";

/** A picture saved in public/<shop>/pictures, called by its file name. */
export interface Picture {
  name: string;
  alt: string;
  caption?: string;
}

export interface Link {
  label: string;
  href: string;
}

export interface Chapter {
  title: string;
  text: readonly string[];
  picture?: Picture;
}

export interface Offer {
  name: string;
  detail?: string;
}

interface Part {
  /** The section's address on the page, as in #visit. */
  id: string;
  title: string;
  lead?: string;
  /** Its name in the menu at the top. Left out for sections nobody would look for. */
  menu?: string;
  on?: On;
}

/** What the shop's story is. */
export type Beside = Part & { as: "beside"; chapters: readonly Chapter[] };
export type Sheets = Part & { as: "sheets"; chapters: readonly (Chapter & { picture: Picture })[] };
export type Strip = Part & { as: "strip"; chapters: readonly (Chapter & { picture: Picture })[] };
export type Years = Part & { as: "years"; chapters: readonly (Chapter & { year: string })[] };
export type Lit = Part & { as: "lit"; text: string; picture: Picture };
export type Then = Part & { as: "then"; text?: string };
/** What it offers. */
export type Ledger = Part & { as: "ledger"; offers: readonly Offer[]; picture?: Picture };
export type Poster = Part & { as: "poster"; offers: readonly Offer[] };
export type Menu = Part & {
  as: "menu";
  groups: readonly { title: string; items: readonly Offer[] }[];
  note?: string;
};
export type Spread = Part & { as: "spread"; offers: readonly Offer[]; picture: Picture };
/** What is around it. */
export type Row = Part & {
  as: "row";
  stops: readonly { picture: Picture; name: string; away: string }[];
};
export type Signpost = Part & {
  as: "signpost";
  /** Names from the shop's landmarks.json, or `[name there, name to show]`. */
  stops: readonly (string | readonly [listed: string, shown: string])[];
};
/** How to find it. */
export type Visit = Part & { as: "map" | "week"; note?: string };

export type Section =
  | Beside
  | Sheets
  | Strip
  | Years
  | Lit
  | Then
  | Ledger
  | Poster
  | Menu
  | Spread
  | Row
  | Signpost
  | Visit;

export type Ending =
  | { as: "picture"; line: string; picture: Picture }
  | { as: "wall"; line: string }
  | { as: "roof"; line: string };

/** Everything one shop's page says, and the choices that make it look like no other. */
export interface Story {
  theme: ThemeId;
  /** Overrides the theme, for a shop whose pictures are good enough to show as they are. */
  photos?: Photos;
  opening: "banner" | "sill" | "panel" | "window";
  /** The name on the first screen, broken where it should break on a phone. */
  name: readonly [string] | readonly [string, string];
  /** How many letters at the end of the first line turn up after the rest, when that is the story. */
  late?: number;
  /** The town, as people there would say it. */
  town: string;
  title: string;
  description: string;
  /** One sentence that says plainly what this is. */
  intro: string;
  /** Left out when the shop's hours aren't known. A shop that never closes has no `closed`. */
  light?: { open: string; closed?: string };
  action: Link;
  /** What each aerial photo shows, widest first. */
  places: readonly [string, string, string, string];
  sections: readonly Section[];
  ending: Ending;
  address: readonly string[];
  phone?: Link;
  /** Where the facts come from. */
  sources: readonly Link[];
}

/** A story with the facts and files that were gathered for it. */
export interface Shop {
  story: Story;
  name: string;
  /** Two letters, as in `US` and `IN`. */
  country: string;
  /** Address of the shop's folder of pictures. */
  folder: string;
  week: Week | null;
  timeZone: string;
  social: string;
  map: StreetMap;
  landmarks: readonly Landmark[];
  oldMap: OldMap | null;
  pictures: Readonly<Record<string, SavedPicture>>;
  directions: string;
}
