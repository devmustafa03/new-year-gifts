import type { Story } from "@/story/story";

const story: Story = {
  theme: "carmine",
  photos: "natural",
  opening: "panel",
  name: ["Gyan Book", "Centre"],
  town: "Lado Sarai, Delhi",
  title: "Gyan Book Centre on Westend Marg, by Saket, Delhi",
  description:
    "A bookshop and photostat counter on Westend Marg in south Delhi, listed under Lado Sarai. Gyan means knowledge, and a sarai is an inn.",
  intro: "A bookshop with a photostat counter on Westend Marg, near Saket in south Delhi.",
  action: { label: "Call the bookshop", href: "tel:+918588058174" },
  places: [
    "Delhi and the Yamuna",
    "South Delhi near Saket",
    "Around Westend Marg",
    "The bookshop's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "inn",
      menu: "The inn",
      on: "paper",
      title: "An inn for books",
      lead: "One listing files the shop under Lado Sarai. A sarai is an inn for travellers, and books travel.",
      chapters: [
        {
          title: "Knowledge, by name",
          text: [
            "Gyan is the word for knowledge. It comes from a Sanskrit root that means to know, which is a fair thing to paint over a bookshop.",
          ],
          picture: {
            name: "books-candle",
            alt: "Painting of a tall jug, a candle, a pipe and several books on a table with a blue cloth",
            caption: "Pitcher, candle and books, painted by John F. Peto around 1900",
          },
        },
        {
          title: "Guests between owners",
          text: [
            "A book on a shop shelf is only stopping over. It waits, someone takes it home, and the room goes to the next one.",
          ],
          picture: {
            name: "take-your-choice",
            alt: "Painting of old books heaped every way in a wooden crate",
            caption: "Take Your Choice, painted by John F. Peto, 1885",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "Read it or copy it",
      lead: "The listing's full name is Gyan Book Centre And Photostat.",
      offers: [
        { name: "Books", detail: "The first half of the business, and the reason for the name." },
        {
          name: "Photostat",
          detail: "For the page you need and the book you do not. Ask what may be copied.",
        },
        {
          name: "Two numbers",
          detail: "85880 58174 and 85880 56019. Ring and ask for your title.",
        },
      ],
    },
    {
      as: "lit",
      id: "old",
      on: "paper",
      menu: "Old Delhi",
      title: "Older than any syllabus",
      text: "The map puts a wall of Qila Rai Pithora, called the first city of Delhi, 160 metres from the shop. Remains of those walls are scattered across south Delhi. No bookmark needed.",
      picture: {
        name: "bastion",
        alt: "Broken stone wall of rough blocks among dry grass and green scrub, with buildings far behind",
        caption: "Walls of Lal Kot and Rai Pithora's fort",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from Westend Marg",
      lead: "Each one points the true way from the door.",
      stops: [
        ["Wall of Qila Rai Pithora", "The old wall"],
        "Theatre Complex",
        "La Vie En Rose",
        "Butterfly Park",
        ["Saket Metro Station Gate No 2", "Saket metro, gate 2"],
        ["The Garden of Five Senses", "Garden of Five Senses"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Check in at Westend Marg",
      lead: "Westend Marg, Delhi 110030, near Saket metro.",
      note: "No opening hours are given on the map, so ring 85880 58174 before coming.",
    },
  ],
  ending: { as: "roof", line: "Room for one more book" },
  address: ["Westend Marg, near Saket", "Delhi 110030"],
  phone: { label: "85880 58174", href: "tel:+918588058174" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/6290469647" },
    {
      label: "magicpin's listing",
      href: "https://magicpin.in/New-Delhi/Lado-Sarai/Bookstore/Gyan-Book-Centre-And-Photostat/store/c2067",
    },
    {
      label: "Wiktionary on gyan",
      href: "https://en.wiktionary.org/wiki/%E0%A4%9C%E0%A5%8D%E0%A4%9E%E0%A4%BE%E0%A4%A8",
    },
    { label: "Wikipedia on the caravanserai", href: "https://en.wikipedia.org/wiki/Caravanserai" },
    {
      label: "Wikipedia on Qila Rai Pithora",
      href: "https://en.wikipedia.org/wiki/Qila_Rai_Pithora",
    },
  ],
};

export default story;
