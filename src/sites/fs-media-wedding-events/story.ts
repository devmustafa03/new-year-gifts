import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  photos: "natural",
  opening: "window",
  name: ["FS Media", "Wedding Events"],
  town: "Ernakulam, Kochi",
  title: "FS Media Wedding Events on Lisie Hospital Road, Ernakulam",
  description:
    "A photo studio for wedding events on Lisie Hospital Road, Ernakulam, and the timed, unrepeatable moment a Kerala wedding turns on.",
  intro: "A photo studio for wedding events, upstairs on Lisie Hospital Road in Ernakulam.",
  action: { label: "Call the studio", href: "tel:+914844041724" },
  places: [
    "Kochi and its backwaters",
    "Ernakulam by the water",
    "Around Lisie Hospital Road",
    "The studio's building",
  ],
  sections: [
    {
      as: "sheets",
      id: "day",
      menu: "The day",
      on: "deep",
      title: "This moment has a start time",
      lead: "A wedding can be planned for months and still turn on the time picked for it.",
      chapters: [
        {
          title: "First, the clock",
          text: [
            "The chosen time is the muhurtham. As a unit, a muhurta is 48 minutes, a thirtieth of a day. A camera is wise to be ready well before it starts.",
          ],
          picture: {
            name: "lamp-and-para",
            alt: "A tall brass oil lamp beside a brass measure holding a spray of golden fronds",
            caption: "A brass lamp and a filled para",
          },
        },
        {
          title: "The flowers wait too",
          text: [
            "Jasmine is usually picked as buds in the early morning. It opens after dark, so a morning garland is still keeping something back.",
          ],
          picture: {
            name: "jasmine-buds",
            alt: "A cluster of closed white jasmine buds among green leaves",
            caption: "Jasmine buds, not yet open",
          },
        },
        {
          title: "Then everybody eats",
          text: [
            "The sadya arrives on a banana leaf and ends with payasam. Then the leaf is folded, and the photographer may finally think about lunch.",
          ],
          picture: {
            name: "sadya",
            alt: "Rice and small helpings of many dishes laid out on a banana leaf, with a pappadam",
            caption: "A Kerala sadya on its leaf",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "tie",
      on: "ground",
      title: "Tied once",
      text: "A Hindu groom ties the thali around the bride's neck. Saint Thomas Christian brides wear the minnu, with its cross. Neither moment is improved by asking to do it again.",
      picture: {
        name: "lamp-lit",
        alt: "A brass oil lamp with a bird on top, its small flames burning in the dark",
        caption: "A lit nilavilakku",
      },
    },
    {
      as: "ledger",
      id: "studio",
      menu: "The studio",
      on: "paper",
      title: "FS Media, one floor up",
      lead: "A photo studio with weddings in its name, a short walk from the Town Hall metro.",
      offers: [
        { name: "Wedding events", detail: "It is in the name. Bring the date, and the muhurtham." },
        { name: "A photo studio", detail: "On the first floor. Look up before walking past." },
        { name: "0484 4041724", detail: "Ring with the date and the time. Both matter." },
      ],
    },
    {
      as: "row",
      id: "near",
      menu: "Nearby",
      on: "deep",
      title: "Arrive with time to spare",
      stops: [
        {
          picture: {
            name: "metro",
            alt: "A teal metro train standing at a covered platform",
            caption: "A Kochi Metro train bound for Aluva",
          },
          name: "Town Hall metro, once called Lissie",
          away: "About 110 m",
        },
        {
          picture: {
            name: "town-station-board",
            alt: "A yellow station board reading Ernakulam Town in three scripts, lit at night",
            caption: "The board at Ernakulam Town station",
          },
          name: "North station, open since 1890",
          away: "About 240 m",
        },
        {
          picture: {
            name: "town-hall",
            alt: "Rows of empty dark chairs facing a stage in a wood panelled hall",
            caption: "Inside Ernakulam Town Hall",
          },
          name: "Town Hall, hosting since 1961",
          away: "About 330 m",
        },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Up the stairs, before the day",
      lead: "First floor, Lisie Hospital Road, Ernakulam.",
      note: "No opening hours are listed, so ring before setting out: 0484 4041724.",
    },
  ],
  ending: { as: "roof", line: "Come early" },
  address: ["First floor, Lisie Hospital Road", "Ernakulam, Kochi 682011"],
  phone: { label: "0484 4041724", href: "tel:+914844041724" },
  sources: [
    { label: "The studio's map listing", href: "https://www.openstreetmap.org/node/14315211824" },
    { label: "Wikipedia on the muhurta", href: "https://en.wikipedia.org/wiki/Muhurta" },
    {
      label: "Wikipedia on the mangala sutra",
      href: "https://en.wikipedia.org/wiki/Mangala_sutra",
    },
    {
      label: "Wikipedia on Arabian jasmine",
      href: "https://en.wikipedia.org/wiki/Jasminum_sambac",
    },
    { label: "Wikipedia on the sadya", href: "https://en.wikipedia.org/wiki/Sadya" },
    {
      label: "Wikipedia on Town Hall metro station",
      href: "https://en.wikipedia.org/wiki/Town_Hall_metro_station",
    },
    {
      label: "Wikipedia on Ernakulam Town station",
      href: "https://en.wikipedia.org/wiki/Ernakulam_Town_railway_station",
    },
    {
      label: "C-HED on the Town Hall",
      href: "https://c-hed.org/inauguration-of-renovated-ernakulam-town-hall/",
    },
  ],
};

export default story;
