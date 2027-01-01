import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "panel",
  name: ["Kuldip Singh", "And Brothers"],
  town: "Hauz Qazi, Old Delhi",
  title: "Kuldip Singh And Brothers, pipes and water meters at Hauz Qazi",
  description:
    "Pipes, valves and water meters at Hauz Qazi, Old Delhi, and how water got about this part of the city before them.",
  intro: "A trader of pipes, valves and water meters at Hauz Qazi in Old Delhi.",
  action: { label: "Find the shop", href: "#visit" },
  places: ["Delhi and the Yamuna", "The old city", "Around Hauz Qazi", "The shop's door"],
  sections: [
    {
      as: "sheets",
      id: "before",
      on: "paper",
      menu: "Before pipes",
      title: "Water used to walk here",
      lead: "The shop sells the things water travels through. It had other ways of getting about.",
      chapters: [
        {
          title: "Down the middle of the road",
          text: [
            "A canal once ran down Chandni Chowk, with trees beside it. It widened into an eight sided pool and filled wells. After 1857 the British covered it.",
          ],
          picture: {
            name: "chowk-1860s",
            alt: "Old photograph of a wide street with shop fronts, awnings and a large tree in the middle",
            caption: "Chandni Chowk in the 1860s, photographed by Samuel Bourne",
          },
        },
        {
          title: "Then on someone's back",
          text: [
            "The bhishti carried water in a mashak, a goatskin bag. One holding up to forty litres is a fair weight, and it had no tap.",
          ],
          picture: {
            name: "water-carrier",
            alt: "Old photograph of a water carrier with a full skin bag slung on their back, a river behind",
            caption: "A water carrier in Calcutta, around 1903",
          },
        },
        {
          title: "Now it is counted",
          text: [
            "These days water comes by pipe and passes through a meter on the way. Nobody has to carry it, and somebody gets a bill.",
          ],
          picture: {
            name: "meters",
            alt: "A row of water meters and small valve wheels joined to dark pipes in a pit",
            caption: "Water meters in Ajdovščina, Slovenia",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "stock",
      menu: "The stock",
      on: "deep",
      title: "Everything but the water",
      lead: "What the firm's trade listings name.",
      offers: [
        { name: "Pipes", detail: "PVC, D.I. and Jindal pipes, with the fittings to join them." },
        { name: "Valves", detail: "Hot and cold, for homes and for industry." },
        { name: "Cocks", detail: "The part that decides whether anything happens." },
        { name: "Water meters", detail: "Kranti meters among them. They keep the score." },
        { name: "Pipe tools", detail: "For the moment a joint will not budge." },
      ],
      picture: {
        name: "valves",
        alt: "Three blue hand wheels on valves joined to shiny steel pipes",
        caption: "Three valves, three opinions",
      },
    },
    {
      as: "lit",
      id: "word",
      on: "paper",
      title: "One word, pipe and tap",
      text: "In Hindi a nal is a water tap, and also a pipe. One short word, and a good part of this shop fits inside it.",
      picture: {
        name: "brass-tap",
        alt: "An old brass fitting with two cross shaped tap handles marked Kalt and Warm",
        caption: "An old German tap, marked cold and warm",
      },
    },
    {
      as: "signpost",
      id: "around",
      on: "deep",
      title: "Which way it flows from here",
      lead: "Every arrow points the true way from the door. One leads to a pyau, where water is handed out.",
      stops: [
        ["Chawri Bazaar Metro Gate Number 2", "Metro gate 2"],
        ["kuremal mohanlal kulfiwale", "Kuremal Mohanlal kulfi"],
        "Ajmeri Gate",
        "Kamla Nehru Park",
        "Jama Masjid",
        "Katara Asharfi Pyau",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Follow the pipes to 4922",
      lead: "4922 Hauz Qazi. The map puts it in Gali Thatheran.",
      note: "A hauz is a water tank, and a thathera works brass. The lane and quarter suit the trade. Listed as shut on Sundays.",
    },
  ],
  ending: { as: "roof", line: "On tap since 1963" },
  address: ["4922 Hauz Qazi, Gali Thatheran", "Delhi 110006"],
  sources: [
    {
      label: "The firm on TradeIndia",
      href: "https://www.tradeindia.com/kuldip-singh-bros-1713243/",
    },
    {
      label: "The firm on ExportersIndia",
      href: "https://www.exportersindia.com/kuldipsinghbros-3758873/",
    },
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12592701747" },
    {
      label: "Sahapedia on Chandni Chowk",
      href: "https://www.sahapedia.org/chandni-chowk-jahanaras-glorious-moonlight-square-turned-dust",
    },
    { label: "Wikipedia on Shahjahanabad", href: "https://en.wikipedia.org/wiki/Shahjahanabad" },
    { label: "Wikipedia on the bhishti", href: "https://en.wikipedia.org/wiki/Bhishti" },
    {
      label: "The National on a water carrier",
      href: "https://www.thenationalnews.com/news/asia/2024/07/12/delhis-last-remaining-mashakwala-selling-water-from-a-shrine-for-five-decades/",
    },
    { label: "Wiktionary on nal", href: "https://en.wiktionary.org/wiki/%E0%A4%A8%E0%A4%B2" },
    { label: "Wikipedia on the thatheras", href: "https://en.wikipedia.org/wiki/Thathera" },
  ],
};

export default story;
