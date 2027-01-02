import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  photos: "natural",
  opening: "window",
  name: ["Anand", "Shree"],
  town: "Bodh Gaya",
  title: "Anand Shree, a guest house in Bodh Gaya",
  description:
    "A guest house on Ashok Road in Bodh Gaya. Its name calls to mind Ananda, the companion of the Buddha who was known for his memory.",
  intro: "A guest house in Bodh Gaya, across from the International Meditation Centre.",
  action: { label: "Call the guest house", href: "tel:+919708964922" },
  places: [
    "Gaya and its rivers",
    "Bodh Gaya beside its river",
    "The lanes around Ashok Road",
    "The guest house",
  ],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "The man who remembered it all",
      lead: "In Bodh Gaya, a house called Anand brings one person to mind.",
      chapters: [
        {
          title: "First, joy",
          text: [
            "Ananda means joy, or bliss. Shree is a mark of respect, and also a word for radiance. Anand is a man's name too, so the sign may simply be honouring somebody.",
          ],
          picture: {
            name: "palm-leaf",
            alt: "A long palm leaf of Indian script with small painted scenes of seated and standing figures",
            caption: "Scenes from the Buddha's life on a palm leaf, Bihar, about 1150",
          },
        },
        {
          title: "Twenty-five years at his side",
          text: [
            "Ananda was the Buddha's first cousin and looked after him for twenty-five years. Of all the disciples, he had the best memory. He was also counted first in attention to others, which any guest would welcome.",
          ],
        },
        {
          title: "Thus have I heard",
          text: [
            "Many of the early discourses begin with those words. Most traditions say they are Ananda's: he had listened, and he could say it all again.",
          ],
          picture: {
            name: "mahabodhi",
            alt: "The tall carved tower of a temple rising above green trees",
            caption: "The Mahabodhi Temple at Bodh Gaya",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "stay",
      menu: "A room",
      on: "field",
      title: "A good host remembers",
      lead: "A guest house with this name has something to live up to. Start by telling it yours.",
      offers: [
        { name: "A room", detail: "It is a guest house. Beds are the point." },
        {
          name: "Quiet across the way",
          detail: "The International Meditation Centre is opposite, by the hotel listing.",
        },
        { name: "Temples on foot", detail: "Comfortable shoes, easily slipped off." },
        { name: "A phone", detail: "97089 64922. Ask about your dates before you set out." },
      ],
    },
    {
      as: "row",
      id: "around",
      menu: "Nearby",
      title: "Three gates worth remembering",
      lead: "Thailand, China and a Tibetan monastery, all a few minutes from the door.",
      stops: [
        {
          picture: {
            name: "thai-gate",
            alt: "A white gateway with a pointed gabled roof and a golden winged figure",
          },
          name: "The Thai temple",
          away: "350 m south",
        },
        {
          picture: {
            name: "chinese-gate",
            alt: "A carved stone gateway with a temple with blue roofs behind it",
          },
          name: "The Chinese temple",
          away: "240 m east",
        },
        {
          picture: {
            name: "shechen",
            alt: "A red monastery with golden roof ornaments beside a flower garden",
          },
          name: "Shechen Monastery",
          away: "260 m east",
        },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Across from the meditation centre",
      lead: "On Ashok Road in Bodh Gaya, near the Thai temple.",
      note: "Coming in late? Ring first, so that somebody remembers to expect you.",
    },
  ],
  ending: { as: "wall", line: "Thus you have heard" },
  address: ["Ashok Road", "Bodh Gaya, Bihar 824231"],
  phone: { label: "97089 64922", href: "tel:+919708964922" },
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/3965241568" },
    {
      label: "Trip.com listing",
      href: "https://www.trip.com/hotels/bodh-gaya-hotel-detail-22783310/anand-shree-guest-house-bodhgaya/",
    },
    { label: "Wikipedia on Ananda", href: "https://en.wikipedia.org/wiki/Ananda" },
    {
      label: "Wiktionary on anand",
      href: "https://en.wiktionary.org/wiki/%E0%A4%86%E0%A4%A8%E0%A4%82%E0%A4%A6",
    },
    {
      label: "Wiktionary on shri",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B6%E0%A5%8D%E0%A4%B0%E0%A5%80",
    },
  ],
};

export default story;
