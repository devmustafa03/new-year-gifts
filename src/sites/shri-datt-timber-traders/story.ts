import type { Story } from "@/story/story";

const story: Story = {
  theme: "walnut",
  photos: "natural",
  opening: "banner",
  name: ["Shri Datt", "Timber Traders"],
  town: "Palanpur",
  title: "Shri Datt Timber Traders, on the Ahmedabad highway at Palanpur",
  description:
    "A sawmill and timber yard on State Highway 41 at Palanpur, where the charging apps also list a fast charger for electric cars.",
  intro: "A sawmill and timber yard on the Ahmedabad Palanpur highway, State Highway 41.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Closed just now. Back {when} at {opens}.",
  },
  action: { label: "Call the yard", href: "tel:+917016815991" },
  places: ["Palanpur and its fields", "The highway south of town", "The roadside", "The yard"],
  sections: [
    {
      as: "ledger",
      id: "compound",
      menu: "The compound",
      on: "deep",
      title: "Wood in the yard, current on tap",
      lead: "Timber is about the oldest thing people build with. The other thing listed here is rather newer.",
      offers: [
        { name: "Timber", detail: "It is there in the name. Traded from beside the highway." },
        { name: "Sawing", detail: "The map marks it as a sawmill. Logs are advised accordingly." },
        {
          name: "A 60 kW charger",
          detail: "Statiq lists a fast charger for electric cars in the yard's compound.",
        },
        { name: "Two telephones", detail: "70168 15991 and 81603 60164." },
      ],
    },
    {
      as: "sheets",
      id: "trees",
      menu: "Three trees",
      title: "Three trees worth knowing",
      lead: "Not a stock list. For what is in the yard today, ring the yard.",
      chapters: [
        {
          title: "Teak",
          text: [
            "Native to India and full of its own oil, which termites dislike. Doors, beams and window frames are made of it. It also holds silica, so it argues with the saw.",
          ],
          picture: {
            name: "teak",
            alt: "Botanical plate of teak with large leaves and clusters of small flowers",
            caption: "Teak, from Blanco's book of plants, 1880s",
          },
        },
        {
          title: "Neem",
          text: [
            "Its name comes from the Sanskrit nimba. In Persian it was called the free tree of India. It got its Latin papers from Linnaeus in 1753.",
          ],
          picture: {
            name: "neem",
            alt: "Black and white botanical drawing of a neem branch with leaves and flowers",
            caption: "Neem, drawn by Govindoo, 1873",
          },
        },
        {
          title: "Babul",
          text: [
            "Season it in water and the wood lasts very well. It has gone into tool handles and into boats. The thorns stay behind.",
          ],
          picture: {
            name: "babul",
            alt: "A babul tree standing by a village road",
            caption: "A babul in Chinawal, Maharashtra",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way is the pillar?",
      lead: "Every arrow starts at the yard and points the true way. Kirtistambh is Palanpur's tall pillar.",
      stops: [
        "Jagana",
        ["Umardashi", "Umardashi station"],
        "Palanpur Junction",
        "Kirtistambh",
        "Mithivav",
        "Mansarovar",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Pull over here",
      lead: "Survey 916 and 917, State Highway 41, Esbipura, Palanpur.",
      note: "Open all seven days by the listing. Ring first if you are bringing a long list.",
    },
  ],
  ending: { as: "roof", line: "Leave fully loaded" },
  address: ["916 & 917 Survey, State Highway 41", "Palanpur, Gujarat 385001"],
  phone: { label: "70168 15991", href: "tel:+917016815991" },
  sources: [
    { label: "The yard's map listing", href: "https://www.openstreetmap.org/node/13821936801" },
    { label: "Mappls listing", href: "https://www.mappls.com/07vc74" },
    {
      label: "Statiq on the charger",
      href: "https://www.statiq.in/GJ-%7C-Palanpur-%7C-Hotel-Lagoon-Park-ev-charging-station-id-7810",
    },
    { label: "Wikipedia on teak", href: "https://en.wikipedia.org/wiki/Teak" },
    { label: "Wikipedia on neem", href: "https://en.wikipedia.org/wiki/Azadirachta_indica" },
    { label: "Wikipedia on babul", href: "https://en.wikipedia.org/wiki/Vachellia_nilotica" },
  ],
};

export default story;
