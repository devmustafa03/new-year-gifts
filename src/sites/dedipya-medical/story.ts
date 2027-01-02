import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "panel",
  name: ["Dedipya", "Medical"],
  town: "Kanuru, Vijayawada",
  title: "Dedipya Medical at Gandhi Bomma Centre, Kanuru",
  description:
    "Dedipya Medical at Gandhi Bomma Centre in Kanuru, Vijayawada: a name that means ablaze, at an address that means a figure.",
  intro: "A medical shop at Gandhi Bomma Centre, in Kanuru on the edge of Vijayawada.",
  action: { label: "Call the shop", href: "tel:+918886963588" },
  places: [
    "Vijayawada and the Krishna",
    "The east side of the city",
    "Kanuru",
    "Around the shop's door",
  ],
  sections: [
    {
      as: "lit",
      id: "name",
      menu: "The name",
      on: "deep",
      title: "A name that is already switched on",
      text: "In Sanskrit, dedīpyamāna means shining hard, glowing, blazing. Dedipya looks like the same word. It may well be somebody's name, and it is a bright one.",
      picture: {
        name: "lamp",
        alt: "A brass oil lamp with several lit wicks and white flowers on top",
        caption: "A ceremonial brass lamp, photographed in India",
      },
    },
    {
      as: "beside",
      id: "bomma",
      menu: "Bomma",
      title: "Bomma, a word of many shapes",
      lead: "In Telugu it is a picture, a puppet, a doll, a figure or a statue. Your landmark depends on which.",
      chapters: [
        {
          title: "Here it is a statue",
          text: [
            "The address says Gandhi Bomma Centre. The map marks a statue of Mahatma Gandhi thirty five metres from the door, which settles which bomma.",
          ],
          picture: {
            name: "toy-bird",
            alt: "Printed picture of a painted wooden bird with a fanned tail, on a stand",
            caption: "A Kondapalli bird, from a Telugu encyclopaedia of 1962",
          },
        },
        {
          title: "Up the road it is a toy",
          text: [
            "Kondapalli, near Vijayawada, carves its bommalu from a soft local wood called tella poniki. The craft is said to be four hundred years old.",
          ],
          picture: {
            name: "toy-pair",
            alt: "Two painted wooden figures, a man and a woman, seated beside toy deer and palms",
            caption: "Kondapalli toys at a house in Vijayawada",
          },
        },
        {
          title: "They have a colony",
          text: [
            "The makers have their own quarter, Bommala Colony, or toy colony. Their work carries a registered geographical indication, so a Kondapalli toy is from Kondapalli.",
          ],
          picture: {
            name: "camel-cockerel",
            alt: "Printed plate of two painted wooden figures, a camel above and a cockerel below",
            caption: "Kondapalli toys, from a Telugu encyclopaedia of 1962",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "What to know before you come",
      lead: "A medical shop by its name. The rest is best asked across the counter, or down the telephone.",
      offers: [
        {
          name: "A medical shop",
          detail: "The map files it under alternative medicine. Ask what that covers here.",
        },
        {
          name: "A telephone",
          detail: "88869 63588. A question costs less than a wasted trip.",
        },
        {
          name: "A landmark",
          detail: "The address names Ram Prasad General Stores at Gandhi Bomma Centre.",
        },
        {
          name: "A bright name",
          detail: "Easy to say to an auto driver. Then add the bomma.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from the counter",
      lead: "Every arrow points the true way. Kanuru is one of the city's big places for study.",
      stops: [
        ["Mahatma Gandi Statue", "Gandhi statue"],
        "Sri Ganga Temple",
        ["Nagarjuna College Of Nursing", "Nursing college"],
        [
          "Akshara Mother And Child Hospital, Dr.venkata Rama ParvatheneniShiridi Nagar,old Age Home Road",
          "Akshara Hospital",
        ],
        "Common Water Pond",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Look for the statue first",
      lead: "Gandhi Bomma Centre, Kanuru. The shop is a few steps on.",
      note: "The map gives no opening hours, so ring 88869 63588 before setting out.",
    },
  ],
  ending: {
    as: "picture",
    line: "Keep shining",
    picture: {
      name: "river-sunset",
      alt: "The sun low over a wide, still river, with its light on the water",
      caption: "The Krishna at Vijayawada",
    },
  },
  address: ["Gandhi Bomma Centre", "Kanuru, Andhra Pradesh 520007"],
  phone: { label: "88869 63588", href: "tel:+918886963588" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12991068036" },
    { label: "Monier-Williams dictionary", href: "https://sanskrit.inria.fr/MW/121.html" },
    {
      label: "Wiktionary on bomma",
      href: "https://en.wiktionary.org/wiki/%E0%B0%AC%E0%B1%8A%E0%B0%AE%E0%B1%8D%E0%B0%AE",
    },
    {
      label: "Wikipedia on Kondapalli toys",
      href: "https://en.wikipedia.org/wiki/Kondapalli_Toys",
    },
    { label: "Wikipedia on Kanuru", href: "https://en.wikipedia.org/wiki/Kanuru" },
  ],
};

export default story;
