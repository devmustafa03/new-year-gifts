import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "window",
  name: ["Bhaina", "Book Store"],
  town: "Badheimunda, Jharsuguda",
  title: "Bhaina Book Store, books and stationery in Jharsuguda",
  description:
    "A book and stationery shop in Badheimunda, Jharsuguda. Bhaina is how Odia speakers address an elder brother.",
  intro: "Books and stationery near Badheimunda Chowk. In Odia, you call an elder brother bhaina.",
  action: { label: "Call the shop", href: "tel:+919937319573" },
  places: [
    "Jharsuguda and its rivers",
    "Jharsuguda and the railway",
    "Badheimunda",
    "The bookshop's door",
  ],
  sections: [
    {
      as: "beside",
      id: "round",
      menu: "The letters",
      on: "deep",
      title: "Why bhaina comes out round",
      lead: "Write bhaina in Odia and it comes out round: ଭାଇନା. A leaf may have something to do with it.",
      chapters: [
        {
          title: "Mind the grain",
          text: [
            "Odia was once scratched into palm leaves with a stylus. A long straight stroke tended to tear the leaf along its grain, so scribes took to curves.",
            "It is the usual explanation, and the leaf is not available for comment.",
          ],
          picture: {
            name: "stylus",
            alt: "A tied bundle of palm leaves on a wooden stand with a metal stylus hanging from it, beside a book",
            caption: "Manuscript and stylus, Odisha State Museum",
          },
        },
        {
          title: "Then the colour",
          text: [
            "A freshly scratched letter is hard to see. Colour went on over the leaf and was wiped off again, leaving the dark in the grooves.",
            "No refills, no leaking cap, and one spelling mistake stayed for good.",
          ],
          picture: {
            name: "gita-covers",
            alt: "Yellow palm leaf manuscript with lines of round script and fine drawings of figures",
            caption: "A Gita Govinda on palm leaf, Odisha, early 1700s",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Paper, now in handy sizes",
      lead: "Nobody has to cure a palm leaf first. The shop is there for that.",
      offers: [
        { name: "Books", detail: "It says so over the name, so to speak." },
        {
          name: "Stationery",
          detail: "What the map lists the shop as. Straight lines are allowed now.",
        },
        {
          name: "A question first",
          detail: "99373 19573. Ask for the title before crossing town.",
        },
      ],
      picture: {
        name: "engineering-school",
        alt: "A long white school building behind a wide paved yard, with signs in Odia and English",
        caption: "Jharsuguda Engineering School, down the road",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from bhaina",
      lead: "Each arrow points the true way from the door, and the distances are from the map.",
      stops: [
        ["Jharsuguda Govt. Engineering School", "Engineering School"],
        "J.E.S Garden",
        ["J.E.S Ladies Hostel", "J.E.S Ladies' Hostel"],
        "Hanuman Temple",
        ["Devgiri Hall of Residence", "Devgiri Hall"],
        ["Govt I.T.I Playground", "ITI Playground"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Go and see your elder brother",
      lead: "K.M. Road, near Badheimunda Chowk, Jharsuguda.",
      note: "No opening hours are listed, so ring first on 99373 19573.",
    },
  ],
  ending: { as: "roof", line: "Ask for bhaina" },
  address: ["K.M. Road, near Badheimunda Chowk", "Jharsuguda, Odisha 768201"],
  phone: { label: "99373 19573", href: "tel:+919937319573" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12260680850" },
    {
      label: "Justdial on Jharsuguda's bookshops",
      href: "https://www.justdial.com/Jharsuguda/Book-Shops/nct-10052997",
    },
    { label: "Odiapedia on words for family", href: "https://odiapedia.com/language/relations" },
    {
      label: "Odiapedia on the Odia alphabet",
      href: "https://odiapedia.com/language/odia-alphabet",
    },
    {
      label: "Wikipedia on palm leaf manuscripts",
      href: "https://en.wikipedia.org/wiki/Palm-leaf_manuscript",
    },
  ],
};

export default story;
