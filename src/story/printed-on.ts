import type { On, Section } from "./story";

/** The colours each kind of section is printed in, unless the story asks for others. */
const PRINTED_ON: Readonly<Record<Section["as"], On>> = {
  beside: "ground",
  ledger: "paper",
  lit: "ground",
  map: "ground",
  menu: "paper",
  poster: "field",
  row: "deep",
  sheets: "field",
  signpost: "ground",
  spread: "field",
  strip: "paper",
  then: "deep",
  week: "ground",
  years: "ground",
};

export const printedOn = (section: Section): On => section.on ?? PRINTED_ON[section.as];
