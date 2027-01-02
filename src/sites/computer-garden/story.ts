import type { Story } from "@/story/story";

const story: Story = {
  theme: "orchid",
  photos: "natural",
  opening: "window",
  name: ["Computer", "Garden"],
  town: "Nagercoil",
  title: "Computer Garden, computers and phones in Nagercoil",
  description:
    "Computer Garden on Alexander Press Road, Nagercoil: repairs, software and sales, a garden that never needs watering, up the road from flower country.",
  intro: "A computer and phone shop in SPA Complex, Alexander Press Road, Nagercoil.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Find the shop", href: "#visit" },
  places: [
    "Nagercoil, the hills and the sea",
    "The town",
    "Around Alexander Press Road",
    "The shop's door",
  ],
  sections: [
    {
      as: "beside",
      id: "flowers",
      menu: "The flowers",
      on: "paper",
      title: "The other gardens start early",
      lead: "On the road to Tirunelveli is Thovalai, called the village of flowers. Nagercoil has this garden.",
      chapters: [
        {
          title: "Jasmine first",
          text: [
            "Thovalai's flower market opens in the early hours, and the selling is over by about noon. Computer Garden opens at ten and carries on until half past eight.",
          ],
          picture: {
            name: "jasmine",
            alt: "White jasmine flowers and buds among green leaves",
            caption: "Jasmine in flower",
          },
        },
        {
          title: "Oleander, tied into gems",
          text: [
            "Thovalai folds red and white oleander into a garland that looks set with rubies. It has a geographical indication of its own. Patient fingers, small parts.",
          ],
          picture: {
            name: "oleander",
            alt: "A cluster of pink oleander flowers with long narrow leaves",
            caption: "Oleander flowers",
          },
        },
        {
          title: "Then marigolds",
          text: [
            "Marigolds pass through the same market, and much of what it sells travels on to Kerala. A laptop generally prefers to go home.",
          ],
          picture: {
            name: "marigolds",
            alt: "A field of yellow marigolds under coconut palms and a blue sky",
            caption: "Marigolds under coconut palms in Kerala",
          },
        },
      ],
    },
    {
      as: "spread",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "What gets tended here",
      lead: "No soil and no watering can. Please keep it that way around the keyboard.",
      offers: [
        { name: "Repairs", detail: "Desktops, laptops and mobile phones." },
        { name: "Weeding", detail: "Virus removal, and software put in properly." },
        { name: "New growth", detail: "Computer sales." },
        { name: "At the gate", detail: "Video door phones, to see who has come." },
      ],
      picture: {
        name: "boards",
        alt: "Rows of old circuit boards and computer chips laid out on a pale surface",
        caption: "Circuit boards and chips",
      },
    },
    {
      as: "lit",
      id: "clock",
      on: "paper",
      title: "113 metres to the clock",
      text: "The map puts Nagercoil's Clock Tower 113 metres from the door. A promise to collect the laptop by six can be checked on the way.",
      picture: {
        name: "clock-tower",
        alt: "A tall red and cream clock tower at a street crossing, with shops behind it",
        caption: "The Clock Tower, Nagercoil",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Paths out of the garden",
      lead: "Each arrow points the true way from the door. Town Park, the leafier sort, is 191 metres off.",
      stops: [
        "Clock Tower",
        "Town Park",
        "District Court",
        "Anna Town Bus Stand",
        ["Nagercoil HPO", "Head post office"],
        "Anna Stadium",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Garden hours",
      lead: "29B4, SPA Complex, Alexander Press Road.",
      note: "These are the map's hours. Other listings give shorter ones, so come well before closing.",
    },
  ],
  ending: {
    as: "picture",
    line: "No watering needed",
    picture: {
      name: "junction",
      alt: "A busy town junction with motorbikes, shopfronts and a tiled-roof building",
      caption: "Veppamoodu Junction, Nagercoil",
    },
  },
  address: ["29B4, SPA Complex, Alexander Press Road", "Nagercoil, Tamil Nadu 629001"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13729830301" },
    {
      label: "Computer Garden on IndiaMART",
      href: "https://www.indiamart.com/computer-garden/aboutus.html",
    },
    { label: "Wikipedia on Thovalai", href: "https://en.wikipedia.org/wiki/Thovalai" },
    {
      label: "The Federal on the flower market",
      href: "https://thefederal.com/category/the-eighth-column/how-flowers-of-kanyakumari-spell-fragrance-and-livelihood-opportunities-144829",
    },
    {
      label: "GK247 on the garland",
      href: "https://www.thegk247.com/kumbakonam-betel-leaf-and-thovalai-flower-garland-get-gi-tag/",
    },
  ],
};

export default story;
