import type { Story } from "@/story/story";

const story: Story = {
  theme: "mustard",
  photos: "natural",
  opening: "panel",
  name: ["The Grand", "Holiday"],
  town: "Paswan Chowk, Hajipur",
  title: "The Grand Holiday Family Restaurant, Paswan Chowk, Hajipur",
  description:
    "A family restaurant at Paswan Chowk in Hajipur, the banana town across the Ganges from Patna. A holiday that lasts one meal.",
  intro: "A family restaurant at Paswan Chowk in Hajipur, Bihar.",
  action: { label: "Call the restaurant", href: "tel:+919934810832" },
  places: [
    "Where the Gandak meets the Ganges",
    "Hajipur",
    "Around Paswan Chowk",
    "The restaurant's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "trip",
      menu: "The trip",
      on: "paper",
      title: "Your itinerary",
      lead: "This one is short. A river, some bananas, a sight, and then a long sit down.",
      chapters: [
        {
          title: "Getting there",
          text: [
            "From Patna you come over the Mahatma Gandhi Setu, 5.75 kilometres of bridge across the Ganges, open since 1982.",
            "That is plenty of time to decide what you are hungry for.",
          ],
          picture: {
            name: "gandhi-setu",
            alt: "A long bridge on arched spans stretching away across a wide river under a blue sky",
            caption: "Mahatma Gandhi Setu, seen from the Patna side",
          },
        },
        {
          title: "The local produce",
          text: [
            "Hajipur is known for bananas. The one to ask about is the chiniya, small and with a flavour of its own.",
            "Harvested bunches travel wrapped in banana leaves. Even the bananas here get packed lunch treatment.",
          ],
          picture: {
            name: "kela-mandi",
            alt: "Large bunches of green bananas standing in rows under an awning, with people behind them",
            caption: "A banana market in Hajipur",
          },
        },
        {
          title: "The sight",
          text: [
            "At Konhara Ghat stands the Nepali Chhawani Mandir, a Shiva temple built in the manner of Nepal, with roofs in tiers and carved wood.",
            "Look up, be quiet, then go and eat.",
          ],
          picture: {
            name: "nepali-temple",
            alt: "A temple with a wide tiered roof and a golden finial in front of a large tree",
            caption: "Nepali Chhawani Mandir, Hajipur",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "ground",
      title: "The main event",
      lead: "A family restaurant. Bring the family, which is the difficult part.",
      picture: {
        name: "banana-leaf",
        alt: "Close view of a bright green banana leaf with fine parallel veins",
        caption: "A banana leaf, the town's favourite wrapper",
      },
      offers: [
        {
          name: "A family table",
          detail: "It says Family Restaurant on the label. Cousins count.",
        },
        {
          name: "A day off the stove",
          detail: "The nearest thing to a holiday that needs no train ticket.",
        },
        {
          name: "A meal at Paswan Chowk",
          detail: "Number 21, by the map listing.",
        },
        {
          name: "One telephone number",
          detail: "99348 10832. Ring ahead and ask what is cooking.",
        },
      ],
    },
    {
      as: "lit",
      id: "rivers",
      on: "deep",
      title: "Water on two sides",
      text: "The Gandak bounds Hajipur on the west and the Ganges on the south. Holidays with a river on two sides are usually in brochures.",
      picture: {
        name: "gandak",
        alt: "A wide, rippled river under heavy clouds, with a steel bridge and a rainbow in the distance",
        caption: "The Gandak between Sonepur and Hajipur",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Excursions from your chair",
      lead: "Each arrow points the true way from the door. Finish eating first.",
      stops: [
        "Canara Bank",
        ["Indian Public School, Hajipur", "Indian Public School"],
        [
          "Institute of Hotel Management Catering Technology and Applied Nutrition",
          "Hotel management institute",
        ],
        ["Indian Post", "Post office"],
        "Marai Pond",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "The holiday starts here",
      lead: "21 Paswan Chowk, Hajipur.",
      note: "Opening hours are not listed, so ring 99348 10832 before you set out.",
    },
  ],
  ending: { as: "roof", line: "Enjoy your holiday" },
  address: ["21 Paswan Chowk", "Hajipur, Bihar 844101"],
  phone: { label: "99348 10832", href: "tel:+919934810832" },
  sources: [
    {
      label: "The restaurant's map listing",
      href: "https://www.openstreetmap.org/node/5195841921",
    },
    { label: "Wikipedia on Hajipur", href: "https://en.wikipedia.org/wiki/Hajipur" },
    {
      label: "Wikipedia on the Gandhi Setu",
      href: "https://en.wikipedia.org/wiki/Mahatma_Gandhi_Setu",
    },
    {
      label: "CEE India on Hajipur's banana farmers",
      href: "https://www.ceeindia.org/pdf_files/Banana_Note.pdf",
    },
    {
      label: "ETV Bharat on the Nepali temple",
      href: "https://www.etvbharat.com/english/bharat/nepali-temple-in-vashali-is-mini-khajuraho-of-bihar/na20220412133442677",
    },
    {
      label: "Echoes of Time on Hajipur",
      href: "https://echoesoftime.co.in/2024/08/07/exploring-hajipur/",
    },
  ],
};

export default story;
