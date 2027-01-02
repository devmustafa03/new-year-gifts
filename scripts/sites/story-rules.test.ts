import { describe, expect, it } from "vitest";
import type { Picture, Section, Story } from "../../src/story/story.ts";
import { problemsIn, type Gathered } from "./story-rules.ts";

const picture = (name: string): Picture => ({ name, alt: `A long enough look at the ${name}` });

const sections: readonly Section[] = [
  {
    as: "lit",
    id: "name",
    menu: "The name",
    title: "Why the door is red",
    text: "Ann Lee painted it in 1962, the week she opened, so nobody could miss it.",
    picture: picture("door"),
  },
  {
    as: "ledger",
    id: "shelves",
    title: "On the shelves",
    offers: [{ name: "Paint" }, { name: "Brushes" }, { name: "Advice", detail: "Free." }],
    picture: picture("shelves"),
  },
  { as: "signpost", id: "around", title: "Nearby", stops: ["River", "Bridge", "Park", "Mill"] },
  { as: "then", id: "then", title: "Same street, 1901" },
  { as: "week", id: "visit", menu: "Hours", title: "Open six days" },
];

const story: Story = {
  theme: "bottle",
  opening: "banner",
  name: ["Lee's", "Paint"],
  town: "Main Street, Salem",
  title: "Lee's Paint, Main Street, Salem",
  description: "A paint shop with a red door on Main Street in Salem, Oregon, since 1962.",
  intro: "Paint, brushes and straight answers behind a red door since 1962.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "The paint is drying. Open again {when} at {opens}.",
  },
  action: { label: "Find the door", href: "#visit" },
  places: ["Willamette Valley", "Salem", "Downtown", "Main Street at Third"],
  sections,
  ending: { as: "picture", line: "Look for the red door", picture: picture("street") },
  address: ["12 Main Street", "Salem, OR 97301"],
  phone: { label: "(503) 555-0142", href: "tel:+15035550142" },
  sources: [{ label: "Salem Reporter", href: "https://example.com/lees" }],
};

const gathered: Gathered = {
  country: "US",
  pictures: ["door", "shelves", "street"],
  landmarks: ["River", "Bridge", "Park", "Mill"],
  hasHours: true,
  oldMapYear: 1901,
  notes: "- Ann Lee opened the shop in 1962 (https://example.com/lees)",
};

const withSection = (index: number, change: object): Story => ({
  ...story,
  sections: sections.map((section, at) =>
    at === index ? ({ ...section, ...change } as Section) : section,
  ),
});

