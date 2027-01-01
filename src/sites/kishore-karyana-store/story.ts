import type { Story } from "@/story/story";

const story: Story = {
  theme: "mustard",
  photos: "natural",
  opening: "window",
  name: ["Kishore", "Karyana Store"],
  town: "Bahadarke, Ludhiana",
  title: "Kishore Karyana Store, grocer on Bahadarke Link Road, Ludhiana",
  description:
    "A grocer on Bahadarke Link Road in Ludhiana, listed as open from six to ten. The word karyana goes back to a root meaning to buy.",
  intro: "A grocer on Bahadarke Link Road, Ludhiana.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call the store", href: "tel:+917837084540" },
  places: ["Ludhiana and around", "Bahadarke", "On the link road", "The store's door"],
  sections: [
    {
      as: "beside",
      id: "word",
      menu: "The word",
      on: "paper",
      title: "A word that means buying",
      lead: "Karyana, or kirana, comes from old words for goods for sale, and behind them a Sanskrit root, to buy.",
      chapters: [
        {
          title: "Goods for sale",
          text: [
            "Prakrit had kiriana, goods for sale. Today the word means groceries and spices. It has stayed in the same line of work.",
          ],
          picture: {
            name: "wheat",
            alt: "Old coloured plate of two ears of wheat with loose grains between them",
            caption: "Wheat, from a French seed house's plates",
          },
        },
        {
          title: "Something sweet",
          text: [
            "Sugarcane has to travel a long way from the field to a teacup. Buying saves the walk.",
          ],
          picture: {
            name: "sugarcane",
            alt: "Old botanical plate of a sugarcane plant with jointed stems and a plume",
            caption: "Sugarcane, in Blanco's book of Philippine plants",
          },
        },
        {
          title: "Something yellow",
          text: [
            "Turmeric grows underground and keeps its colour to itself until someone cuts it.",
          ],
          picture: {
            name: "turmeric",
            alt: "Old coloured botanical plate of a turmeric plant with broad leaves and roots",
            caption: "Turmeric, from Köhler's book of medicinal plants",
          },
        },
        {
          title: "Something sharp",
          text: [
            "Black pepper is a climber. It is small, dry and perfectly able to make itself noticed.",
          ],
          picture: {
            name: "pepper",
            alt: "Old botanical plate of a black pepper vine with leaves and berries",
            caption: "Black pepper, in Blanco's book of Philippine plants",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "Early and late",
      lead: "The listing says six in the morning to ten at night. That is a long day to be out of anything.",
      offers: [
        { name: "Groceries", detail: "The whole meaning of the name on the board." },
        { name: "From six", detail: "For the tea that cannot wait." },
        { name: "Until ten", detail: "For the salt remembered halfway through dinner." },
        { name: "Every day", detail: "Sunday included, by the map listing." },
        { name: "A telephone", detail: "78370 84540. Ask before you walk." },
      ],
    },
    {
      as: "lit",
      id: "fields",
      on: "paper",
      title: "Yellow, out of doors",
      text: "Elsewhere in Ludhiana district, mustard comes up yellow among the wheat. No shelf has ever managed quite that much of it.",
      picture: {
        name: "mustard",
        alt: "Yellow mustard flowers along a path through green wheat",
        caption: "Mustard in a wheat field at Aloona Tola, Ludhiana district",
      },
    },
    {
      as: "signpost",
      id: "around",
      menu: "Which way",
      on: "deep",
      title: "Which way from the counter",
      lead: "Each arrow points the true way from the door.",
      stops: [
        "Chahal General Hospital",
        ["Bahadarke", "Bahadarke village"],
        ["Kadian", "Kadian village"],
        ["Ladhowal", "Ladhowal station"],
        "Ludhiana Junction",
        "Punjab Agricultural University",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Where the buying happens",
      lead: "447 Bahadarke Link Road, Ludhiana.",
      note: "Listed as open from 6 in the morning to 10 at night. Ring on 78370 84540.",
    },
  ],
  ending: { as: "roof", line: "Happy buying" },
  address: ["447 Bahadarke Link Road", "Ludhiana, Punjab 141008"],
  phone: { label: "78370 84540", href: "tel:+917837084540" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13706305301" },
    {
      label: "Wiktionary on kirana",
      href: "https://en.wiktionary.org/wiki/%E0%A4%95%E0%A4%BF%E0%A4%B0%E0%A4%BE%E0%A4%A8%E0%A4%BE",
    },
    { label: "Wikipedia on Bahadarke", href: "https://en.wikipedia.org/wiki/Bahadarke" },
  ],
};

export default story;
