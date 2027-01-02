import { printedOn } from "../../src/story/printed-on.ts";
import type { Ending, On, Section, Story } from "../../src/story/story.ts";

/** What was found out about a shop, for the story to be held against. */
export interface Gathered {
  country: string;
  /** Names of the pictures saved for it. */
  pictures: readonly string[];
  landmarks: readonly string[];
  hasHours: boolean;
  neverCloses?: boolean;
  oldMapYear: number | null;
  /** The research notes. Every number in the story has to be in them. */
  notes: string;
}

type Words = readonly [path: string, text: string];

const TELLS_THE_STORY: readonly Section["as"][] = ["beside", "sheets", "strip", "years", "lit"];
const SHOWS_THE_OFFER: readonly Section["as"][] = ["ledger", "poster", "menu", "spread"];
const ENDS_ON: Readonly<Record<Ending["as"], On>> = {
  picture: "paper",
  wall: "field",
  roof: "ground",
};
const FEWEST_PICTURES = 3;

/** The most letters each line can hold before it breaks its layout. The first match counts. */
const LONGEST: readonly (readonly [path: RegExp, letters: number])[] = [
  [/^title$/, 70],
  [/^description$/, 165],
  [/^intro$/, 88],
  [/^town$/, 34],
  [/^light\./, 84],
  [/^action\.label$/, 22],
  [/^places\./, 34],
  [/^ending\.line$/, 32],
  [/\.menu$/, 16],
  [/\.groups\.\d+\.title$/, 24],
  [/\.title$/, 34],
  [/\.lead$/, 110],
  [/\.caption$/, 64],
  [/\.alt$/, 150],
  [/\.year$/, 5],
  [/\.(offers|items)\.\d+\.name$/, 36],
  [/\.detail$/, 100],
  [/\.note$/, 220],
  [/\.text$/, 210],
  [/\.text\.\d+$/, 340],
];
const LONGEST_ON_POSTER = 18;
const SHORTEST_ALT = 15;

