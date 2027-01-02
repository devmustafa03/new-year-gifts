import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "window",
  name: ["DK", "Tent"],
  town: "Chanakyapuri, New Delhi",
  title: "DK Tent, wedding tents and decor at Malcha Marg, Delhi",
  description:
    "A tent and wedding decor firm at 19 Malcha Marg, Chanakyapuri. The word pavilion began as the Latin for butterfly, and this page follows it.",
  intro: "A tent and wedding decor firm at 19 Malcha Marg, in Chanakyapuri, New Delhi.",
  action: { label: "Call about a tent", href: "tel:+919910029342" },
  places: ["Delhi and the Yamuna", "South of the Ridge", "Around Malcha Marg", "The firm's door"],
  sections: [
    {
      as: "sheets",
      id: "wings",
      menu: "The word",
      on: "paper",
      title: "A tent is a butterfly",
      lead: "Ask an old word. Pavilion, a grand sort of tent, comes from the Latin for butterfly.",
      chapters: [
        {
          title: "First, the insect",
          text: [
            "The Latin was papilio, a butterfly or a moth. It had wings, no guy ropes and no booking diary.",
          ],
          picture: {
            name: "butterfly",
            alt: "Painting of a dark butterfly on a flowering lemon branch that carries one yellow lemon",
            caption: "Butterfly on a lemon branch, by Cornelis Markée, about 1763",
          },
        },
        {
          title: "Then, the likeness",
          text: [
            "Somebody looked at a tent, saw a butterfly's wings and gave it the name. It passed through French into English as pavilion.",
          ],
          picture: {
            name: "lime-wings",
            alt: "A black and white butterfly with orange spots, wings raised, against a green background",
            caption: "A lime butterfly, photographed in Kerala",
          },
        },
        {
          title: "Between occasions",
          text: [
            "A butterfly starts out folded up and waiting. So does a good party, somewhere in a stack of cloth.",
          ],
          picture: {
            name: "caterpillar",
            alt: "Painting of two leaves with a caterpillar, a cocoon and a small moth on them",
            caption: "A caterpillar on wild lemon leaves, Markée, about 1763",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "offer",
      menu: "What goes up",
      on: "field",
      title: "What opens out on the day",
      lead: "From the firm's wedding listing, which dates it to 1990.",
      offers: [
        { name: "Stages" },
        { name: "Mandaps" },
        { name: "Entrances" },
        { name: "Lights" },
        { name: "Flowers" },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "paper",
      title: "Neighbours who stay put",
      lead: "Chanakyapuri grew up in the 1950s as the quarter for embassies. Arrows point the true way.",
      stops: [
        "Carmel Convent School",
        "Delhi School of Music",
        ["Fire Station Chanakyapuri", "Fire station"],
        "American Embassy School",
        ["National Police Memorial Museum", "Police Museum"],
        ["Central Ridge Reserve Forest", "The Ridge forest"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Where the wings are kept",
      lead: "Shop 19, NDMC Market, Yashwant Place, Malcha Marg.",
      note: "Planning a function? Ring first, on 99100 29342.",
    },
  ],
  ending: { as: "roof", line: "Ready to open its wings" },
  address: ["19 Malcha Marg, Chanakyapuri", "New Delhi 110021"],
  phone: { label: "99100 29342", href: "tel:+919910029342" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/5136990524" },
    {
      label: "WeddingWire listing",
      href: "https://www.weddingwire.in/wedding-decorators/d-k-tent-house--e171429",
    },
    { label: "Wiktionary on pavilion", href: "https://en.wiktionary.org/wiki/pavilion" },
    { label: "Wikipedia on Chanakyapuri", href: "https://en.wikipedia.org/wiki/Chanakyapuri" },
  ],
};

export default story;
