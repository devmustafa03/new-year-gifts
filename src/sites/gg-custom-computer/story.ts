import type { Story } from "@/story/story";

const story: Story = {
  theme: "tangerine",
  photos: "natural",
  opening: "window",
  name: ["GG Custom", "Computer"],
  town: "Gas Godam Road, Haldwani",
  title: "GG Custom Computer, made to order PCs in Haldwani",
  description:
    "GG Custom Computer on Gas Godam Road builds computers to order, in Haldwani, a town that was put together one part at a time.",
  intro: "Computers built to order, on Gas Godam Road in Haldwani.",
  action: { label: "Call the shop", href: "tel:+917417814487" },
  places: [
    "Haldwani below the hills",
    "The town, roof by roof",
    "Around Kusumkhera",
    "The shop's door",
  ],
  sections: [
    {
      as: "years",
      id: "build",
      menu: "The build",
      on: "paper",
      title: "Haldwani was a custom build",
      lead: "Nobody got this town off the shelf. It went together one part at a time, like a good PC.",
      chapters: [
        {
          year: "First",
          title: "Start with a forest",
          text: [
            "The name comes from the Kumaoni Haldu-vani, the forest of haldu, a tree that once filled these foothills.",
          ],
          picture: {
            name: "haldu-tree",
            alt: "A tall haldu tree with pale branches and green leaves against a blue sky",
            caption: "A haldu tree, which can pass 20 metres",
          },
        },
        {
          year: "1834",
          title: "Add a market",
          text: [
            "The town was set up as a mart for hill people who came down to the plains in the cold season.",
          ],
          picture: {
            name: "haldu-fruit",
            alt: "A small round spiky head on a twig under broad green leaves",
            caption: "The round head of a haldu, up close",
          },
        },
        {
          year: "1850",
          title: "Upgrade the walls",
          text: ["The early houses were thatched. Building in brick began after this."],
        },
        {
          year: "1884",
          title: "Plug in the railway",
          text: ["The first train, from Lucknow, pulled into Haldwani on 24 April."],
          picture: {
            name: "station",
            alt: "A long red station building with a sign reading Haldwani",
            caption: "Haldwani railway station",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "line",
      on: "deep",
      title: "The line stops at the hills",
      text: "The rails run on from Haldwani to Kathgodam, and there the climb into Kumaon takes over.",
      picture: {
        name: "train",
        alt: "A red diesel engine on a track among green bushes, with misty hills behind",
        caption: "A locomotive at Kathgodam",
      },
    },
    {
      as: "ledger",
      id: "parts",
      menu: "The shop",
      on: "paper",
      title: "Made to your order",
      lead: "A custom computer starts with a question. What do you want it to do?",
      offers: [
        { name: "Gaming PCs", detail: "Built to order. Your excuses for losing are not included." },
        { name: "Creator desktops", detail: "For work that renders long enough to make chai." },
        { name: "Custom desktops", detail: "Tell the shop the job, and the parts follow." },
        { name: "Laptops", detail: "The kind that leaves the desk with you." },
        { name: "Laptop repair", detail: "Justdial files the shop under this too." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Components of the neighbourhood",
      lead: "Each arrow points the true way from the door.",
      stops: [
        "Magpie Cafe",
        "Manthan Public School",
        ["Ujala Cygnus Cancer Hospital", "Ujala Cygnus Hospital"],
        "Axis Bank",
        "Domino's",
        "Kaladhungi Road",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Deliver the problem here",
      lead: "Gas Godam Road, Kusumkhera, Haldwani.",
      note: "Ring first: 74178 14487. The map listing also gives 74174 78145.",
    },
  ],
  ending: { as: "roof", line: "Assembly complete" },
  address: ["Gas Godam Road, Kusumkhera", "Haldwani, Uttarakhand 263141"],
  phone: { label: "74178 14487", href: "tel:+917417814487" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11861699447" },
    {
      label: "magicpin listing",
      href: "https://magicpin.in/Haldwani/Chhoti-Mukhani/Other/Gg-Custom-Computers/store/bb26b3",
    },
    { label: "The shop's Facebook page", href: "https://www.facebook.com/GGCustomComputers/" },
    {
      label: "Justdial listing",
      href: "https://www.justdial.com/Haldwani/Gg-Custom-Computer-Near-Gasgodam-Road-Kusumkhera-Kusumkhera/9999P5946-5946-220105125158-S1M7_BZDET",
    },
    { label: "Wikipedia on Haldwani", href: "https://en.wikipedia.org/wiki/Haldwani" },
    { label: "Wikipedia on the haldu", href: "https://en.wikipedia.org/wiki/Haldina" },
  ],
};

export default story;
