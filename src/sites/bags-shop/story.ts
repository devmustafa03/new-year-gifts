import type { Story } from "@/story/story";

const story: Story = {
  theme: "mustard",
  photos: "natural",
  opening: "window",
  name: ["Bags", "Shop"],
  town: "Narasaraopet",
  title: "Bags shop at Clock Tower Centre, Narasaraopet",
  description:
    "Bags shop at Clock Tower Centre in Narasaraopet. Two plain words, and a long family of things to carry things in.",
  intro: "Bags and stationery at Clock Tower Centre in Narasaraopet.",
  light: {
    open: "Open until {until}, {left} from now, by its map listing.",
    closed: "Shut just now. Opens {when} at {opens}, by its map listing.",
  },
  action: { label: "Call the shop", href: "tel:+919121924248" },
  places: [
    "The Narasaraopet countryside",
    "Narasaraopet",
    "Around the clock tower",
    "The shop's door",
  ],
  sections: [
    {
      as: "beside",
      id: "family",
      menu: "The family",
      on: "paper",
      title: "Four letters, a large family",
      lead: "No slogan, no surname, no “emporium”. Just Bags. The word has had plenty to live up to.",
      chapters: [
        {
          title: "It began with a string",
          text: [
            "Gather the neck, pull the cord, and cloth becomes a bag. In Telugu the word is sanchi, which covers a purse, a bag and a sack.",
          ],
          picture: {
            name: "pouch",
            alt: "A beaded drawstring pouch with red flowers, a gathered cloth neck and a blue bead fringe",
            caption: "A drawstring pouch, American, 1830 to 1860",
          },
        },
        {
          title: "Then it took the train",
          text: [
            "In the 1800s travellers packed bags made of actual carpet. They were cheap, they needed no porter, and on a cold train one could serve as a rug.",
          ],
          picture: {
            name: "carpet-bag",
            alt: "A travelling bag of dark carpet with a large red flower, a leather handle and a small key",
            caption: "A carpet bag, American, about 1860",
          },
        },
        {
          title: "Some were very small",
          text: [
            "The reticule, in fashion from about 1795 to 1820, was a little drawstring handbag. People also called it the ridicule, and the indispensable.",
          ],
          picture: {
            name: "reticule",
            alt: "A small bag of coloured glass beads showing two figures under trees, with roses below",
            caption: "A beaded bag, European, about 1810",
          },
        },
        {
          title: "And one went to school",
          text: [
            "The satchel has a strap and carries books. Shakespeare already had a schoolboy whining along with one, his face shining.",
          ],
          picture: {
            name: "satchel",
            alt: "A red leather satchel with two buckled straps and a long shoulder strap",
            caption: "A satchel made in the United Kingdom",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "What the name and map promise",
      lead: "The name gives you one thing. The map, which files it under stationery, gives you another.",
      offers: [
        { name: "Bags", detail: "It says so. Seldom has a shop made itself so clear." },
        { name: "Stationery", detail: "Something to put in the bag, on the same errand." },
        {
          name: "All seven days",
          detail: "Nine in the morning to six in the evening, by the map.",
        },
        { name: "A telephone", detail: "91219 24248. Ask for your size and colour first." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Where the bags are going",
      lead: "Two bus stops sit about half a kilometre off. A bag likes to travel.",
      stops: [
        "Chilakaluripeta Bus Stop",
        "Vinkonda Bus Stop",
        ["State Bank Of India (SBI)", "State Bank of India"],
        ["Area Hospital, Narasarao Peta", "Area Hospital"],
        ["Narasaraopet public school", "Public school"],
        ["Sri Krishna Chitralaya", "Sri Krishna cinema"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Meet you under the clock",
      lead: "Clock Tower Centre, Narasaraopet. An address with a built in hint about being on time.",
      note: "Hours come from a map listing that may be old. Ring 91219 24248 before a long trip.",
    },
  ],
  ending: { as: "roof", line: "It's in the bag" },
  address: ["Clock Tower Centre", "Narasaraopet, Andhra Pradesh 522601"],
  phone: { label: "91219 24248", href: "tel:+919121924248" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/5444460525" },
    {
      label: "Wiktionary on sanchi",
      href: "https://en.wiktionary.org/wiki/%E0%B0%B8%E0%B0%82%E0%B0%9A%E0%B0%BF",
    },
    { label: "Wikipedia on carpet bags", href: "https://en.wikipedia.org/wiki/Carpet_bag" },
    {
      label: "Wikipedia on the reticule",
      href: "https://en.wikipedia.org/wiki/Reticule_(handbag)",
    },
    { label: "Wikipedia on the satchel", href: "https://en.wikipedia.org/wiki/Satchel" },
  ],
};

export default story;