const QUOTATION = /“[^”]*”/g;
/** These pages are about a shop and not by it. "US" in capitals is a country or a road. */
const AS_THE_SHOP = /\b(?:[Ww]e(?:'(?:re|ve|ll))?|[Oo]urs?(?! Lady\b)|us|[Mm]y)\b/;
/** Nor are they a letter to its owner, who knows where the door is. */
const TO_THE_OWNER =
  /(?<!\bto )\b[Yy]our (?:door|doorstep|shop|store|counter|sign|signboard|customers|shutters?)\b/;
const STOCK_PHRASE =
  /hidden gem|nestled|bustling|vibrant|charming|quaint|passion|journey|tapestry|testament|elevates?\b|unforgettable|timeless|iconic|beloved|one-stop|state-of-the-art|more than (?:just )?an? |(?:not|isn't|wasn't) just|step (?:inside|into|back)|\bwhere \w+ meets|taste of|heart of|look no further|whether you|world-class|second to none|friendly faces|something for everyone|best-kept secret|rich history|(?:stands|serves) as|boasts|must-visit|memory lane|time stands still/i;
/** A caption says what its picture is. */
const NOT_THE_SHOPS =
  /\bnot (?:\w+ )?(?:the|this) (?:shop|store|cafe|studio|restaurant|hotel|salon|clinic|firm)\b/i;
const DASH = /[—–]| - /;
const BRITISH =
  /\b\w*(?:colour|flavour|favour|neighbour|harbour|centre|theatre|jeweller|storey|kerb|tyre|metre|grey|travell|organis|realis|recognis)\w*/i;
const LONG_NUMBER = /\d[\d,]*\d/g;

/** Fields that hold names and settings rather than words for the page. */
const NOT_WORDS = new Set(["href", "id", "as", "on", "theme", "opening", "photos", "sources"]);

/** A picture's file name, and what the map calls a landmark that the page calls something else. */
const NEVER_SHOWN = /picture\.name$|\.stops\.\d+\.0$/;

function wordsIn(value: unknown, path: string): Words[] {
  if (typeof value === "string") return NEVER_SHOWN.test(path) ? [] : [[path, value]];
  if (typeof value !== "object" || value === null) return [];
  return Object.entries(value).flatMap(([key, inside]) =>
    NOT_WORDS.has(key) ? [] : wordsIn(inside, path ? `${path}.${key}` : key),
  );
}

const picturesIn = (value: unknown): string[] =>
  typeof value !== "object" || value === null
    ? []
    : Object.entries(value).flatMap(([key, inside]) =>
        key === "picture" ? [(inside as { name: string }).name] : picturesIn(inside),
      );

function wording(words: readonly Words[], country: string, name: Story["name"]): string[] {
  return words.flatMap(([path, text]) => {
    // A shop may be called My Baby Yard, and the name on the first screen comes in two halves.
    const own = path.startsWith("name.")
      ? ""
      : text.replace(QUOTATION, "").replaceAll(name.join(" "), "");
    const found = [
      [AS_THE_SHOP.exec(own), "speaks as the shop"],
      [TO_THE_OWNER.exec(own), "speaks to the owner"],
      [STOCK_PHRASE.exec(own), "uses a stock phrase"],
      [DASH.exec(own), "uses a dash"],
      [/!/.exec(own), "shouts"],
      [path.endsWith(".caption") ? NOT_THE_SHOPS.exec(own) : null, "says what its picture isn't"],
      [country === "US" && !path.includes("stops") ? BRITISH.exec(own) : null, "isn't US spelling"],
    ] as const;
    return found.flatMap(([match, fault]) => (match ? [`${path} ${fault}: "${match[0]}"`] : []));
  });
}

function lengths(words: readonly Words[]): string[] {
  return words.flatMap(([path, text]) => {
    const most = LONGEST.find(([where]) => where.test(path))?.[1];
    if (most && text.length > most) return [`${path} has ${text.length} letters, ${most} at most`];
    if (path.endsWith(".alt") && text.length < SHORTEST_ALT) return [`${path} says too little`];
    return [];
  });
}

/** A number that isn't in the notes was probably made up. */
function numbers(words: readonly Words[], story: Story, { notes, oldMapYear }: Gathered): string[] {
  const known = [notes, story.address.join(" "), story.name.join(" "), String(oldMapYear)]
    .join(" ")
    .replaceAll(",", "");
  return words
    .filter(([path]) => !/^(?:address|phone)/.test(path))
    .flatMap(([path, text]) =>
      (text.match(LONG_NUMBER) ?? [])
        .filter((number) => number.replaceAll(",", "").length > 2)
        .filter((number) => !known.includes(number.replaceAll(",", "")))
        .map((number) => `${path} says ${number}, which is not in the notes`),
    );
}

function pictures(story: Story, saved: readonly string[]): string[] {
  const used = picturesIn(story);
  return [
    ...used.filter((name) => !saved.includes(name)).map((name) => `picture ${name} is not saved`),
    ...saved
      .filter((name) => !used.includes(name))
      .map((name) => `picture ${name} is saved but not used`),
    ...used
      .filter((name, index) => used.indexOf(name) !== index)
      .map((name) => `picture ${name} is used twice`),
    ...(used.length < FEWEST_PICTURES ? [`only ${used.length} pictures, besides the maps`] : []),
  ];
}

function layout({ sections, opening, ending, action }: Story): string[] {
  const kinds = sections.map((section) => section.as);
  const colours = [
    opening === "panel" ? "field" : null,
    ...sections.map(printedOn),
    ENDS_ON[ending.as],
  ];
  const ids = sections.map(({ id }) => id);
  const inMenu = sections.filter(({ menu }) => menu).length;
  const last = sections.at(-1);
  return [
    sections.length < 4 || sections.length > 7 ? `${sections.length} sections, not 4 to 7` : "",
    kinds.some((kind) => TELLS_THE_STORY.includes(kind)) ? "" : "no section tells the story",
    kinds.some((kind) => SHOWS_THE_OFFER.includes(kind)) ? "" : "no section shows what it offers",
    last?.id === "visit" && /^(?:map|week)$/.test(last.as)
      ? ""
      : "the last section has to be the visit, a map or a week",
    inMenu < 2 || inMenu > 4 ? `${inMenu} sections in the menu, not 2 to 4` : "",
    action.href.startsWith("#") && !ids.includes(action.href.slice(1))
      ? `the button goes to ${action.href}, which is not there`
      : "",
    ...ids
      .filter((id, index) => !/^[a-z-]+$/.test(id) || ids.indexOf(id) !== index)
      .map((id) => `section id "${id}" is unclear or used twice`),
    ...kinds
      .filter((kind, index) => kind === kinds[index + 1])
      .map((kind) => `two ${kind} sections in a row`),
    ...colours
      .slice(1)
      .flatMap((colour, index) =>
        colour === colours[index]
          ? [
              `${ids[index - 1] ?? "the opening"} and ${ids[index] ?? "the ending"} share the same colour`,
            ]
          : [],
      ),
  ].filter(Boolean);
}

const SLOTS = { open: ["{until}", "{left}"], closed: ["{when}", "{opens}"] } as const;

function light({ light: words, sections }: Story, { hasHours, neverCloses }: Gathered): string[] {
  const needsHours = sections.some((section) => section.as === "week");
  if (!hasHours) {
    return words || needsHours ? ["the shop has no hours, so no light and no week"] : [];
  }
  if (!words) return ["the shop has hours, so its light needs words"];
  const { open, closed = "" } = words;
  if (neverCloses) {
    return SLOTS.open
      .filter((slot) => open.includes(slot))
      .map((slot) => `the shop never closes, so its light can't say ${slot}`);
  }
  return [
    ...SLOTS.open.filter((slot) => !open.includes(slot)),
    ...SLOTS.closed.filter((slot) => !closed.includes(slot)),
  ]
    .map((slot) => `the light never says ${slot}`)
    .concat(/\bon \{when\}/i.test(closed) ? ['"on {when}" reads "on today"'] : []);
}

const digits = (text: string) => text.replace(/\D/g, "").replace(/^0+/, "");

function facts(story: Story, gathered: Gathered): string[] {
  const { sections, phone, sources, address } = story;
  const unknown = sections.flatMap((section) =>
    section.as === "signpost"
      ? section.stops
          .map((stop) => (typeof stop === "string" ? stop : stop[0]))
          .filter((name) => !gathered.landmarks.includes(name))
      : [],
  );
  return [
    ...unknown.map((name) => `no landmark called ${name}`),
    sections.some((section) => section.as === "then") && !gathered.oldMapYear
      ? "there is no old map to show"
      : "",
    phone && !digits(phone.href).endsWith(digits(phone.label))
      ? "the telephone link dials another number than it shows"
      : "",
    sources.length === 0 ? "there is no source" : "",
    ...sources
      .filter(({ href }) => !href.startsWith("https://"))
      .map(({ label }) => `the source "${label}" needs an https address`),
    gathered.country === "US" && !/, [A-Z]{2} \d{5}$/.test(address.at(-1) ?? "")
      ? 'the address has to end like "Salem, OR 97301"'
      : "",
  ].filter(Boolean);
}

/** Everything an editor would send back, in plain words. Empty when the story can be built. */
export function problemsIn(story: Story, gathered: Gathered): string[] {
  const words = wordsIn(story, "");
  const shouting = story.sections.flatMap((section, index) =>
    section.as === "poster"
      ? section.offers
          .filter(({ name }) => name.length > LONGEST_ON_POSTER)
          .map(({ name }) => `sections.${index} "${name}" is too long for a poster`)
      : [],
  );
  return [
    ...layout(story),
    ...light(story, gathered),
    ...facts(story, gathered),
    ...pictures(story, gathered.pictures),
    ...lengths(words),
    ...shouting,
    ...wording(words, gathered.country, story.name),
    ...numbers(words, story, gathered),
  ];
}
