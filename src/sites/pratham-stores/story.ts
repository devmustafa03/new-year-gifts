import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "window",
  name: ["Pratham", "Stores"],
  town: "Manipal",
  title: "Pratham Stores, convenience store on M. Visvesvaraya Road, Manipal",
  description:
    "A convenience store on M. Visvesvaraya Road in Manipal, among MIT's hostels. Pratham means first, so here is what came first around it.",
  intro: "A convenience store on M. Visvesvaraya Road in Manipal, among the student hostels.",
  light: {
    open: "Open by its map listing until {until}, {left} from now.",
    closed: "Shut just now, by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Find the shop", href: "#visit" },
  places: [
    "Manipal, inland from the sea",
    "The town and its lake",
    "Around the campus",
    "The shop's door",
  ],
  sections: [
    {
      as: "years",
      id: "first",
      menu: "What came first",
      on: "deep",
      title: "Pratham means first",
      lead: "It is a word for first and foremost, and a boy's name too. In Manipal, quite a lot had to come first.",
      chapters: [
        {
          year: "First",
          title: "Mud, then lake",
          text: [
            "The name Manipal is traced to Tulu words for mud and for lake. The lake is still there, about a kilometre from the shop's door.",
          ],
          picture: {
            name: "lake",
            alt: "A wide lake with a small wooded island and a grassy shore in front",
            caption: "Mannapalla Lake, December 2026",
          },
        },
        {
          year: "1953",
          title: "A college on a bare hill",
          text: [
            "Manipal is described as a barren hill with few trees before Dr. T. M. A. Pai set to work on it. Kasturba Medical College was founded in 1953.",
          ],
          picture: {
            name: "hill-town",
            alt: "Red earth and a road, with a white dome and a tall pale tower among palms",
            caption: "A view over Manipal",
          },
        },
        {
          year: "1957",
          title: "The first 120",
          text: [
            "The engineering college, now MIT, opened on 11 May 1957 with 120 students. Its first classes borrowed room at the medical college.",
          ],
          picture: {
            name: "quadrangle",
            alt: "A five-sided college building with green roofs around a lawn, seen from above",
            caption: "Academic Block 1 of MIT from the air",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "errand",
      menu: "The errand",
      on: "paper",
      title: "First stop, then everything else",
      lead: "A convenience store earns its name in the small emergencies.",
      offers: [
        { name: "The forgotten thing", detail: "Every move into a hostel has at least one." },
        { name: "Before class", detail: "The listed opening time is 8:30, every day of the week." },
        { name: "After class", detail: "The listed closing time is 7:30 in the evening." },
        { name: "Sunday too", detail: "Forgetting things is not a weekday habit." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      title: "New here? Start at this door",
      lead: "Each arrow points the true way from the shop. Learn these and the first week is mostly done.",
      stops: [
        "MIT Gym",
        "Adithya Mess",
        "Student Plaza",
        ["Gate 2", "MIT Gate 2"],
        ["MIT Central Library", "Central Library"],
        ["Mannapalla Lake", "The lake"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "First, find the door",
      lead: "On M. Visvesvaraya Road, Manipal.",
      note: "The hours come from the map listing, and there is no telephone number on it. Directions will have to do.",
    },
  ],
  ending: {
    as: "picture",
    line: "Everything else can come second",
    picture: {
      name: "avenue",
      alt: "A long road under a tunnel of leafy trees with a few people far off",
      caption: "An avenue on the MIT campus",
    },
  },
  address: ["M. Visvesvaraya Road", "Manipal, Karnataka 576104"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/6698927386" },
    {
      label: "Wiktionary on pratham",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%A5%E0%A4%AE",
    },
    { label: "Wikipedia on Manipal", href: "https://en.wikipedia.org/wiki/Manipal" },
    {
      label: "Wikipedia on MIT, Manipal",
      href: "https://en.wikipedia.org/wiki/Manipal_Institute_of_Technology",
    },
  ],
};

export default story;
