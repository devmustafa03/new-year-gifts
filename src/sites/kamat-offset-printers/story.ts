import type { Story } from "@/story/story";

const story: Story = {
  theme: "marquee",
  photos: "natural",
  opening: "banner",
  name: ["Kamat Offset", "Printers"],
  town: "Mapusa, Goa",
  title: "Kamat Offset Printers at Ansabhat, Mapusa",
  description:
    "Offset printers in Mapusa, in a trade found by accident, about fifteen kilometres from where printing in India began, also by accident.",
  intro: "Offset printers on Sri Tukaram Vishni Hirve Road, Mapusa, in North Goa.",
  action: { label: "Call the press", href: "tel:+919860006632" },
  places: ["Bardez, its rivers and the sea", "Mapusa", "Around Ansabhat", "The printer's door"],
  sections: [
    {
      as: "lit",
      id: "accident",
      menu: "The slip",
      on: "deep",
      title: "It began with a missing sheet",
      text: "In the early 1900s a New Jersey printer, Ira Rubel, forgot to feed his press. The image landed on the rubber, and what came off the rubber was crisper than the usual print. Offset took it from there.",
      picture: {
        name: "stone",
        alt: "A slab of printing stone in a museum, bearing two printed designs with Czech lettering",
        caption: "A lithographic stone in a Czech museum",
      },
    },
    {
      as: "years",
      id: "press",
      menu: "The press",
      on: "paper",
      title: "Goa's press was an accident too",
      lead: "It was only passing through. Printing in India starts with a change of travel plans.",
      chapters: [
        {
          year: "1556",
          title: "It stops in Goa",
          text: [
            "A press sent from Portugal towards Abyssinia stayed here instead. João de Bustamante ran it at St Paul's College, Old Goa, with an Indian assistant.",
          ],
          picture: {
            name: "college-gate",
            alt: "A tall whitewashed stone gateway with an arched door under a blue sky",
            caption: "The gate that is left of St Paul's College",
          },
        },
        {
          year: "1561",
          title: "A book that lasted",
          text: [
            "Gaspar de Leão's Compendio Spiritual was printed in Goa. It is the oldest book printed in India that still survives.",
          ],
          picture: {
            name: "type",
            alt: "Rows of metal type locked in a frame, the letters reading backwards",
            caption: "Set metal type, reading backwards as it should",
          },
        },
        {
          year: "1993",
          title: "Ansabhat, on paper",
          text: [
            "The Goa government gazette lists Kamat Offset at Ansabhat among Mapusa's registered dealers, with a registration that runs from that September.",
          ],
        },
        {
          year: "2016",
          title: "Signed at the back",
          text: [
            "A Mapusa bank's annual report carries the line “Printed @ Kamat Offset, Mapusa”.",
          ],
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The work",
      on: "deep",
      title: "Plate, rubber, paper",
      lead: "In offset the plate never touches the page. A rubber sheet carries the ink across.",
      offers: [
        {
          name: "Offset printing",
          detail: "It is in the name, which saves everybody a question.",
        },
        {
          name: "Reports",
          detail: "A bank's annual report has been through here. Long documents hold no terrors.",
        },
        {
          name: "Your proof",
          detail: "Read it twice before saying yes. A thousand copies will not forgive a typo.",
        },
        {
          name: "One phone call",
          detail: "98600 06632. Ask about paper, size and how soon.",
        },
      ],
    },
    {
      as: "lit",
      id: "old-goa",
      on: "paper",
      title: "Fifteen kilometres from the start",
      text: "That is roughly the straight line from the door to the arch at Old Goa, where the college and its press once stood. Forty years on, the city around them was drawn like this.",
      picture: {
        name: "goa-1596",
        alt: "Coloured bird's eye map of a walled city of streets beside a river full of sailing ships",
        caption: "The city of Goa, from Linschoten's book, about 1596",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Pointing from Ansabhat",
      lead: "Each arrow shows the true way from the door.",
      stops: [
        ["St. Josephs Chapel", "St Joseph's Chapel"],
        "Ankur Hospital",
        ["Shree Vitthal Rukhmai Devasthan", "Vitthal Rukhmai Temple"],
        "Bank of Maharashtra",
        "Chacha Nehru Park",
        ["Mapusa KTC Bus Stand", "Bus Stand"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Deliver your file here",
      lead: "Sri Tukaram Vishni Hirve Road, Ansabhat, Mapusa.",
      note: "No hours are listed, so ring 98600 06632 before setting out.",
    },
  ],
  ending: {
    as: "picture",
    line: "Mind that sheet",
    picture: {
      name: "mapusa",
      alt: "A narrow street with a long yellow balconied building, parked cars and scooters",
      caption: "A street in Mapusa, old in front and new behind",
    },
  },
  address: ["Sri Tukaram Vishni Hirve Road", "Mapusa, Goa 403507"],
  phone: { label: "98600 06632", href: "tel:+919860006632" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12508702626" },
    {
      label: "Goa gazette, 15 February 2001",
      href: "https://goaprintingpress.gov.in/downloads/0001/0001-46-SIII-SUG-1.pdf",
    },
    {
      label: "Mapusa Urban Bank annual report 2015-16",
      href: "https://mapusaurbanbank.com/wp-content/uploads/2016/09/Annual-Report-2016.pdf",
    },
    {
      label: "Wikipedia on offset printing",
      href: "https://en.wikipedia.org/wiki/Offset_printing",
    },
    {
      label: "Wikipedia on printing in Goa",
      href: "https://en.wikipedia.org/wiki/Printing_in_Goa",
    },
  ],
};

export default story;
