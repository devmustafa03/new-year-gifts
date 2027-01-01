import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "panel",
  name: ["Vijaya Lakshmi", "Enterprises"],
  town: "Kanuru, Vijayawada",
  title: "Vijaya Lakshmi Enterprises, hardware godown in Kanuru",
  description:
    "A hardware godown near Mahanadu Road, Kanuru, and the long sea voyage of the word godown.",
  intro: "A hardware shop and godown near Mahanadu Road in Kanuru, Vijayawada.",
  action: { label: "Find the godown", href: "#visit" },
  places: [
    "Vijayawada beside the Krishna",
    "The east of the city",
    "Kanuru's sheds and lanes",
    "The godown on the map",
  ],
  sections: [
    {
      as: "beside",
      id: "word",
      menu: "The word",
      on: "paper",
      title: "Godown went to sea and came home",
      lead: "The word in brackets on the map has travelled further than anything stored under it.",
      chapters: [
        {
          title: "A store room",
          text: [
            "Telugu has giḍḍaṅgi, a store room or warehouse. Tamil has kiṭaṅku. The dictionary names either as the start of the trail.",
          ],
          picture: {
            name: "deltas",
            alt: "View from space of two rivers crossing green land to a blue sea",
            caption: "The Godavari, above, and the Krishna, below, seen from orbit",
          },
        },
        {
          title: "Out to sea",
          text: [
            "Malay took the word in as gudang. Down this coast, Masulipatnam was Golconda's main seaport, and the Dutch opened a trading house there in 1605.",
          ],
          picture: {
            name: "masulipatnam-view",
            alt: "Engraving of a walled town by the sea with ships offshore and a long bridge in front",
            caption: "Masulipatnam, in an 18th-century view",
          },
        },
        {
          title: "Home again",
          text: [
            "English borrowed gudang as godown, and the word came back to India in new clothes. Which port it left from, the dictionary does not say.",
          ],
          picture: {
            name: "masulipatnam-plan",
            alt: "Hand-coloured plan of a walled town in pink among winding waterways, lettered Masulipatnam",
            caption: "A French plan of Masulipatnam, 1759",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "goods",
      menu: "The godown",
      on: "deep",
      title: "Under a well travelled word",
      lead: "The map gives the trade and the store. The rest is best asked at the door.",
      offers: [
        { name: "Hardware", detail: "Listed on the map as a hardware shop." },
        { name: "A godown", detail: "A place where things wait until somebody needs them." },
        { name: "Near Mahanadu Road", detail: "In Kanuru, among works and workshops." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "What else is stored nearby",
      lead: "Iron, plastic, and several answers to lunch. Arrows point the true way from the door.",
      stops: [
        "Samba Siva Plastic",
        "Nikhil Company",
        ["Jai Sai Tiffen Center", "Jai Sai Tiffin Center"],
        "Bhavani Pulka Point",
        "Savitha Industries",
        "Kasturi Old Iron",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Where to set down",
      lead: "Near Mahanadu Road, Kanuru, Vijayawada 520007.",
      note: "No hours or telephone are listed, so come in daylight and ask.",
    },
  ],
  ending: { as: "roof", line: "Safely stored, and home" },
  address: ["Near Mahanadu Road", "Kanuru, Vijayawada 520007"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12993628865" },
    { label: "Wiktionary on godown", href: "https://en.wiktionary.org/wiki/godown" },
    { label: "Wiktionary on gudang", href: "https://en.wiktionary.org/wiki/gudang" },
    { label: "Wikipedia on Machilipatnam", href: "https://en.wikipedia.org/wiki/Machilipatnam" },
    {
      label: "Wikipedia on Dutch Coromandel",
      href: "https://en.wikipedia.org/wiki/Dutch_Coromandel",
    },
  ],
};

export default story;