describe("problemsIn", () => {
  it("finds nothing wrong with a sound story", () => {
    expect(problemsIn(story, gathered)).toEqual([]);
  });

  it.each([
    ["speaks as the shop", { lead: "We mix every color ourselves." }, /speaks as the shop/],
    ["lets a quotation speak", { lead: "“We mix it ourselves,” she said." }, null],
    ["names a US road", { lead: "Just off US 20." }, null],
    ["names a church", { lead: "Opposite Our Lady of Hope." }, null],
    ["speaks to the owner", { lead: "The red one is your door." }, /speaks to the owner/],
    ["offers to deliver", { lead: "Ask about delivery to your door." }, null],
    ["uses a stock phrase", { lead: "A hidden gem with a red door." }, /hidden gem/i],
    ["uses a dash", { lead: "Paint, brushes — and advice." }, /dash/],
    ["spells the British way", { lead: "Every colour on one wall." }, /colour/],
    ["states a number that nobody noted", { lead: "Over 4,500 cans." }, /4,500/],
    ["has a title too long for two lines", { title: "x ".repeat(25).trim() }, /title/],
  ])("%s", (_, change, expected) => {
    const problems = problemsIn(withSection(0, change), gathered);
    if (expected) expect(problems.join("\n")).toMatch(expected);
    else expect(problems).toEqual([]);
  });

  it("names the source that has no https address", () => {
    const sources = [...story.sources, { label: "Old directory", href: "http://example.com/" }];
    expect(problemsIn({ ...story, sources }, gathered)).toEqual([
      'the source "Old directory" needs an https address',
    ]);
    expect(problemsIn({ ...story, sources: [] }, gathered)).toEqual(["there is no source"]);
  });

  it("lets a shop's own name say My, and nothing else", () => {
    const named: Story = {
      ...story,
      name: ["My Baby", "Yard"],
      title: "My Baby Yard, Mill Street",
    };
    expect(problemsIn(named, gathered)).toEqual([]);
    expect(
      problemsIn({ ...named, intro: "My Baby Yard keeps my paint." }, gathered).join(),
    ).toMatch(/intro speaks as the shop: "my"/);
  });

  it.each([
    ["A can of red paint, not the shop's own", true],
    ["Brushes, not from this shop", true],
    ["A red door in Salem. Not for sale", false],
  ])("lets a caption say what its picture is, not what it isn't: %s", (caption, isWrong) => {
    const told = withSection(1, { picture: { ...picture("shelves"), caption } });
    expect(/what its picture isn't/.test(problemsIn(told, gathered).join())).toBe(isWrong);
  });

  it("wants every saved picture used, once, and every used picture saved", () => {
    expect(problemsIn(story, { ...gathered, pictures: ["door", "shelves"] }).join()).toMatch(
      /street is not saved/,
    );
    expect(
      problemsIn(story, { ...gathered, pictures: [...gathered.pictures, "barn"] }).join(),
    ).toMatch(/barn is saved but not used/);
    expect(problemsIn(withSection(1, { picture: picture("door") }), gathered).join()).toMatch(
      /door is used twice/,
    );
  });

  it("wants neighbours to differ in layout and colour", () => {
    expect(problemsIn(withSection(1, { on: "ground" }), gathered).join()).toMatch(/same colour/);
    expect(problemsIn({ ...story, ending: { as: "roof", line: "Lit" } }, gathered).join()).toMatch(
      /same colour/,
    );
  });

  it("wants the sentence about the light to fit the hours", () => {
    const light = { open: "Open.", closed: "Back on {when} at {opens}." };
    const problems = problemsIn({ ...story, light }, gathered).join("\n");
    expect(problems).toMatch(/\{until\}/);
    expect(problems).toMatch(/on \{when\}/);
    expect(problemsIn(story, { ...gathered, hasHours: false }).join()).toMatch(/no hours/);
  });

  it("lets a shop that never closes say so, without a closing time", () => {
    const never = { ...gathered, neverCloses: true };
    expect(problemsIn({ ...story, light: { open: "Open right now." } }, never).join()).not.toMatch(
      /light/,
    );
    expect(problemsIn({ ...story, light: { open: "Open until {until}." } }, never)).toContain(
      "the shop never closes, so its light can't say {until}",
    );
  });

  it("knows what the shop's folder can't show", () => {
    expect(problemsIn(story, { ...gathered, oldMapYear: null }).join()).toMatch(/old map/);
    expect(problemsIn(story, { ...gathered, landmarks: [] }).join()).toMatch(/River/);
  });

  it("reads the name a landmark is given on the page, not the one on the map", () => {
    const listed = "Mill - The Old One";
    const landmarks = [...gathered.landmarks, listed];
    const withStop = (stop: string | [string, string]) =>
      problemsIn(withSection(2, { stops: ["River", "Bridge", stop] }), { ...gathered, landmarks });
    expect(withStop([listed, "The old mill"])).toEqual([]);
    expect(withStop(listed).join()).toMatch(/dash/);
    expect(withStop(["Mill", listed]).join()).toMatch(/dash/);
  });

  it("wants the telephone link to dial the number it shows", () => {
    const phone = { label: "(503) 555-0142", href: "tel:+15035550199" };
    expect(problemsIn({ ...story, phone }, gathered).join()).toMatch(/telephone/);
  });
});
