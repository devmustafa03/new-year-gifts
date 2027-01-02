import type { Story } from "@/story/story";

const story: Story = {
  theme: "linen",
  photos: "natural",
  opening: "window",
  name: ["Metuchen", "Barbershop"],
  town: "Metuchen, New Jersey",
  title: "Metuchen Barbershop on Main Street, Metuchen",
  description:
    "A barbershop at 254 Main Street, in the New Jersey town that once fought a newspaper contest over brains. Closed Wednesdays and Sundays.",
  intro: "A barbershop at 254 Main Street, Metuchen, with a limit on cuts a day.",
  light: {
    open: "Open till {until} if the cuts last, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the barbershop", href: "tel:+17325159390" },
  places: ["Around Metuchen", "Metuchen", "Around Main Street", "The barbershop"],
  sections: [
    {
      as: "years",
      id: "brains",
      menu: "The brains",
      on: "deep",
      title: "A town that kept score on brains",
      lead: "The Brainy Borough has defended its title in print. A barber came into it too.",
      chapters: [
        {
          year: "1902",
          title: "A novelist moves in",
          text: [
            "Mary E. Wilkins married a Metuchen doctor on New Year's Day and became Mary Wilkins Freeman. A rival paper later claimed the town took the name Brainy Borough when she moved in.",
          ],
          picture: {
            name: "novelist",
            alt: "A black and white portrait of a woman in a lace dress, turned to one side",
            caption: "Mary E. Wilkins, photographed around 1900",
          },
        },
        {
          year: "1906",
          title: "The barber objects",
          text: [
            "Her novel The Debtor had come out, with a barber on a main street who kept gold fish and a “though silent, yellow canary.” Metuchen saw itself in the book. A town history says its barber objected to the bird.",
          ],
          picture: {
            name: "canary",
            alt: "A drawing of a yellow canary singing on a perch above a water dish",
            caption: "A less silent canary, drawn by Keulemans in 1869",
          },
        },
        {
          year: "1914",
          title: "Brains, one a week",
          text: [
            "A Bloomfield paper challenged for the title, one clever local a week. Metuchen led with Henry M. Alden, who edited Harper's Magazine.",
            "In August 1915 Metuchen's paper declared victory. The other side answered that it was still “very much in the fight.”",
          ],
          picture: {
            name: "literary-four",
            alt: "Four older men in dark suits seated in a row outdoors, in an old photograph",
            caption: "Howells, Twain, Alden and Hazeltine, 1908",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "chair",
      menu: "The chair",
      on: "field",
      title: "The outside is handled here",
      lead: "Standard haircuts for the heads of the Brainy Borough. The contents are left as found.",
      picture: {
        name: "forum",
        alt: "A brick corner theater with a marquee on a street under a gray sky",
        caption: "The Forum Theater on Main Street, December 2026",
      },
      offers: [
        { name: "Standard haircuts", detail: "No canary mentioned." },
        { name: "For men and women", detail: "Brains of all kinds." },
        {
          name: "A daily limit",
          detail: "Only so many cuts fit in a day. The shop may close before its posted time.",
        },
        { name: "Cash taken", detail: "Worth having in a pocket." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Nearby",
      on: "paper",
      title: "Which way to think",
      lead: "Each arrow points the true way from the door. One leads to a book box named for the nickname.",
      stops: [
        "Forum Theater",
        ["The Brainy Boro Honor Library", "Brainy Boro book box"],
        "Tommy's Pond",
        "Thomas Park",
        ["Metuchen Post Office", "Post office"],
        ["Metuchen", "Metuchen station"],
      ],
    },
    {
      as: "then",
      id: "then",
      on: "ground",
      title: "Where the tracks met, 1888",
      lead: "Before the nickname there were railroads, and they crossed here.",
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Use your head and come early",
      lead: "Monday, Tuesday, Thursday and Friday 8 to 2. Saturday 8 to 1.",
      note: "The shop may close early once the day's cuts are used up. Ring 732-515-9390 first.",
    },
  ],
  ending: {
    as: "picture",
    line: "Keep your head",
    picture: {
      name: "bridge",
      alt: "A railroad bridge lettered Metuchen crossing over a town street",
      caption: "The Main Street railroad bridge, December 2026",
    },
  },
  address: ["254 Main Street", "Metuchen, NJ 08840"],
  phone: { label: "(732) 515-9390", href: "tel:+17325159390" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/way/1408278078" },
    {
      label: "Metuchen Historic Preservation Committee on the Brainy Borough",
      href: "https://gardenstatelegacy.com/assets/files/Metuchen_The_Brainy_Borough_Reuter_GSL30.pdf",
    },
    {
      label: "The Debtor, at Project Gutenberg",
      href: "https://www.gutenberg.org/ebooks/17793",
    },
    {
      label: "Wikipedia on Mary Wilkins Freeman",
      href: "https://en.wikipedia.org/wiki/Mary_E._Wilkins_Freeman",
    },
  ],
};

export default story;
