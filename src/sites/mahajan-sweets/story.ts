import type { Story } from "@/story/story";

const story: Story = {
  theme: "orchid",
  photos: "natural",
  opening: "sill",
  name: ["Mahajan Sweets", "& Namkeen"],
  town: "Gurdaspur",
  title: "Mahajan Sweets & Namkeen Shop, Civil Line Road, Gurdaspur",
  description:
    "Sweets and namkeen on Civil Line Road in Gurdaspur. The name promises sweet and salty, so this page takes them in turns.",
  intro: "A sweet and namkeen shop on Civil Line Road, Gurdaspur.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919888462051" },
  places: ["The fields around Gurdaspur", "Gurdaspur", "Civil Lines", "The shop's door"],
  sections: [
    {
      as: "sheets",
      id: "turns",
      menu: "Taking turns",
      on: "paper",
      title: "Sweet first. No, salt first.",
      lead: "The name holds both, so neither gets to go twice in a row.",
      chapters: [
        {
          title: "Sweet: jalebi",
          text: [
            "Batter goes into hot oil in coils, then into sugar syrup. Nobody has managed to eat one tidily.",
          ],
          picture: {
            name: "jalebi",
            alt: "Coils of jalebi lifted out of a large pan of hot oil on a slotted ladle",
            caption: "Jalebi being fried in Mohali",
          },
        },
        {
          title: "Salty: sev",
          text: [
            "Crunchy fried noodles of chickpea flour. The word namkeen comes from namak, salt, by way of Persian.",
          ],
          picture: {
            name: "mathura-cart",
            alt: "Heaps of fried snacks on a blue cart beside a street in sunlight",
            caption: "A snack cart on Junction Road, Mathura",
          },
        },
        {
          title: "Sweet: barfi",
          text: [
            "The name comes from barf, the Persian word for snow. It keeps rather better than snow in a Punjab June.",
          ],
          picture: {
            name: "burfi",
            alt: "Rows of orange and cream sweets on steel trays in a glass counter",
            caption: "Burfi and peda on sale in Chennai",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "words",
      menu: "The words",
      on: "deep",
      title: "A great name for a counter",
      lead: "Split Mahajan in two and you get maha, great, and jana, a person.",
      offers: [
        {
          name: "Mahajan",
          detail: "A surname, and on the face of the words, a great person. No pressure.",
        },
        {
          name: "Mithai",
          detail: "From meetha, sweet. The word does not hide what it is up to.",
        },
        {
          name: "Namkeen",
          detail: "Salty. The other half of the name, and of the afternoon.",
        },
        {
          name: "Gurdaspur",
          detail: "The town is named after Guriya Das. The sweets are a later development.",
        },
      ],
    },
    {
      as: "poster",
      id: "counter",
      menu: "The counter",
      title: "Both halves, one counter",
      offers: [{ name: "Mithai" }, { name: "Namkeen" }, { name: "Eight to seven" }],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Follow your sweet tooth",
      lead: "Civil Line Road, Gurdaspur. Open eight in the morning to seven, by its map listing.",
      note: "After a box for an occasion? Ring 98884 62051 first. The salty tooth may come too.",
    },
  ],
  ending: { as: "roof", line: "Now, sweet or salty?" },
  address: ["Civil Line Road", "Gurdaspur, Punjab 143521"],
  phone: { label: "98884 62051", href: "tel:+919888462051" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/way/1524311602" },
    {
      label: "Wiktionary on mithai",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AE%E0%A4%BF%E0%A4%A0%E0%A4%BE%E0%A4%88",
    },
    {
      label: "Wiktionary on namkeen",
      href: "https://en.wiktionary.org/wiki/%E0%A4%A8%E0%A4%AE%E0%A4%95%E0%A5%80%E0%A4%A8",
    },
    {
      label: "Wiktionary on maha",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AE%E0%A4%B9%E0%A4%BE-",
    },
    { label: "Wiktionary on jana", href: "https://en.wiktionary.org/wiki/%E0%A4%9C%E0%A4%A8" },
    { label: "Wikipedia on Mahajan", href: "https://en.wikipedia.org/wiki/Mahajan" },
    { label: "Wikipedia on jalebi", href: "https://en.wikipedia.org/wiki/Jalebi" },
    { label: "Wikipedia on sev", href: "https://en.wikipedia.org/wiki/Sev_(food)" },
    { label: "Wikipedia on barfi", href: "https://en.wikipedia.org/wiki/Barfi" },
    { label: "Wikipedia on Gurdaspur", href: "https://en.wikipedia.org/wiki/Gurdaspur" },
  ],
};

export default story;
