import type { Story } from "@/story/story";

const story: Story = {
  theme: "mustard",
  photos: "natural",
  opening: "panel",
  name: ["Classic Travels", "& Tours"],
  town: "Bhikaji Cama Place, New Delhi",
  title: "Classic Travels & Tours, travel agent at Bhikaji Cama Place",
  description:
    "A travel agent at Bhikaji Cama Place, New Delhi, at an address named after a woman who spent some thirty years abroad.",
  intro: "A travel agent at Bhikaji Cama Place in New Delhi.",
  action: { label: "Call the travel agent", href: "tel:+911141659610" },
  places: ["Delhi and the Yamuna", "South Delhi", "Around Bhikaji Cama Place", "The agent's door"],
  sections: [
    {
      as: "years",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "A well travelled address",
      lead: "Bhikaji Cama Place is named in tribute to Bhikaiji Cama. A travel agent could hardly have asked for better.",
      chapters: [
        {
          year: "1902",
          title: "Out of Bombay",
          text: [
            "Born in 1861, she was sent from India to Britain for medical care. It turned into a long stay.",
          ],
          picture: {
            name: "bombay",
            alt: "Old postcard with three framed views of Bombay: a statue, Victoria Terminus station and the Municipal Offices",
            caption: "Greetings from Bombay, a postcard of the time",
          },
        },
        {
          year: "1905",
          title: "Paris",
          text: ["She moved across to Paris, which became her base."],
          picture: {
            name: "paris",
            alt: "Old postcard of a tree-lined Paris boulevard full of horse-drawn buses and carriages",
            caption: "Boulevard des Italiens, Paris, on an old postcard",
          },
        },
        {
          year: "1907",
          title: "Stuttgart",
          text: [
            "On 22 August, in Germany, she unfurled what she called the “Flag of Indian Independence”. She was the first to do it.",
          ],
          picture: {
            name: "stuttgart",
            alt: "Old postcard of a large ornate hotel on a street corner, marked Stuttgart, Hôtel Marquardt",
            caption: "Hotel Marquardt, Stuttgart, on a postcard dated 1907 by hand",
          },
        },
        {
          year: "1935",
          title: "Bombay again",
          text: [
            "She had spoken in Cairo along the way. In November 1935 she came home, some thirty years after leaving. That is a long time to hold a return ticket.",
          ],
        },
      ],
    },
    {
      as: "ledger",
      id: "desk",
      menu: "The desk",
      on: "deep",
      title: "Hers took decades. Yours may not",
      lead: "What the agency is listed as booking, from its desk at UG-10.",
      offers: [
        { name: "Air tickets", detail: "Stuttgart is rather quicker these days." },
        { name: "Train tickets", detail: "For the passenger who likes a window." },
        { name: "Hotel bookings", detail: "Somewhere to put the suitcase down." },
        { name: "Tours in India", detail: "No passport required." },
        { name: "Tours abroad", detail: "Passport very much required." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "field",
      title: "Short trips from the door",
      lead: "Each arrow points the true way. The map also marks nine banks within 150 metres, should a holiday need funds.",
      stops: [
        "DHL",
        ["Bhikaji Cama Place Gate No. 3", "Metro, Gate No. 3"],
        "Hyatt Regency",
        "Ambedkar Park",
        "Fire Station",
        ["Bikaji Cama Place Flyover", "The flyover"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Departures from UG-10",
      lead: "Upper ground floor, Somdutt Chambers I, Bhikaji Cama Place, near the Hyatt.",
      note: "One directory lists Monday to Saturday, 10 to 6. Ring before setting out.",
    },
  ],
  ending: {
    as: "picture",
    line: "Good company for a long trip",
    picture: {
      name: "portrait",
      alt: "Black and white portrait of a woman in a pale sari with her head covered, seated in a carved chair",
      caption: "Bhikaiji Cama",
    },
  },
  address: ["UG-10, Somdutt Chambers I", "Bhikaji Cama Place, New Delhi 110066"],
  phone: { label: "011 4165 9610", href: "tel:+911141659610" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14481284690" },
    {
      label: "Sulekha's listing",
      href: "https://www.sulekha.com/classic-travel-tours-bhikaji-cama-place-delhi-contact-address",
    },
    {
      label: "Weddingplz's listing",
      href: "https://www.weddingplz.com/delhi-ncr/travel-agents/location--bhikaji-cama-place",
    },
    { label: "Wikipedia on Bhikaiji Cama", href: "https://en.wikipedia.org/wiki/Bhikaiji_Cama" },
  ],
};

export default story;
