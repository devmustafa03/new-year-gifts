import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "window",
  name: ["Guru Hair", "Decoration"],
  town: "Manna E Khelli",
  title: "Guru Hair Decoration, hairdresser in Manna E Khelli",
  description:
    "A hairdresser on the Hallikhed road in Manna E Khelli, in the district that made decoration famous in black and silver.",
  intro: "A hairdresser on the Hallikhed road in Manna E Khelli, Bidar district.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. The chair is free again {when} at {opens}.",
  },
  action: { label: "Call the hairdresser", href: "tel:+919986647898" },
  places: [
    "Fields of the Bidar country",
    "Manna E Khelli on its highway",
    "The village streets",
    "The hairdresser's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "decoration",
      menu: "Decoration",
      title: "Decoration runs deep here",
      lead: "Others cut hair. This name says decoration, and Bidar knows something about that.",
      chapters: [
        {
          title: "Silver on black",
          text: [
            "Bidriware is black metal with silver set into it. It grew up in Bidar under the Bahmani sultans, from the fourteenth century.",
          ],
          picture: {
            name: "betel-box",
            alt: "A dark lidded metal box covered in silver flowers and leaves",
            caption: "A betel box, probably from Bidar, in the Louvre",
          },
        },
        {
          title: "The secret is soil",
          text: [
            "Craftsmen traditionally take earth from the grounds of Bidar fort and make it into a paste. It turns the metal black and leaves the silver bright.",
          ],
          picture: {
            name: "fort-gate",
            alt: "A tall arched stone gateway with round towers under a clear sky",
            caption: "A gateway at Bidar fort",
          },
        },
        {
          title: "Nothing left plain",
          text: [
            "Even overhead, people here found room for a pattern. A good head deserves the same attention.",
          ],
          picture: {
            name: "ceiling",
            alt: "A round painted medallion ringed with small flower shapes on a pale ceiling",
            caption: "Painted decoration at Bidar fort",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "chair",
      menu: "The chair",
      on: "paper",
      title: "Thirteen hours of good hair",
      lead: "By its map listing the shop opens at seven in the morning and shuts at eight at night, all week.",
      offers: [
        { name: "Hairdressing", detail: "Guru once meant weighty. Take the advice lightly." },
        { name: "Colour and highlights", detail: "Both appear against its name on Justdial." },
        { name: "Seven days", detail: "Sunday is no day off, by the listing." },
        { name: "99866 47898", detail: "Ring before a big day." },
      ],
    },
    {
      as: "lit",
      id: "village",
      menu: "The village",
      on: "deep",
      title: "All these heads",
      text: "Manna E Khelli sits on the national highway between Pune and Machilipatnam. Plenty of roofs, and under each one somebody who will need a trim.",
      picture: {
        name: "village",
        alt: "Rooftops of a village in many colours under a blue sky with clouds",
        caption: "Manna E Khelli from above",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way did you come?",
      lead: "Every arrow points the true way from the door.",
      stops: [
        ["Manna E Khelli", "The village centre"],
        "Hallikheda",
        ["Humanabad", "Humnabad"],
        "Bidar",
        "Zaheerabad",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Take a head to this door",
      lead: "Hallikhed-MannaEkhelli Road, Manna E Khelli.",
      note: "Bring your own head. The decoration is done here.",
    },
  ],
  ending: { as: "roof", line: "Leave decorated" },
  address: ["Hallikhed-MannaEkhelli Road", "Manna E Khelli, Karnataka 585227"],
  phone: { label: "99866 47898", href: "tel:+919986647898" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4375135489" },
    {
      label: "Justdial's salon list",
      href: "https://www.justdial.com/Bidar/Salons-in-Ranjol-Kheni/nct-10418299",
    },
    { label: "Wikipedia on Bidriware", href: "https://en.wikipedia.org/wiki/Bidriware" },
    { label: "Wikipedia on the village", href: "https://en.wikipedia.org/wiki/Mannaekhalli" },
    { label: "Wiktionary on guru", href: "https://en.wiktionary.org/wiki/guru" },
  ],
};

export default story;
