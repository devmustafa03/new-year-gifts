import type { Story } from "@/story/story";

const story: Story = {
  theme: "spruce",
  photos: "natural",
  opening: "panel",
  name: ["United", "Mementoes"],
  town: "Gopinath Bazar, Delhi Cantt",
  title: "United Mementoes, trophies at Gopinath Bazar, Delhi Cantt",
  description:
    "Trophies, awards and mementoes at Gopinath Bazar, Delhi Cantonment. Memento is Latin for remember, and this page does as it is told.",
  intro: "A trophy and memento shop at Gopinath Bazar in Delhi Cantonment.",
  action: { label: "Call the shop", href: "tel:+919810557827" },
  places: ["Delhi", "Delhi Cantonment", "Around Gopinath Bazar", "The shop's door"],
  sections: [
    {
      as: "beside",
      id: "words",
      menu: "The word",
      on: "paper",
      title: "The name is an instruction",
      lead: "Memento is Latin for “remember”. Not “you might like to”. Just remember.",
      chapters: [
        {
          title: "Remember",
          text: [
            "The word came into English straight from the Latin, still giving orders. A shelf in the right place obeys it every time somebody walks past.",
          ],
          picture: {
            name: "laurel",
            alt: "Botanical plate of a bay laurel branch with long leaves and small white flowers, flower parts drawn below",
            caption: "Bay laurel, from Köhler's medicinal plants, 1887",
          },
        },
        {
          title: "Trophy means a turn",
          text: [
            "It goes back to the Greek tropaion, from a word for turning. It was set up where a battle had been won, at the spot where things turned.",
          ],
        },
        {
          title: "First prize, a branch",
          text: [
            "Winners at the ancient Olympics got a wreath of wild olive, cut at Olympia with golden scissors. Handsome, but it did not keep.",
          ],
          picture: {
            name: "olive-wreath",
            alt: "A wreath of olive leaves with small green olives lying on a grey surface",
            caption: "An olive wreath",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "shelf",
      menu: "The shelf",
      on: "field",
      title: "Things that keep better",
      lead: "As listed: an awards and trophy house, also filed among the gift shops.",
      offers: [{ name: "Trophies" }, { name: "Awards" }, { name: "Mementoes" }, { name: "Gifts" }],
    },
    {
      as: "years",
      id: "cup",
      menu: "One cup",
      on: "deep",
      title: "A cup that was 270 rupees",
      lead: "One of rugby's famous trophies started out in Calcutta, as the contents of a club's account.",
      chapters: [
        {
          year: "1878",
          title: "Melted down",
          text: [
            "The Calcutta rugby club drew out its funds, 270 rupees, and had the silver coins made into a cup by Indian craftsmen. An elephant sits on the lid.",
          ],
        },
        {
          year: "1879",
          title: "First played for",
          text: [
            "England and Scotland met in Edinburgh on 10 March and drew. All that silver, and nobody to hand it to with a straight face.",
          ],
          picture: {
            name: "match-1892",
            alt: "Engraving of a rugby match, players grappling for the ball before a packed crowd and tall houses",
            caption: "England and Scotland playing for the cup, drawn in 1892",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Where the winning happens",
      lead: "The map marks two stadiums within five hundred metres of the door. Somebody there will need a cup.",
      stops: [
        ["HDFC Bank", "HDFC Bank"],
        ["Blue Dart", "Blue Dart"],
        "Albert Ekka Institute",
        ["Pusarla Venkata Sindhu Indoor Stadium", "P. V. Sindhu Stadium"],
        "Harbaksh Stadium",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come and collect your glory",
      lead: "Shop 68, Gopinath Bazar, by the HDFC Bank.",
      note: "Hours aren't listed here, so ring first on 98105 57827.",
    },
  ],
  ending: { as: "roof", line: "One to remember" },
  address: ["Shop 68, 4/1/68 Gopinath Bazar", "Delhi Cantonment, Delhi 110010"],
  phone: { label: "98105 57827", href: "tel:+919810557827" },
  sources: [
    {
      label: "The shop on Justdial",
      href: "https://www.justdial.com/Delhi/Gift-Shops-in-Delhi-Cantt/nct-10231352",
    },
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11891024852" },
    { label: "Wiktionary on memento", href: "https://en.wiktionary.org/wiki/memento" },
    { label: "Wikipedia on trophies", href: "https://en.wikipedia.org/wiki/Trophy" },
    { label: "Wikipedia on the olive wreath", href: "https://en.wikipedia.org/wiki/Olive_wreath" },
    { label: "Wikipedia on the Calcutta Cup", href: "https://en.wikipedia.org/wiki/Calcutta_Cup" },
  ],
};

export default story;
