import type { Story } from "@/story/story";

const story: Story = {
  theme: "mustard",
  photos: "natural",
  opening: "sill",
  name: ["Malik Electrical", "Contractor"],
  town: "IP Extension, Delhi",
  title: "Malik Electrical Contractor, Gurudwara Road, IP Extension",
  description:
    "An electrical contractor on Gurudwara Road in IP Extension, Delhi. Malik means the one in charge, so here is how Delhi first got its current.",
  intro: "An electrical contractor on Gurudwara Road, IP Extension, in east Delhi.",
  action: { label: "Call Malik", href: "tel:+919810651876" },
  places: [
    "Delhi and the Yamuna",
    "East of the river",
    "Around Gurudwara Road",
    "The contractor's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "current",
      menu: "The current",
      title: "Somebody has to be in charge",
      lead: "In Hindi, malik means the owner, the master, the boss. It is a name too, and a good one for a fuse box.",
      chapters: [
        {
          title: "Before the switch",
          text: [
            "Here is Chandni Chowk in the 1860s, across the river from this door. Shops, awnings, a very fine tree, and not one thing to plug in.",
          ],
          picture: {
            name: "chowk",
            alt: "Old sepia photograph of a wide street with a large tree in the middle and shops with awnings",
            caption: "Chandni Chowk, photographed by Samuel Bourne in the 1860s",
          },
        },
        {
          title: "1903: night into day",
          text: [
            "A writer in The Wire recalls that home supply arrived in 1903, and that agents went from door to door to explain the light that could “turn night into day”.",
            "Many were not sold. Nights, they said, were for sleeping.",
          ],
          picture: {
            name: "bulb",
            alt: "A clear pear shaped glass light bulb with a brass base in a dark display case",
            caption: "A lamp of about 1885, at the Franklin Institute, Philadelphia",
          },
        },
        {
          title: "1905: a power station",
          text: [
            "Records put Delhi's first diesel power station in 1905, at Lahori Gate. Someone has been reading meters and blaming them ever since.",
          ],
          picture: {
            name: "meters",
            alt: "A lit museum case holding rows of old black and grey electricity meters",
            caption: "Old meters at the BEST Museum, Mumbai",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "work",
      menu: "The work",
      on: "paper",
      title: "Wires, repairs and copies",
      lead: "What the listings put under this one name.",
      offers: [
        {
          name: "Electrical contracting",
          detail: "It is in the name. Wiring is no place for guesswork.",
        },
        {
          name: "Electronics repair",
          detail: "For things that worked perfectly well yesterday.",
        },
        {
          name: "Copying",
          detail: "The map also calls it a copy shop. Even the paperwork gets a second run.",
        },
        {
          name: "Three telephone numbers",
          detail: "One landline, two mobiles. Someone is meant to pick up.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "The circuit round Gurudwara Road",
      lead: "Every arrow points the true way from the door.",
      stops: [
        ["Pratap Library", "Pratap Library"],
        ["Bank of Baroda", "Bank of Baroda"],
        "Buddh Bazar",
        "Mayur Public School",
        ["Gurudwara Shri Guru Singh Sabha", "The gurudwara"],
        "DDA Park",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Where the boss can be found",
      lead: "B-2, Gurudwara Road, IP Extension.",
      note: "Ring before setting out: 011 2247 9849, 98106 51876 or 82878 90786.",
    },
  ],
  ending: { as: "roof", line: "Safely in charge" },
  address: ["B-2 Gurudwara Road", "IP Extension, Delhi 110092"],
  phone: { label: "98106 51876", href: "tel:+919810651876" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/9073264274" },
    {
      label: "Wiktionary on malik",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AE%E0%A4%BE%E0%A4%B2%E0%A4%BF%E0%A4%95",
    },
    {
      label: "The Wire on Delhi's first wires",
      href: "https://m.thewire.in/article/urban/delhi-the-wires-overhead/amp",
    },
    {
      label: "Wikipedia on Delhi's power supply",
      href: "https://en.wikipedia.org/wiki/Delhi_Transco_Limited",
    },
  ],
};

export default story;
