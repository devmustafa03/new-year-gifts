import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "sill",
  name: ["Bhaarat", "Cabletronics"],
  town: "Nehru Place, New Delhi",
  title: "Bhaarat Cabletronics, electronics at Nehru Place, New Delhi",
  description:
    "An electronics shop in unit 102 on the first floor at Nehru Place, with the long story of the cable in its name.",
  intro: "An electronics shop in unit 102, on the first floor at Nehru Place, New Delhi.",
  action: { label: "Find unit 102", href: "#visit" },
  places: ["Delhi and the Yamuna", "South Delhi", "Around Nehru Place", "The shop's door"],
  sections: [
    {
      as: "beside",
      id: "cable",
      menu: "The cable",
      on: "paper",
      title: "One cable came by sea",
      lead: "The shop has cable in its name. In 1870 one reached Bombay along the bottom of the ocean.",
      chapters: [
        {
          title: "Wound in a tank",
          text: [
            "A ship called the Great Eastern laid the line from Bombay to Aden. She was painted white to keep the heat off the cable tanks.",
          ],
          picture: {
            name: "cable-tank",
            alt: "Old photograph of sailors standing beside a great flat coil of cable in a ship's tank",
            caption: "The tank of another cable ship, the Anglia, printed in 1909",
          },
        },
        {
          title: "Kept dry by a tree",
          text: [
            "Early undersea cables were insulated with gutta percha, the dried latex of Palaquium trees. Seawater did not bother it.",
          ],
          picture: {
            name: "gutta-plant",
            alt: "Printed plate of two large oval leaves with small flower buds",
            caption: "Leaves and flowers of a Palaquium tree, 1904",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "message",
      on: "deep",
      title: "London asks how you are",
      text: "On 23 June 1870 the first message read “Anderson to Stacey: How are you all?” The reply said all was well, within five minutes. A letter would still have been waiting for its ship.",
      picture: {
        name: "nehru-place",
        alt: "A paved plaza between tall office blocks with shop signs, with people walking across it",
        caption: "Nehru Place",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The shop",
      on: "field",
      title: "From the seabed to the first floor",
      lead: "Bhaarat is India, spelled as long as it is said. The rest of the name is about wires and current.",
      offers: [
        {
          name: "Electronics",
          detail: "What the map lists the shop for.",
        },
        {
          name: "Computer accessories",
          detail: "What a trade directory files it under. Ask for the part by name.",
        },
        {
          name: "Unit 102",
          detail: "One floor up. A shorter climb than the one out of the ocean.",
        },
      ],
    },
    {
      as: "sheets",
      id: "place",
      on: "ground",
      title: "A district made for business",
      chapters: [
        {
          title: "Nehru Place",
          text: [
            "The Delhi Development Authority built it up in the 1970s as one of the city's district centres. Reports say it began with 89 buildings.",
            "Finding the right one is half the visit.",
          ],
          picture: {
            name: "nehru-place-2",
            alt: "An office block covered in shop signs above a curved concrete walkway full of people",
            caption: "Offices and counters at Nehru Place",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every line out of unit 102",
      lead: "Each arrow points the true way from the door.",
      on: "deep",
      stops: [
        ["DHL", "DHL post counter"],
        "Nehru Place Flyover",
        ["Nehru Enclave", "Nehru Enclave metro"],
        ["Nehru Place Metro Station Gate Number 2", "Nehru Place metro"],
        ["Nehru Place", "Bus station"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Land here",
      lead: "Unit 102, first floor, Nehru Place, New Delhi 110019.",
      note: "Look up for the first floor, then for number 102. A trade directory adds Siddhartha Building, 96 Nehru Place, and a telephone: 011 2641 8560.",
    },
  ],
  ending: { as: "roof", line: "Message received" },
  address: ["102, First Floor, Nehru Place", "New Delhi 110019"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11917724359" },
    {
      label: "Grotal's directory",
      href: "https://www.grotal.com/Delhi/Asus-Graphic-Card-Dealers-in-Nehru-Place-C44A628@/",
    },
    {
      label: "Wiktionary on Bharat",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AD%E0%A4%BE%E0%A4%B0%E0%A4%A4",
    },
    {
      label: "The Assam Tribune on the 1870 cable",
      href: "https://assamtribune.com/23-june-1870-when-telegraph-cables-linked-england-to-india",
    },
    {
      label: "Wikipedia on the Great Eastern",
      href: "https://en.wikipedia.org/wiki/SS_Great_Eastern",
    },
    { label: "Wikipedia on gutta percha", href: "https://en.wikipedia.org/wiki/Gutta-percha" },
    { label: "Wikipedia on Nehru Place", href: "https://en.wikipedia.org/wiki/Nehru_Place" },
  ],
};

export default story;
