import type { Story } from "@/story/story";

const story: Story = {
  theme: "quarry",
  photos: "natural",
  opening: "panel",
  name: ["Binapani", "Engineering Works"],
  town: "Mirzabazar, Medinipur",
  title: "Binapani Engineering Works, Mahindra repairs in Medinipur",
  description:
    "A garage at Mirzabazar in Medinipur that repairs and services Mahindra vehicles, with a name that means veena in hand.",
  intro: "A garage at Mirzabazar, Medinipur, for Mahindra repairs and service.",
  action: { label: "Call the garage", href: "tel:+917872346456" },
  places: [
    "Medinipur and the Kangsabati",
    "The town above the river",
    "Around Mirzabazar",
    "The garage roof",
  ],
  sections: [
    {
      as: "sheets",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "Veena in hand",
      lead: "Bina is the veena. Pani is the hand. Together they are a name for Saraswati.",
      chapters: [
        {
          title: "Who holds it",
          text: [
            "Saraswati is shown with a veena in her arms. She looks after knowledge and the arts. In 2027 her puja falls on 11 February.",
          ],
          picture: {
            name: "saraswati-print",
            alt: "Painted print of Saraswati seated on a rock by water, playing a veena, with a peacock",
            caption: "Saraswati with her veena, after Raja Ravi Varma",
          },
        },
        {
          title: "What is held",
          text: [
            "A long neck, a row of frets and a gourd. It takes knowledge to build one and patience to set it right.",
          ],
          picture: {
            name: "veena",
            alt: "A wooden Saraswati veena with a round body and a gourd under its neck, on a grey ground",
            caption: "A Saraswati veena",
          },
        },
        {
          title: "Then it is tuned",
          text: [
            "Each string has its peg. Turn one a little and listen. Anyone who has traced a fault in a wiring loom knows the feeling.",
          ],
          picture: {
            name: "tuning-pegs",
            alt: "Close view of a row of round wooden tuning pegs on a veena",
            caption: "Tuning pegs of a Saraswati veena",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "work",
      on: "deep",
      menu: "The work",
      title: "This one has wheels",
      lead: "The garage's own page names Mahindra & Mahindra vehicles, and this work on them.",
      offers: [
        { name: "Repairs", detail: "For the noise that was not there last week." },
        { name: "Servicing", detail: "The tune-up before anything sounds wrong." },
        { name: "Spare parts", detail: "Ask for yours by telephone before setting out." },
        {
          name: "Electrical diagnostics",
          detail: "Finding the one wire that is playing off key.",
        },
      ],
      picture: {
        name: "bolero",
        alt: "A silver Mahindra Bolero parked on red earth beside green bushes",
        caption: "A Mahindra Bolero",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from Mirzabazar",
      lead: "Each one points the true way from the garage.",
      stops: [
        ["Kar's Restaurant", "Kar’s Restaurant"],
        ["Najir Khana - Ruin", "Najir Khana ruin"],
        ["Urban Primary Health Centre", "Health Centre"],
        ["Midnapore Medical College", "Medical College"],
        ["Midnapore", "Midnapore station"],
        ["Kharagpur Junction", "Kharagpur Junction"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Bring the one that rattles",
      lead: "Mirzabazar, Medinipur 721101.",
      note: "Ring before setting out, to check that the garage is open and can take the vehicle. 78723 46456.",
    },
  ],
  ending: {
    as: "picture",
    line: "May it run in tune",
    picture: {
      name: "river",
      alt: "A broad river under heavy clouds at dusk, with small figures wading in the shallows",
      caption: "The Kangsabati, Medinipur's river",
    },
  },
  address: ["Mirzabazar", "Medinipur, West Bengal 721101"],
  phone: { label: "78723 46456", href: "tel:+917872346456" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4485354289" },
    {
      label: "The garage's Facebook page",
      href: "https://www.facebook.com/binnapaniengineeringworks/",
    },
    {
      label: "Wiktionary on bina",
      href: "https://en.wiktionary.org/wiki/%E0%A6%AC%E0%A7%80%E0%A6%A3%E0%A6%BE",
    },
    {
      label: "Wiktionary on pani",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AA%E0%A4%BE%E0%A4%A3%E0%A4%BF",
    },
    { label: "Wikipedia on Saraswati", href: "https://en.wikipedia.org/wiki/Saraswati" },
    {
      label: "Wikipedia on Vasant Panchami",
      href: "https://en.wikipedia.org/wiki/Vasant_Panchami",
    },
    { label: "Wikipedia on Midnapore", href: "https://en.wikipedia.org/wiki/Midnapore" },
  ],
};

export default story;
