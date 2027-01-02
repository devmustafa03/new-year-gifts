import type { Story } from "@/story/story";

const story: Story = {
  theme: "quarry",
  opening: "window",
  name: ["Selections", "Estate Consultants"],
  town: "Andheri West, Mumbai",
  title: "Selections Estate Consultants, Lokhandwala, Andheri West",
  description:
    "An estate agent in R.N.A. Arcade, Lokhandwala Complex, near the Versova creek of a 1777 chart.",
  intro: "An estate agent in R.N.A. Arcade, Lokhandwala Complex, Andheri West.",
  action: { label: "Call the agent", href: "tel:+919820031682" },
  places: [
    "Mumbai's northern coast",
    "Versova and Andheri West",
    "Lokhandwala Complex",
    "R.N.A. Arcade",
  ],
  sections: [
    {
      as: "lit",
      id: "word",
      menu: "The name",
      on: "paper",
      title: "To select is to set apart",
      text: "The word comes from Latin: se, meaning apart, and legere, to pick. A city of windows, and the job is to pick one out.",
      picture: {
        name: "keys",
        alt: "Two old iron keys hanging from nails on a white wall",
        caption: "Two old keys, in a museum in Spain",
      },
    },
    {
      as: "years",
      id: "ground",
      menu: "The ground",
      on: "deep",
      title: "Before there was much to choose",
      lead: "Lokhandwala takes its name from its builder. The ground nearby was once quite another thing.",
      chapters: [
        {
          year: "1777",
          title: "One town, one fort",
          text: [
            "Lieutenant Edward Harvey charted the creek at Versova, then written Vassava. He marked a town, a fort and the depth of the water.",
          ],
          picture: {
            name: "harbour-plan",
            alt: "Old chart titled Plan of Vassava, with a river mouth, depth figures, a fort and a town",
            caption: "Harvey's Plan of Vassava, drawn in 1777",
          },
        },
        {
          year: "1794",
          title: "The view from a boat",
          text: [
            "A survey of the coast was printed with its hills and palms drawn in strips, so a sailor could tell one shore from the next.",
          ],
          picture: {
            name: "salsette-views",
            alt: "Engraved sheet with six long views of a coast with hills, palms and a walled fort",
            caption: "Views of Salsette from John McCluer's survey",
          },
        },
        {
          year: "1988",
          title: "Selections begins",
          text: [
            "That is the year Justdial gives for the firm. Next door, Versova was marsh until it was built on, chiefly by Lokhandwala Constructions.",
          ],
        },
        {
          year: "Now",
          title: "Windows everywhere",
          text: [
            "Versova's old fishing settlement is still there. Around it the choosing has become considerably harder.",
          ],
          picture: {
            name: "versova-flats",
            alt: "Rooftops with solar panels among trees, with tall buildings behind under a cloudy sky",
            caption: "Rooftops seen at Versova beach",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "offer",
      menu: "The desk",
      on: "paper",
      title: "What gets picked out here",
      lead: "Justdial lists the firm for rentals, both the living kind and the working kind.",
      offers: [
        { name: "Homes to rent", detail: "Somewhere to put the kettle." },
        { name: "Commercial rentals", detail: "Somewhere to put the signboard." },
        { name: "First floor, 56A", detail: "R.N.A. Arcade. One set of stairs, then choose." },
        { name: "Two telephones", detail: "98200 31682 and 93247 31533." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the Arcade",
      lead: "Anyone renting nearby will ask what is around. Each arrow points the true way.",
      stops: [
        "Punjab National Bank",
        "High Point",
        ["Chattrapati Shivaji Joggers Park", "Joggers Park"],
        "Lokhandwala Garden",
        "Mogara Nallah",
        "Oshiwara Police Station",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "The one on the first floor",
      lead: "R.N.A. Arcade, Lokhandwala Complex, near High Point.",
      note: "Ring before setting out. The numbers are 98200 31682 and 93247 31533.",
    },
  ],
  ending: { as: "roof", line: "Picked out from the rest" },
  address: ["56A R.N.A. Arcade, Lokhandwala Complex", "Andheri West, Mumbai 400053"],
  phone: { label: "98200 31682", href: "tel:+919820031682" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12411907765" },
    {
      label: "Justdial's listing",
      href: "https://www.justdial.com/Mumbai/Selections-Estate-Consultants-Near-High-Point-Restaurant-Opp-PNB-Lokhandwala-Complex-Andheri-West/022PK027461_BZDET",
    },
    { label: "Wiktionary on seligere", href: "https://en.wiktionary.org/wiki/seligo" },
    {
      label: "Wikipedia on Lokhandwala",
      href: "https://en.wikipedia.org/wiki/Lokhandwala_Complex",
    },
    { label: "Wikipedia on Versova", href: "https://en.wikipedia.org/wiki/Versova,_Mumbai" },
    { label: "Harvey's plan, on Commons", href: "https://commons.wikimedia.org/?curid=120332794" },
  ],
};

export default story;
