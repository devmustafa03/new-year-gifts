import type { Story } from "@/story/story";

const story: Story = {
  theme: "tangerine",
  photos: "natural",
  opening: "window",
  name: ["Photo Shop", "at Dhodiya"],
  town: "Dhodiya, Banswara",
  title: "The photo shop at Dhodiya, on SH10 in Banswara district",
  description:
    "A photo shop on state highway 10 at Dhodiya, about nine kilometres inside the tropics, in the country of the Mahi.",
  intro: "A photo shop on state highway 10 at Dhodiya, in Banswara district.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call the photo shop", href: "tel:+916350201037" },
  places: [
    "The Mahi and its country",
    "The fields around Dhodiya",
    "Dhodiya",
    "The photo shop's corner",
  ],
  sections: [
    {
      as: "lit",
      id: "tropic",
      menu: "The line",
      on: "deep",
      title: "Nine kilometres inside the tropics",
      text: "The Tropic of Cancer passes about nine kilometres north of this counter. The Mahi, the big river in these parts, crosses that line twice. It seems to have had trouble deciding.",
      picture: {
        name: "village",
        alt: "Flat fields, some bright green and some bare, with scattered trees and one tiled roof, seen from a height",
        caption: "Farm country in Banswara district",
      },
    },
    {
      as: "sheets",
      id: "sights",
      menu: "Sights",
      title: "Worth a frame",
      lead: "A photo shop is only as good as what walks past it. The neighbourhood does its share.",
      chapters: [
        {
          title: "The one that won't hold still",
          text: [
            "Sparrows do not book sittings, face the wrong way and leave without paying. This one stayed long enough.",
          ],
          picture: {
            name: "sparrow",
            alt: "A house sparrow seen from behind on a thin wooden rail, its head turned to the left",
            caption: "A house sparrow, photographed in Banswara",
          },
        },
        {
          title: "Colour that needs no help",
          text: ["Palash is called the flame of the forest. In flower, it makes the point."],
          picture: {
            name: "palash",
            alt: "A tree thick with orange red flowers against a deep blue sky",
            caption: "A palash tree in flower",
          },
        },
        {
          title: "The wide shot",
          text: [
            "The Mahi Bajaj Sagar dam went up between 1972 and 1983, for power and water. Use the wide end of the lens, then wish it were wider.",
          ],
          picture: {
            name: "dam",
            alt: "A long concrete dam with a row of gates above green water, and small figures on a walkway below",
            caption: "Mahi Bajaj Sagar dam, Banswara",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "ask",
      menu: "To ask",
      on: "paper",
      title: "Before the shutter clicks",
      lead: "Four things worth asking a photo shop. Ring and see.",
      offers: [
        {
          name: "Passport size",
          detail: "Ask how many come on a sheet, and bring a straight face.",
        },
        {
          name: "Prints from a phone",
          detail: "Pick the picture first. This can take longer than the printing.",
        },
        { name: "A frame", detail: "For the one print that should not live in a drawer." },
        { name: "When to collect", detail: "Ask before you leave. It saves a second ride." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way is everything",
      lead: "Each arrow points the true way from the shop. Nearest first.",
      stops: ["Amba", "Santrampur", "Kadana Dam", "Partapur", "Jhalod", "Mahi River"],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Come in and hold still",
      lead: "On SH10 at Dhodiya. The hours are from the map listing.",
    },
  ],
  ending: { as: "roof", line: "Hold it right there" },
  address: ["SH10, Dhodiya", "Banswara district, Rajasthan 327031"],
  phone: { label: "63502 01037", href: "tel:+916350201037" },
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/12582214773" },
    {
      label: "Wikipedia on the Tropic of Cancer",
      href: "https://en.wikipedia.org/wiki/Tropic_of_Cancer",
    },
    { label: "Wikipedia on the Mahi", href: "https://en.wikipedia.org/wiki/Mahi_River" },
  ],
};

export default story;
