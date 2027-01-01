import type { Story } from "@/story/story";

const story: Story = {
  theme: "carmine",
  photos: "natural",
  opening: "window",
  name: ["Te Amo", "Cafeteria"],
  town: "Munirka, Delhi",
  title: "Te Amo Cafeteria, a cafe in Munirka near JNU, Delhi",
  description:
    "A small cafe at 22A Munirka Village, near the JNU main gate. Te amo is I love you in Spanish, and the university across the way teaches Spanish and more.",
  intro: "A small cafe at 22A Munirka Village, Delhi, near the JNU main gate.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the cafe", href: "tel:+918750256575" },
  places: [
    "Delhi and the Yamuna",
    "South Delhi by the Ridge",
    "Munirka and JNU",
    "The cafe's door",
  ],
  sections: [
    {
      as: "poster",
      id: "words",
      menu: "Say it",
      on: "field",
      title: "Te amo, and other ways",
      lead: "Spanish for I love you. JNU, near by, teaches Spanish. Here are five more from its language list.",
      offers: [
        { name: "Je t'aime", detail: "French. Good with coffee." },
        { name: "Ich liebe dich", detail: "German. Takes a little longer to say." },
        { name: "Saranghae", detail: "Korean. Short enough to manage mid-sandwich." },
        { name: "Ai shiteru", detail: "Japanese. Not one to say lightly." },
        { name: "Wo ai ni", detail: "Chinese. Three syllables, no bill attached." },
      ],
    },
    {
      as: "beside",
      id: "around",
      menu: "The street",
      on: "paper",
      title: "Stepwell meets library",
      chapters: [
        {
          title: "Nine languages to start",
          text: [
            "JNU began in 1969. Its language school offers a BA in Arabic, Chinese, French, German, Japanese, Korean, Persian, Russian and Spanish. Homework pairs well with a table.",
          ],
          picture: {
            name: "library",
            alt: "A tall brown tower block behind trees, a lawn and a bare flagpole",
            caption: "The library building at JNU",
          },
        },
        {
          title: "The village was there first",
          text: [
            "Munirka has a stepwell from the time of the Lodhi dynasty, which ruled from 1451 to 1526. People were stopping here for a drink long before the menu had pasta.",
          ],
          picture: {
            name: "baoli",
            alt: "A deep stone stepwell with arched niches along its walls and two domed turrets at the far end",
            caption: "The stepwell in Munirka",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "menu",
      menu: "The table",
      on: "deep",
      title: "What love orders",
      lead: "The map listing gives it about twenty places, indoors and out. Arrive with someone, or meet them.",
      picture: {
        name: "coffee",
        alt: "Engraving of a coffee branch with dark leaves, white flowers and red berries",
        caption: "The coffee plant, engraved around 1774",
      },
      offers: [
        { name: "Coffee", detail: "Listed, with good reason, for a student street." },
        { name: "Pasta", detail: "Also sandwiches and burgers." },
        { name: "Indian food", detail: "For those who came hungry rather than romantic." },
        { name: "Vegetarian and vegan", detail: "Both are marked on the map listing." },
        { name: "Air conditioning", detail: "Delhi in May has been considered." },
      ],
    },
    {
      as: "signpost",
      id: "near",
      on: "ground",
      title: "All roads lead to a lecture",
      lead: "Each arrow points the true way from the door. The university is about a kilometre and a quarter off.",
      stops: [
        ["Ganga Hostel (Women's)", "Ganga Hostel"],
        "Jhelum Lawn",
        ["KC Open Air Theater", "Open air theatre"],
        ["Munirka Metro Gate No. 3", "Munirka metro"],
        ["Jawaharlal Nehru University", "JNU"],
        ["Aravali Biodiversity Park", "Aravalli park"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Meet at 22A",
      lead: "Ground floor, 22A Munirka Village, near the JNU main gate.",
      note: "Listed as open from 11 in the morning to 11 at night, every day. Ring 87502 56575.",
    },
  ],
  ending: {
    as: "picture",
    line: "Te amo. Now order",
    picture: {
      name: "rose",
      alt: "Red roses in bloom among green leaves, with a lamp post behind",
    },
  },
  address: ["22A Munirka Village, Ground Floor", "New Delhi 110067"],
  phone: { label: "87502 56575", href: "tel:+918750256575" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14074745062" },
    {
      label: "The Patriot on student cafes",
      href: "https://thepatriot.in/buzz/international-students-day-5-budget-friendly-cafes-in-delhi-92370",
    },
    { label: "JNU's language school", href: "https://www.jnu.ac.in/sllcs" },
    { label: "Wiktionary on I love you", href: "https://en.wiktionary.org/wiki/I_love_you" },
    {
      label: "Wikipedia on JNU",
      href: "https://en.wikipedia.org/wiki/Jawaharlal_Nehru_University",
    },
    { label: "Wikipedia on Munirka", href: "https://en.wikipedia.org/wiki/Munirka" },
  ],
};

export default story;
