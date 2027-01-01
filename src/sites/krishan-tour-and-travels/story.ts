import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "window",
  name: ["Krishan Tour", "& Travels"],
  town: "Africa Avenue, New Delhi",
  title: "Krishan Tour & Travels, travel agent on Africa Avenue",
  description:
    "A travel agent on Africa Avenue, New Delhi, with a name that recalls the charioteer of the Mahabharata.",
  intro: "A travel agent on Africa Avenue, by Bhikaji Cama Place in New Delhi.",
  action: { label: "Call the travel agent", href: "tel:+911126171025" },
  places: ["Delhi and the Yamuna", "South Delhi", "Around Africa Avenue", "The agent's door"],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "A name at the reins",
      lead: "Krishan is a form of Krishna. It may well be somebody's own name here, and it is a fine one for travel.",
      chapters: [
        {
          title: "Charioteer to Arjuna",
          text: [
            "In the Mahabharata, Krishna offers to serve as charioteer to Arjuna, the great archer of the Pandavas.",
          ],
          picture: {
            name: "gita",
            alt: "Painting of a golden chariot with red flags and white horses, a blue charioteer in front and a passenger with joined palms",
            caption: "Krishna and Arjuna, painted around 1830",
          },
        },
        {
          title: "Parthasarathi",
          text: [
            "The role gave him a title, Parthasarathi, the charioteer of Partha, which is another name for Arjuna.",
            "The Bhagavad Gita is their conversation, held before the battle began.",
          ],
          picture: {
            name: "driver",
            alt: "Close view of the painted blue charioteer holding reins and a thin whip behind a team of white horses",
            caption: "The charioteer, from the same painting",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "road",
      on: "deep",
      title: "Where the chariot stood",
      text: "Tradition places the teaching of the Gita at Jyotisar in Kurukshetra, about 194 kilometres from this door by road.",
      picture: {
        name: "horses",
        alt: "A carved stone horse and a large spoked stone wheel at the base of a temple",
        caption: "A stone chariot wheel and horse, Darasuram, Tamil Nadu",
      },
    },
    {
      as: "ledger",
      id: "desk",
      menu: "The desk",
      on: "paper",
      title: "Name the place",
      lead: "It is listed as a travel agency. The rest is a telephone call.",
      picture: {
        name: "wheel",
        alt: "Close view of a round stone wheel with carved spokes",
        caption: "A carved wheel at Darasuram",
      },
      offers: [
        { name: "Travel agency", detail: "For trips that start with “we should really go”." },
        { name: "Tours and travels", detail: "Tour and travels, as the name promises." },
        { name: "First number", detail: "011 2617 1025." },
        { name: "Second number", detail: "011 2610 6533, for when the first is busy." },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Board here",
      lead: "On Africa Avenue. The map marks the metro's Gate No. 3 about 150 metres away.",
      note: "No hours are listed, so ring before setting out.",
    },
  ],
  ending: { as: "roof", line: "May the road be kind" },
  address: ["Africa Avenue", "New Delhi 110066"],
  phone: { label: "011 2617 1025", href: "tel:+911126171025" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14481284629" },
    {
      label: "Behind the Name on Krishan",
      href: "https://www.behindthename.com/name/krishan/submitted",
    },
    {
      label: "Wikipedia on Krishna as charioteer",
      href: "https://en.wikipedia.org/wiki/Sarathi_(name_of_Krishna)",
    },
    { label: "Wikipedia on Jyotisar", href: "https://en.wikipedia.org/wiki/Jyotisar" },
    { label: "Road distances by OSRM", href: "https://project-osrm.org/" },
  ],
};

export default story;
