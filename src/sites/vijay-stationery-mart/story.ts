import type { Story } from "@/story/story";

const story: Story = {
  theme: "carmine",
  photos: "natural",
  opening: "panel",
  name: ["Vijay", "Stationery Mart"],
  town: "Malcha Marg, New Delhi",
  title: "Vijay Stationery Mart, Malcha Marg, New Delhi",
  description:
    "A stationery shop in the NDMC Market on Malcha Marg. Vijay means victory, and a spare pen is where it starts.",
  intro: "A stationery shop at 18 NDMC Market, Malcha Marg, New Delhi.",
  action: { label: "Call the shop", href: "tel:+919312241116" },
  places: [
    "Delhi and the Yamuna",
    "The Ridge and New Delhi",
    "Around Malcha Marg",
    "Shop 18's roof",
  ],
  sections: [
    {
      as: "sheets",
      id: "victory",
      menu: "Victory",
      on: "deep",
      title: "Vijay means victory",
      lead: "It is also a man's name, so this may simply be somebody's. The page is taking no chances.",
      chapters: [
        {
          title: "Victory has wings",
          text: [
            "The Greeks called victory Nike and carved her with wings. This one is in the Louvre. She has lost her head and is still winning.",
          ],
          picture: {
            name: "victory",
            alt: "Headless marble statue of a winged woman in flowing robes on a stone base",
            caption: "The Winged Victory of Samothrace, in Paris",
          },
        },
        {
          title: "Bring a spare pen",
          text: [
            "Most victories are smaller. A form filled in, an answer finished before the bell, a pen that still works when the first one stops.",
          ],
          picture: {
            name: "pen",
            alt: "A silver fountain pen lying on a spiral notepad on a wooden table",
            caption: "Ready when you are",
          },
        },
        {
          title: "Pens once flew",
          text: [
            "In 1919 an American pen maker needed a winged lady to get its point across. On Malcha Marg you can simply walk in.",
          ],
          picture: {
            name: "waterman",
            alt: "Old advertisement for Waterman's fountain pen showing a winged woman holding a giant pen",
            caption: "A Waterman advertisement of 1919",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Victories, over the counter",
      lead: "School and office stationery, and by the map listing, printing, copying and scanning too.",
      offers: [
        {
          name: "School stationery",
          detail: "For homework that was due tomorrow and has just been remembered.",
        },
        { name: "Office stationery", detail: "For desks, and for whoever keeps taking your pen." },
        { name: "Printing", detail: "When the file is ready and the home printer is not." },
        { name: "Copying", detail: "One original, as many of you as the form demands." },
        { name: "Scanning", detail: "Paper goes in, and comes out as something you can send." },
      ],
    },
    {
      as: "lit",
      id: "malcha",
      on: "deep",
      title: "Malcha was a village first",
      text: "In the 1920s the village of Malcha was moved to make way for New Delhi. The road still carries the name. Not far off stands Malcha Mahal, a hunting lodge built by Firuz Shah Tughlaq.",
      picture: {
        name: "secretariat",
        alt: "A wide road rising between two large red and cream domed buildings, with a car and an autorickshaw",
        caption: "The Central Secretariat, New Delhi",
      },
    },
    {
      as: "signpost",
      id: "around",
      menu: "Nearby",
      on: "paper",
      title: "Arrows from shop 18",
      lead: "Each points the true way from the door. Several lead to places where pencils run out.",
      stops: [
        "Carmel Convent School",
        "Delhi School of Music",
        ["Fire Station Chanakyapuri", "The fire station"],
        "American Embassy School",
        "The British School",
        ["National Police Memorial Museum", "Police Museum"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Your route to victory",
      lead: "18 NDMC Market, Malcha Marg, Chanakyapuri.",
      note: "No hours are listed on the map, so ring first: 93122 41116, 99999 29434 or 011 2611 3514.",
    },
  ],
  ending: { as: "roof", line: "Go on, win something" },
  address: ["18 NDMC Market, Malcha Marg", "Chanakyapuri, New Delhi 110021"],
  phone: { label: "93122 41116", href: "tel:+919312241116" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/5136990523" },
    {
      label: "Yellow Pages Magic on the shop",
      href: "https://yellowpagesmagic.com/service-details/vijay-stationery-mart",
    },
    {
      label: "Wiktionary on vijay",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B5%E0%A4%BF%E0%A4%9C%E0%A4%AF",
    },
    { label: "Wikipedia on Malcha Mahal", href: "https://en.wikipedia.org/wiki/Malcha_Mahal" },
  ],
};

export default story;
