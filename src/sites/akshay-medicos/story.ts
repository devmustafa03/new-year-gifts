import type { Story } from "@/story/story";

const story: Story = {
  theme: "carmine",
  photos: "natural",
  opening: "sill",
  name: ["Akshay", "Medicos"],
  town: "Mehrauli, Delhi",
  title: "Akshay Medicos, a chemist on Zafar Mahal Road, Mehrauli",
  description:
    "A chemist on Zafar Mahal Road in Mehrauli. Akshay means undecaying, and a short walk away stands an iron pillar that has hardly rusted in about 1,600 years.",
  intro: "A chemist on Zafar Mahal Road in Mehrauli, Delhi.",
  action: { label: "Call the chemist", href: "tel:+919310282346" },
  places: ["South Delhi", "Mehrauli and its woods", "The roofs of Mehrauli", "The chemist's door"],
  sections: [
    {
      as: "beside",
      id: "pillar",
      menu: "The pillar",
      on: "paper",
      title: "Akshay: that which does not decay",
      lead: "It is a man's name too. The word comes from Sanskrit, and Mehrauli happens to own a fine example.",
      chapters: [
        {
          title: "The neighbour made of iron",
          text: [
            "About 730 metres from the counter stands the iron pillar of Delhi, made for the Gupta king Chandragupta II. It is about 1,600 years old and famous for how little it has rusted.",
          ],
          picture: {
            name: "iron-pillar",
            alt: "The tall dark iron pillar standing in a paved court with old stone colonnades behind",
            caption: "The iron pillar, in the Qutb complex",
          },
        },
        {
          title: "How it manages",
          text: [
            "The iron is rich in phosphorus, and a thin, even film has formed over it that keeps the Delhi weather out. Six tonnes and more of good habits.",
          ],
          picture: {
            name: "qutub",
            alt: "The Qutb Minar seen between two tall broken walls of red and buff stone",
            caption: "The Qutb Minar, which keeps the pillar company",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "ground",
      title: "Not everything lasts like iron",
      lead: "Medicine is the other sort of thing. It comes with a date, and a chemist is a good person to ask.",
      offers: [
        {
          name: "Medicines",
          detail: "What a chemist is for. The pillar has never needed any.",
        },
        {
          name: "Your prescription",
          detail: "Bring the paper. Ring first if you want to know whether it is on the shelf.",
        },
        {
          name: "Two telephone numbers",
          detail: "93102 82346 and 82351 84405. Ring before you walk over.",
        },
      ],
    },
    {
      as: "sheets",
      id: "palace",
      menu: "The palace",
      on: "field",
      title: "Across the way, the other story",
      lead: "Zafar Mahal, about 118 metres off, shares its name with the road. It has not kept as well.",
      chapters: [
        {
          title: "A summer palace",
          text: [
            "It was a palace of the late Mughal years. Today much of it is ruin, and brick shows where the plaster used to be.",
          ],
          picture: {
            name: "palace-pillar",
            alt: "A slender weathered stone pillar holding broken arches in a ruined brick courtyard",
            caption: "A worn pillar inside Zafar Mahal",
          },
        },
        {
          title: "Room for an elephant",
          text: [
            "Its great gate was built so that a dressed elephant, seat and all, could walk through. Deliveries to the chemist are usually smaller.",
          ],
          picture: {
            name: "palace-arches",
            alt: "A row of scalloped arches on red stone columns under a broken parapet",
            caption: "Arches above the drum house of Zafar Mahal",
          },
        },
        {
          title: "The view still works",
          text: ["From the upper rooms the arches frame the rooftops of Mehrauli."],
          picture: {
            name: "palace-window",
            alt: "Three scalloped arches seen from a dark room, opening onto bright city rooftops",
            caption: "Mehrauli through the arches of Zafar Mahal",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "way",
      on: "paper",
      title: "Old company, all around",
      lead: "Every arrow points the true way from the door.",
      stops: [
        "Zafar Mahal",
        ["Dargah Hazrat Khwaja Qutbuddin Bakhtiyar Kaki", "Dargah of Bakhtiyar Kaki"],
        "Gandhak Ki Baoli",
        "Mehrauli Bus Terminal",
        "Iron Pillar",
        "Qutb Minar",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "On Zafar Mahal Road",
      lead: "The road and the palace share a name. The chemist is the part with the medicines.",
      note: "No opening hours could be found, so ring first: 93102 82346.",
    },
  ],
  ending: { as: "roof", line: "May your year not rust" },
  address: ["Zafar Mahal Road", "Mehrauli, Delhi 110030"],
  phone: { label: "93102 82346", href: "tel:+919310282346" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/9104868777" },
    {
      label: "Wiktionary on akshay",
      href: "https://en.wiktionary.org/wiki/%E0%A4%85%E0%A4%95%E0%A5%8D%E0%A4%B7%E0%A4%AF",
    },
    {
      label: "Wikipedia on the iron pillar",
      href: "https://en.wikipedia.org/wiki/Iron_pillar_of_Delhi",
    },
    {
      label: "Wikipedia on Zafar Mahal",
      href: "https://en.wikipedia.org/wiki/Zafar_Mahal_(Mehrauli)",
    },
    { label: "Wikipedia on Mehrauli", href: "https://en.wikipedia.org/wiki/Mehrauli" },
  ],
};

export default story;
