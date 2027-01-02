import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  photos: "natural",
  opening: "banner",
  name: ["Kashmir Arts", "Gallery"],
  town: "Park Street, Kolkata",
  title: "Kashmir Arts Gallery, clothes shop off Park Street, Kolkata",
  description:
    "A clothes shop with Kashmir in its name, beside the Kolkata street named for a man who traced words to their families.",
  intro: "A clothes shop by Park Street and Sir William Jones Sarani in Kolkata.",
  action: { label: "Call the shop", href: "tel:+919748886333" },
  places: [
    "Kolkata and the Hooghly",
    "The middle of the city",
    "Around Park Street",
    "The shop’s roof",
  ],
  sections: [
    {
      as: "beside",
      id: "word",
      menu: "The word",
      on: "paper",
      title: "A street that listened to words",
      lead: "Sir William Jones Sarani is the old Middleton Row. It is named for a man who compared languages.",
      chapters: [
        {
          title: "The word finder",
          text: [
            "William Jones founded the Asiatic Society in Calcutta in 1784. In 1786 he told it that Sanskrit, Greek and Latin had “sprung from some common source”.",
          ],
          picture: {
            name: "jones",
            alt: "Engraved portrait of a man in a dark coat holding a book, his arm resting at his side",
            caption: "Sir William Jones, engraved by James Posselwhite",
          },
        },
        {
          title: "A word that travelled",
          text: [
            "Shawl reached English from Persian šāl, by way of Hindi and Urdu. Jones had learned Persian young.",
            "Wiktionary counts it a relative of sari, through Sanskrit. He would have enjoyed that.",
          ],
          picture: {
            name: "shawl",
            alt: "Close detail of a red woven shawl covered in curling patterns",
            caption: "Detail of a Kashmir shawl, about 1840",
          },
        },
      ],
    },
    {
      as: "sheets",
      id: "loom",
      menu: "The loom",
      title: "Before the word, the work",
      lead: "A Kashmir shawl is known by its weave and its fine wool.",
      chapters: [
        {
          title: "At the loom",
          text: ["Thread by thread, by hand. No language covers how long that takes."],
          picture: {
            name: "loom",
            alt: "Black and white photograph of people working at a wooden loom",
            caption: "Shawl weavers in Kashmir, about 1903",
          },
        },
        {
          title: "In the workshop",
          text: [
            "The craft travelled too. This painter found it at work, most likely in Amritsar.",
          ],
          picture: {
            name: "weavers-shop",
            alt: "Painting of men seated working in an arched hall, with patterned shawls hung up",
            caption: "A shawl weaver’s shop by Bishan Singh, about 1874",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "shop",
      menu: "The shop",
      on: "deep",
      title: "Kashmir, a step off Park Street",
      lead: "What can be said before walking in.",
      offers: [
        { name: "Clothes", detail: "The trade it is mapped under." },
        { name: "Kashmir", detail: "The first word of the name, and a long way from here." },
        { name: "Good company", detail: "Peter Cat is mapped a few steps off. Shop first, then." },
        { name: "Two telephones", detail: "97488 86333 and 94190 69583. Ask what is in." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the shop",
      lead: "Each one points the true way, no translation needed.",
      stops: [
        "Peter Cat",
        ["Alliance Française du Bengale", "Alliance Française"],
        ["Goethe Institut", "Goethe-Institut"],
        ["Park Street Post Office", "Post Office"],
        "Harrow Hall",
        ["Saint Thomas' Catholic Church", "St Thomas’ Church"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come and have a word",
      lead: "By the corner of Park Street and Sir William Jones Sarani, Kolkata 700016.",
      note: "Ring before setting out. The numbers are 97488 86333 and 94190 69583.",
    },
  ],
  ending: {
    as: "picture",
    line: "Shawl be seeing you",
    picture: {
      name: "taxis",
      alt: "Yellow taxis on a city street beside tall old buildings with arcades",
      caption: "Park Street, Kolkata",
    },
  },
  address: ["Park Street, by Sir William Jones Sarani", "Kolkata, West Bengal 700016"],
  phone: { label: "97488 86333", href: "tel:+919748886333" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/7056059357" },
    { label: "The street on the map", href: "https://www.openstreetmap.org/way/27553216" },
    {
      label: "Wikipedia on William Jones",
      href: "https://en.wikipedia.org/wiki/William_Jones_(philologist)",
    },
    { label: "Wiktionary on shawl", href: "https://en.wiktionary.org/wiki/shawl" },
    {
      label: "Wikipedia on the Kashmir shawl",
      href: "https://en.wikipedia.org/wiki/Kashmir_shawl",
    },
  ],
};

export default story;
