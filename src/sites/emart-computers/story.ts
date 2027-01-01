import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "window",
  name: ["Emart", "Computers"],
  town: "Rajpura",
  title: "Emart Computers, computer shop in Rajpura",
  description:
    "A computer shop on Gurudwara Singh Sabha Road in Rajpura. The mart in its name is a very old word, and the e came much later.",
  intro: "A computer shop on Gurudwara Singh Sabha Road in Rajpura, Punjab.",
  action: { label: "Call the shop", href: "tel:+918430843000" },
  places: ["Rajpura among its fields", "Rajpura town", "The curving streets", "Around the shop"],
  sections: [
    {
      as: "lit",
      id: "mart",
      menu: "The name",
      on: "paper",
      title: "First came the mart",
      text: "Mart is an old word for a market. It reached English from Dutch, and behind that from Latin. Nobody plugged anything in. The e for electronic turned up centuries later.",
      picture: {
        name: "horse-market",
        alt: "Painting of a crowded town square full of horses and people, with two tall towers behind",
        caption: "The horse market at Delft, painted by Pieter Wouwerman in 1665",
      },
    },
    {
      as: "years",
      id: "computer",
      menu: "The computer",
      on: "deep",
      title: "Computers once ate lunch",
      lead: "For a long while a computer was a person, paid or trusted to work out sums.",
      chapters: [
        {
          year: "1613",
          title: "Someone who computes",
          text: ["The word is on record in English by about this year, meaning a human being."],
        },
        {
          year: "1642",
          title: "A son builds a helper",
          text: [
            "Blaise Pascal designed a calculating machine to ease the tax sums his father had to do. About twenty were made, and nine are known to survive.",
          ],
          picture: {
            name: "pascaline",
            alt: "Engraved plate showing a row of numbered dials above a row of toothed drums",
            caption: "Pascal's machine, in a drawing printed in 1779",
          },
        },
        {
          year: "1897",
          title: "The word changes sides",
          text: [
            "Around now computer starts to mean a machine. The people who did the job were not asked.",
          ],
        },
      ],
    },
    {
      as: "beside",
      id: "town",
      on: "paper",
      title: "Rajpura has seen arrivals",
      chapters: [
        {
          title: "An inn for the road",
          text: [
            "In the 1540s Sher Shah Suri had an inn built here, where troops on the move could stop.",
          ],
        },
        {
          title: "A township for newcomers",
          text: [
            "After independence a new township was planned for people arriving from Bahawalpur. Computers came along later and found the streets ready.",
          ],
          picture: {
            name: "said-kheri",
            alt: "Aerial view of green fields with a wide spread of white and brick buildings under a hazy blue sky",
            caption: "Said Kheri village and the buildings of Rajpura beyond",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The shop",
      on: "deep",
      title: "What the e is for",
      lead: "From the shop's own trade listing, which starts where Pascal left off.",
      offers: [
        { name: "Desktop computers", detail: "Listed with Dell among the names." },
        { name: "Desktop repair", detail: "For the day the machine stops computing." },
        {
          name: "Monitors and printers",
          detail: "One to see the sum, one to prove it to somebody else.",
        },
        { name: "Parts and accessories", detail: "Including speakers. Ask before you travel." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "No calculation needed",
      lead: "Each arrow points the true way from the shop's door.",
      stops: [
        "Shyam Singh Hospital",
        "Kaushal Hospital",
        "Dhamauli",
        "Nilpur",
        "Civil Hospital",
        "Banwari",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "The mart itself",
      lead: "F-7/15 Gurudwara Singh Sabha Road, Rajpura.",
      note: "The map listing says open at all hours. Ring 84308 43000 first to be sure.",
    },
  ],
  ending: { as: "roof", line: "Mart first, then e" },
  address: ["F-7/15 Gurudwara Singh Sabha Road", "Rajpura, Punjab 140401"],
  phone: { label: "84308 43000", href: "tel:+918430843000" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4226193594" },
    { label: "The shop on IndiaMART", href: "https://m.indiamart.com/emart-computer/" },
    { label: "Wiktionary on mart", href: "https://en.wiktionary.org/wiki/mart" },
    { label: "Wiktionary on computer", href: "https://en.wiktionary.org/wiki/computer" },
    { label: "Wikipedia on the Pascaline", href: "https://en.wikipedia.org/wiki/Pascaline" },
    { label: "Wikipedia on Rajpura", href: "https://en.wikipedia.org/wiki/Rajpura" },
  ],
};

export default story;
