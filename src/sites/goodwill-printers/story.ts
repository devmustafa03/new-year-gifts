import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  opening: "window",
  name: ["Goodwill", "Printers"],
  town: "Pettaiyanchathiram, Puducherry",
  title: "Goodwill Printers on Vazhudavoor Road, Puducherry",
  description:
    "A print and photocopy shop on Vazhudavoor Road, in a town where orders were once announced by drum and a printing press was carried off to Madras.",
  intro: "A print and photocopy shop on Vazhudavoor Road, Puducherry.",
  action: { label: "Call the printers", href: "tel:+916374851534" },
  places: [
    "Puducherry on the coast",
    "The streets of the town",
    "Around Vazhudavoor Road",
    "The printers' door",
  ],
  sections: [
    {
      as: "years",
      id: "news",
      menu: "The story",
      on: "deep",
      title: "News used to arrive by drum",
      lead: "Before this town had its Government Press, getting a notice out took a good pair of lungs.",
      chapters: [
        {
          year: "1700s",
          title: "Hear it or miss it",
          text: [
            "Officials sent orders round street by street with a drum. Handwritten bills in several languages went up on the fort doors.",
            "A diarist of the time describes a European on horseback reading out an order in French, with the Tamil explanation after.",
          ],
        },
        {
          year: "1761",
          title: "A press leaves town",
          text: [
            "East India Company troops took a printing press from Pondicherry to Madras. It became the first press in that city: a loss for one town and a first for the other.",
          ],
          picture: {
            name: "shore",
            alt: "Old black and white photograph of a shore with boats, low buildings and two square towers",
            caption: "Pondicherry from the water, in an old photograph",
          },
        },
        {
          year: "1816",
          title: "The Government Press",
          text: [
            "Pondicherry set up its Government Press, mainly for official papers, laws and public notices. The drum could rest its arm.",
          ],
        },
        {
          year: "1828",
          title: "Tamil gets a section",
          text: [
            "The press added a Tamil printing section. Two centuries on, a town of printed paper needs no horse at all.",
          ],
        },
      ],
    },
    {
      as: "beside",
      id: "diary",
      menu: "The diary",
      on: "paper",
      title: "A diary that waited for print",
      lead: "Ananda Ranga Pillai, interpreter to Governor Dupleix, wrote down the town from 1736 to 1761.",
      chapters: [
        {
          title: "First, by hand",
          text: [
            "He filled a private diary for twenty-five years. It is where the man on horseback comes from.",
          ],
          picture: {
            name: "diarist",
            alt: "Printed portrait of a man with a moustache in a white turban and white coat",
            caption: "Ananda Ranga Pillai, from a printed portrait",
          },
        },
        {
          title: "Then, in type",
          text: [
            "The Government Press in Madras began printing it in English in 1904. Anyone with a long job waiting may take comfort.",
          ],
          picture: {
            name: "diary-title",
            alt: "Title page reading The Private Diary of Ananda Ranga Pillai, volume one",
            caption: "The title page of the first printed volume",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "Bring it in on paper",
      lead: "Listed as printers and photocopiers, opposite Rani Hospital. No drum required.",
      offers: [
        {
          name: "Printing",
          detail: "It is in the name, so nobody has to ask twice.",
        },
        {
          name: "Photocopies",
          detail: "Listed as Xerox. One original goes in, and it has company.",
        },
        {
          name: "Binding",
          detail:
            "A directory files the shop under binding too. Ring to ask before bringing a stack.",
        },
        {
          name: "Goodwill",
          detail: "Accountants count it, though it sits on no shelf. This shop put it in its name.",
        },
      ],
      picture: {
        name: "presses",
        alt: "A row of old wooden hand presses in a museum room",
        caption: "Old presses at the Plantin-Moretus museum in Antwerp",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "The word on the street",
      lead: "Each arrow points the true way from the shop, should a notice need delivering.",
      stops: [
        "Rani Pharmacy",
        "Navasakthi Amman Kovil",
        "Muruga Theatre",
        "Ashwini Maternity Hospital",
        "Rajiv Gandhi Statue",
        ["Immaculate College of Education for Women", "Immaculate College"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Deliver your own notice",
      lead: "48 Vazhudavoor Road, opposite Rani Hospital.",
      note: "Ring 63748 51534 before setting out, to ask about hours and the size of the job.",
    },
  ],
  ending: { as: "roof", line: "No drum needed" },
  address: ["48 Vazhudavoor Road, opposite Rani Hospital", "Pettaiyanchathiram, Puducherry"],
  phone: { label: "63748 51534", href: "tel:+916374851534" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12306630214" },
    {
      label: "Pondicherry Media's listing",
      href: "https://www.pondicherrymedia.com/goodwill-printers-xerox/",
    },
    {
      label: "Puducherry government on its press",
      href: "https://py.gov.in/stationary-printing",
    },
    {
      label: "Wikipedia on Fabricius and the press",
      href: "https://en.wikipedia.org/wiki/Johann_Phillip_Fabricius",
    },
    {
      label: "Wikipedia on Ananda Ranga Pillai",
      href: "https://en.wikipedia.org/wiki/Ananda_Ranga_Pillai",
    },
    { label: "Wiktionary on goodwill", href: "https://en.wiktionary.org/wiki/goodwill" },
  ],
};

export default story;
