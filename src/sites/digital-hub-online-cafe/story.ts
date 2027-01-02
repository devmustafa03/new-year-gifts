import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "window",
  name: ["Digital Hub", "Online Cafe"],
  town: "Begri, Domjur",
  title: "Digital Hub Online Cafe, an internet cafe in Begri, Domjur",
  description:
    "An internet cafe at Begri in Domjur, Howrah, open every day by its map listing. A hub is the middle of a wheel, and this page starts there.",
  intro: "An internet cafe at Begri Muslim Para in Domjur, Howrah.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Find the hub", href: "#visit" },
  places: ["Howrah and the Hooghly", "Around Domjur", "Begri", "The cafe's door"],
  sections: [
    {
      as: "sheets",
      id: "hubs",
      menu: "Three hubs",
      title: "The middle of a wheel",
      lead: "The word belonged to wheels before it came to computers. Where it first came from, nobody knows.",
      chapters: [
        {
          title: "First, the wooden kind",
          text: [
            "Every spoke starts at the middle and goes its own way to the rim. This part is also called the nave.",
          ],
          picture: {
            name: "coach-hub",
            alt: "Black spoked wheel of a coach seen close, every spoke meeting at a round hub",
            caption: "A state coach wheel in a Dutch museum",
          },
        },
        {
          title: "Then the bicycle",
          text: [
            "Smaller, shinier and drilled with holes, one for each spoke. It does its work while everybody looks at the tyre.",
          ],
          picture: {
            name: "cycle-hub",
            alt: "A bare silver bicycle hub with two drilled flanges, lying on white cloth",
            caption: "A front hub from a bicycle, without its spokes",
          },
        },
        {
          title: "Then the one with sockets",
          text: [
            "In computing, a hub joins several machines. What arrives at one socket goes out to all the others. It is very bad at keeping secrets.",
          ],
          picture: {
            name: "network-hub",
            alt: "A flat dark blue box with a row of eight network sockets",
            caption: "An eight socket network hub",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Around this hub",
      lead: "An internet cafe lends you a computer and a connection, usually for as long as you pay for.",
      offers: [
        { name: "A computer", detail: "For anyone whose phone screen has run out of patience." },
        {
          name: "The internet",
          detail: "The long spoke. It reaches a good deal further than Howrah.",
        },
        { name: "A chair and a table", detail: "Phones are sold with neither." },
        { name: "Late errands", detail: "Listed until ten at night, Mondays and Sundays alike." },
      ],
    },
    {
      as: "signpost",
      id: "spokes",
      menu: "The spokes",
      on: "deep",
      title: "Spokes from Begri",
      lead: "Domjur is where the Amta road meets the road to Jagadishpur. These arrows start nearer, at the door.",
      stops: [
        "Amropali Garden",
        ["Domjur", "Domjur station"],
        ["Santragachi Junction", "Santragachi"],
        "Dankuni",
        "Howrah",
        "Amta",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "The middle of it all",
      lead: "Begri Muslim Para, Domjur 711411.",
      note: "No telephone number is listed, so this one takes a visit. Hours are as the map has them.",
    },
  ],
  ending: { as: "roof", line: "All spokes lead back" },
  address: ["Begri Muslim Para", "Domjur, Howrah 711411"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14354961701" },
    { label: "Wiktionary on hub", href: "https://en.wiktionary.org/wiki/hub" },
    { label: "Wikipedia on the network hub", href: "https://en.wikipedia.org/wiki/Ethernet_hub" },
    {
      label: "Wikipedia on internet cafes",
      href: "https://en.wikipedia.org/wiki/Internet_caf%C3%A9",
    },
    { label: "Wikipedia on Domjur", href: "https://en.wikipedia.org/wiki/Domjur" },
  ],
};

export default story;
