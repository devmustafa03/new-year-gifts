import type { Story } from "@/story/story";

const story: Story = {
  theme: "mustard",
  photos: "natural",
  opening: "panel",
  name: ["Gupta Oil", "Mill Depo"],
  town: "Gumti, Kanpur",
  title: "Gupta Oil Mill Depo on Bamba Road, Gumti, Kanpur",
  description:
    "An oil mill depot on Bamba Road in Gumti, Kanpur, and what the small words on its address have meant: oil, gumti, bamba.",
  intro: "An oil mill depot at 119/47 Bamba Road, in the Gumti part of Kanpur.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the depot", href: "tel:+917355998626" },
  places: [
    "Kanpur and the Ganga",
    "The city and its railway lines",
    "Around Bamba Road",
    "The depot's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "words",
      on: "paper",
      menu: "The words",
      title: "Small words, long histories",
      lead: "A shop name and an address. Nobody reads them twice. Try it once.",
      chapters: [
        {
          title: "Tel began with a seed",
          text: [
            "The Hindi word for oil, tel, comes down from the Sanskrit taila. Taila comes from tila, which is sesame.",
            "So every oil with tel in its name is, by word at least, a little bit sesame. Mustard has been very polite about it.",
          ],
          picture: {
            name: "sesame",
            alt: "A sesame plant with a pink flower and green leaves",
            caption: "A sesame plant in flower",
          },
        },
        {
          title: "Gumti is a small room",
          text: [
            "In Hindi a gumti is a kiosk, a cabin or a roadside shop. Here it has grown into the name of a whole neighbourhood.",
            "Not bad for a word that means something you can barely turn around in.",
          ],
          picture: {
            name: "anwarganj",
            alt: "The yellow arched front of Kanpur Anwarganj railway station",
            caption: "Anwarganj station, Kanpur",
          },
        },
        {
          title: "Bamba carries things",
          text: [
            "A bamba can be a water pump. It can also be a channel or a narrow stream. The word came into Hindi from the Portuguese bomba, a pump.",
            "Which of these gave the road its name, this page could not find out.",
          ],
          picture: {
            name: "canal-postcard",
            alt: "Coloured postcard of a straight blue canal with stone steps and trees on both banks",
            caption: "The Ganges Canal in Kanpur, on a postcard of 1908",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "canal",
      on: "deep",
      title: "Kanpur's biggest channel",
      text: "The Ganges Canal formally opened in April 1854, and one of its branches was dug for Kanpur. It had locks, so boats could step down with the water. Oil, as a rule, is poured more gently.",
      picture: {
        name: "canal-lock",
        alt: "Old sepia photograph of canal locks with gates, boats and trees along the banks",
        caption: "“The canal at Cawnpore”, photographed around 1862",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The depot",
      on: "ground",
      title: "Depo means put it here",
      lead: "Depot is French, and a close cousin of deposit. Things are set down there until somebody wants them.",
      picture: {
        name: "sarson",
        alt: "A field of mustard covered in yellow flowers",
        caption: "Mustard in flower. Sarson, one of the oil seeds",
      },
      offers: [
        { name: "Oil", detail: "It is right there in the name, between Gupta and Depo." },
        {
          name: "Which oil",
          detail: "Mustard, sesame or another? The counter knows. This page does not guess.",
        },
        {
          name: "Six days a week",
          detail: "Eight in the morning to eight at night, Monday to Saturday, as listed.",
        },
        {
          name: "A phone",
          detail: "73559 98626. Ask what has come in before you carry a can across town.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Which way from Bamba Road",
      lead: "Each arrow points the true way from the door, nearest first.",
      stops: [
        "Gumti Gurudwara",
        ["Rama Krishna Mission Hospital", "Ramakrishna Mission Hospital"],
        "Darshan Purwa Park",
        "Bank of Baroda",
        "New Vasanth Cinema",
        "St Xaviers High School",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Set yourself down here",
      lead: "119/47 Bamba Road, Gumti, Kanpur.",
      note: "Shut on Sunday, by its listing. Ring 73559 98626 before a long trip.",
    },
  ],
  ending: { as: "roof", line: "Worth reading twice" },
  address: ["119/47 Bamba Road", "Gumti, Kanpur 208012"],
  phone: { label: "73559 98626", href: "tel:+917355998626" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/9789707103" },
    {
      label: "Wiktionary on taila",
      href: "https://en.wiktionary.org/wiki/%E0%A4%A4%E0%A5%88%E0%A4%B2",
    },
    {
      label: "Wiktionary on gumti",
      href: "https://en.wiktionary.org/wiki/%E0%A4%97%E0%A5%81%E0%A4%AE%E0%A4%9F%E0%A5%80",
    },
    {
      label: "Wiktionary on bamba",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AC%E0%A4%82%E0%A4%AC%E0%A4%BE",
    },
    { label: "Wiktionary on depot", href: "https://en.wiktionary.org/wiki/depot" },
    { label: "Wikipedia on the Ganges Canal", href: "https://en.wikipedia.org/wiki/Ganges_Canal" },
  ],
};

export default story;
