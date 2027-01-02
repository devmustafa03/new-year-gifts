import type { Story } from "@/story/story";

const story: Story = {
  theme: "carmine",
  photos: "natural",
  opening: "banner",
  name: ["Raj Stationery", "& Xerox"],
  town: "Mulund West, Mumbai",
  title: "Raj Stationery & Xerox, by Mulund station",
  description:
    "Stationery and photocopies by the station in Mulund West. Raj means rule, and this suburb was laid out in straight lines.",
  intro: "Stationery and photocopies near the station in Mulund West, Mumbai.",
  action: { label: "Call the shop", href: "tel:+919324337332" },
  places: ["Between the hills and the creek", "Mulund", "West of the tracks", "The shop's door"],
  sections: [
    {
      as: "sheets",
      id: "lines",
      menu: "The lines",
      on: "deep",
      title: "A suburb drawn with a ruler",
      lead: "Raj means rule. It may well be somebody's name, but in this suburb it suits either way.",
      chapters: [
        {
          title: "1922, a clean sheet",
          text: [
            "Jhaverbhai, a landholder, had the architects Crown & Carter design the suburb. Mulund is often called the first planned one in Mumbai.",
          ],
          picture: {
            name: "instruments",
            alt: "Pencils, pens, set squares and an eraser laid out on sheets of paper",
            caption: "Drawing tools",
          },
        },
        {
          title: "Right angles",
          text: [
            "They used a grid, with streets crossing square, from the station to the Panch Rasta junction. The streets at the top of this page still give it away.",
          ],
          picture: {
            name: "mulund-from-above",
            alt: "A hazy view over the buildings of a suburb from a wooded hill",
            caption: "Mulund seen from the hills",
          },
        },
        {
          title: "The end of the line",
          text: [
            "The grid runs from the railway station. The shop is across from it, handy for anyone with a train to catch.",
          ],
          picture: {
            name: "station-sign",
            alt: "Yellow station board reading Mulund in Marathi, Hindi and English",
            caption: "The board at Mulund station",
          },
        },
      ],
    },
    {
      as: "spread",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Supplies for your own lines",
      lead: "By its name, the shop promises two things: stationery and Xerox.",
      offers: [
        { name: "Xerox", detail: "Bring the original. Leave with it, and company." },
        { name: "Stationery", detail: "For the forms, the homework and the list of things to do." },
        { name: "A phone call first", detail: "93243 37332. Ask before you cross the tracks." },
      ],
      picture: {
        name: "ruler-desk",
        alt: "A ruler, a spiral notebook and a white mug beside a laptop on a white desk",
        caption: "A ruler, ready for work",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Measured from the door",
      lead: "No ruler needed. The arrows point the true way, and the walks are short.",
      stops: [
        ["Mulund Railway Station (W)", "Station bus stand"],
        ["Wall Of Kindness", "Wall of Kindness"],
        "Mulund West Market",
        ["Dhanamabhuvan Post Office", "Post office"],
        ["Mulund College of Commerce - MCC", "College of Commerce"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "On the west side",
      lead: "Number 31B by its map listing, a minute or so from the station bus stand.",
      note: "Ring 93243 37332 for the hours and the exact door before setting out.",
    },
  ],
  ending: { as: "roof", line: "Straight from the station" },
  address: ["31B, near Mulund railway station", "Mulund West, Mumbai 400080"],
  phone: { label: "93243 37332", href: "tel:+919324337332" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14245056598" },
    {
      label: "The shop's magicpin listing",
      href: "https://magicpin.in/Mumbai/Mulund-West/Bookstore/Raj-Stationery-and-Xerox/store/4b58a1/",
    },
    { label: "Wikipedia on Mulund", href: "https://en.wikipedia.org/wiki/Mulund" },
    {
      label: "Wikipedia on Mulund station",
      href: "https://en.wikipedia.org/wiki/Mulund_railway_station",
    },
    {
      label: "Wiktionary on raj",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B0%E0%A4%BE%E0%A4%9C",
    },
  ],
};

export default story;
