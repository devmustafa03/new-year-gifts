import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  photos: "natural",
  opening: "window",
  name: ["Bellissima"],
  town: "Jaisalmer Fort",
  title: "Bellissima, handicrafts inside Jaisalmer Fort",
  description:
    "A handicraft shop inside Jaisalmer Fort with an Italian name: very beautiful, and feminine. Patchwork, paintings and decorated turbans.",
  intro: "A handicraft shop inside Jaisalmer Fort, with patchwork hangings and paintings.",
  action: { label: "Call the shop", href: "tel:+919414391302" },
  places: ["Jaisalmer in the Thar", "The town", "Around the fort", "The shop's block"],
  sections: [
    {
      as: "beside",
      id: "word",
      menu: "The name",
      on: "paper",
      title: "Very beautiful, and it's a she",
      lead: "The name is Italian. It is worth taking apart, slowly, the way one looks at a wall hanging.",
      chapters: [
        {
          title: "Bello",
          text: ["It means beautiful. A fine start for any shop, and a modest one."],
          picture: {
            name: "carving",
            alt: "A round stone medallion carved with a tiny arched window, set in a pale wall",
            caption: "Carving at the palace in Jaisalmer",
          },
        },
        {
          title: "Issima",
          text: ["Add this and beautiful becomes very beautiful. Modesty ends here."],
          picture: {
            name: "balcony",
            alt: "An eight sided carved stone balcony jutting from a wall under a blue sky",
            caption: "A balcony at the palace in Jaisalmer",
          },
        },
        {
          title: "The last letter",
          text: [
            "The a makes it feminine. It suits the house: a guide to the town says what you spend here supports women in nearby villages.",
          ],
          picture: {
            name: "lane",
            alt: "A narrow paved lane between sandstone walls with wooden doors",
            caption: "A lane in Khejer Para, inside the fort",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "Inside",
      on: "ground",
      title: "Pieced together, priced once",
      lead: "A guide to the town reports fixed prices, as a rule. The haggling can wait outside.",
      offers: [
        {
          name: "Patchwork wall hangings",
          detail: "Many small pieces agreeing to be one large one.",
        },
        { name: "Paintings", detail: "For the wall that the patchwork did not get." },
        { name: "Turbans, decorated", detail: "A hat that has made an effort." },
        { name: "Scarves and garments", detail: "Soft things, from a town built of stone." },
      ],
    },
    {
      as: "sheets",
      id: "rivals",
      menu: "The rivals",
      title: "Tough neighbours",
      lead: "Calling anything very beautiful takes nerve in here. Look at the neighbours.",
      chapters: [
        {
          title: "Ninety-nine bastions",
          text: [
            "The fort dates from 1156 and has 99 bastions. At sunset the sandstone turns the colour of honey.",
          ],
          picture: {
            name: "bastions",
            alt: "Round golden bastions of a fort on a stony slope under a blue sky",
            caption: "Bastions of Jaisalmer Fort",
          },
        },
        {
          title: "The palace",
          text: ["The rulers' old living quarters are now a museum. The balconies did not retire."],
          picture: {
            name: "palace",
            alt: "A tall sandstone palace front with tiers of carved balconies and small domes",
            caption: "The palace inside Jaisalmer Fort",
          },
        },
        {
          title: "Seven Jain temples",
          text: [
            "Inside the walls stand seven Jain temples of yellow sandstone, built from the 12th to the 16th century.",
          ],
          picture: {
            name: "temples",
            alt: "Clustered carved stone temple spires with small flags against a blue sky",
            caption: "Jain temples inside the fort",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from the shop",
      lead: "This fort is lived in: about a quarter of the town's people are inside the walls.",
      stops: [
        "Laxmi Narayan Temple",
        "Fort Palace Museum",
        "Main Chowk",
        "Hawa Pol",
        "Ganesh Pol",
        "Akhai Pol",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Up into the fort",
      lead: "Bellissima, inside Jaisalmer Fort, on the Vyasa Para side.",
      note: "Lanes here look alike and so do some shop names. Ring 94143 91302 and ask the way.",
    },
  ],
  ending: { as: "roof", line: "Say it: bellissima" },
  address: ["Inside Jaisalmer Fort", "Jaisalmer, Rajasthan 345001"],
  phone: { label: "94143 91302", href: "tel:+919414391302" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4841764021" },
    {
      label: "So City on Bellissima",
      href: "https://so.city/jaisalmer/article/a-hidden-gem-lying-in-the-labyrinth-of-the-jaisalmer-fort-shop-for-handicrafts-at-bellissima",
    },
    { label: "Wiktionary on bellissimo", href: "https://en.wiktionary.org/wiki/bellissimo" },
    { label: "Wikipedia on Jaisalmer Fort", href: "https://en.wikipedia.org/wiki/Jaisalmer_Fort" },
  ],
};

export default story;
