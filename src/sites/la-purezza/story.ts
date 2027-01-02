import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "sill",
  name: ["La Purezza"],
  town: "Jaisalmer Fort",
  title: "La Purezza, Italian and Indian food inside Jaisalmer Fort",
  description:
    "An Italian and Indian restaurant with rooms inside Jaisalmer Fort. Its name means purity, a word that in the desert starts with water.",
  intro: "Italian and Indian food, and rooms to stay, inside Jaisalmer Fort.",
  action: { label: "Call La Purezza", href: "tel:+917014250036" },
  places: ["Jaisalmer in the Thar", "The town", "Around the fort", "The restaurant's spot"],
  sections: [
    {
      as: "years",
      id: "water",
      menu: "The water",
      on: "deep",
      title: "Purity starts with water",
      lead: "Purezza is Italian for purity. In a desert town, the word makes one think of what is in the glass.",
      chapters: [
        {
          year: "1156",
          title: "A lake is made",
          text: [
            "Rawal Jaisal, who founded the town, had the lake now called Gadisar built. It was then the only source of water here, and lies about a kilometre and a half from the fort.",
          ],
          picture: {
            name: "lake-pavilion",
            alt: "A domed stone pavilion with a colonnade on a rocky islet in a lake",
            caption: "A pavilion in Gadisar Lake",
          },
        },
        {
          year: "1367",
          title: "Rebuilt, and renamed",
          text: ["Rawal Gadsi rebuilt it around this year, and it took his name. Sar means lake."],
          picture: {
            name: "lake-arches",
            alt: "Carved stone pillars and arches beside a lake with two small domed pavilions",
            caption: "Arches on the bank of Gadisar Lake",
          },
        },
        {
          year: "Now",
          title: "Still not much rain",
          text: [
            "Jaisalmer averages 256.5 millimetres of rain a year, nearly all from June to September. A full glass is still worth noticing.",
          ],
          picture: {
            name: "fort-from-lake",
            alt: "A lake with trees and stone buildings on its far bank and a fort behind them",
            caption: "Jaisalmer Fort seen from Gadisar",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "paper",
      title: "An Italian word, kept busy",
      lead: "Cooking from Italy and from India, up inside a sandstone fort.",
      offers: [
        {
          name: "Pasta",
          detail: "One review calls it “perhaps the finest I've ever tasted in India”.",
        },
        { name: "The Indian menu", detail: "For anyone who came to India and meant it." },
        {
          name: "Espresso and cappuccino",
          detail: "The booking page promises the real thing.",
        },
        {
          name: "The roof terrace",
          detail: "Listed with views over the city and the desert sunset.",
        },
        { name: "Five rooms", detail: "For anyone who would rather not leave after dinner." },
        { name: "RO water", detail: "A guest's review mentions it. Purezza, filtered." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Step out and choose",
      lead: "Every arrow points the true way from the door, and none of them is far.",
      stops: [
        "Parshvanath temple",
        "Adinath temple",
        "Main Chowk",
        "Fort Palace Museum",
        "Suraj Pol",
        "Akhai Pol",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come up into the fort",
      lead: "La Purezza, Vyasa Para, inside Jaisalmer Fort.",
      note: "Hours differ between listings, so ring first on 70142 50036. An older number is 87695 84126.",
    },
  ],
  ending: {
    as: "picture",
    line: "Purely a pleasure",
    picture: {
      name: "lake-evening",
      alt: "Still water with small trees standing in it under a wide pale sky",
      caption: "Gadisar Lake",
    },
  },
  address: ["Vyasa Para, inside Jaisalmer Fort", "Jaisalmer, Rajasthan 345001"],
  phone: { label: "70142 50036", href: "tel:+917014250036" },
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/5820600954" },
    {
      label: "Wanderlog on La Purezza",
      href: "https://wanderlog.com/place/details/3046983/ristorante-italiano-la-purezza",
    },
    {
      label: "Hostelworld on La Purezza",
      href: "https://www.hostelworld.com/hotels/p/336285/la-purezza-stay-and-restaurant/",
    },
    {
      label: "Bedandbreakfast.eu on the rooms",
      href: "https://www.bedandbreakfast.eu/en/a/42xNPO0Mjae3/la-purezza-stay-and-restaurant",
    },
    { label: "Wiktionary on purezza", href: "https://en.wiktionary.org/wiki/purezza" },
    { label: "Wikipedia on Gadisar Lake", href: "https://en.wikipedia.org/wiki/Gadisar_Lake" },
    { label: "Wikipedia on Jaisalmer", href: "https://en.wikipedia.org/wiki/Jaisalmer" },
  ],
};

export default story;
