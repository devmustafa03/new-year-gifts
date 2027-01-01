import type { Story } from "@/story/story";

const story: Story = {
  theme: "marquee",
  photos: "natural",
  opening: "window",
  name: ["Chariot", "Restaurant"],
  town: "Convent Road, Ernakulam",
  title: "Chariot Restaurant, Convent Road, Ernakulam",
  description:
    "A restaurant on Convent Road, Ernakulam, across from Shenoys theatre. Kerala, Chinese and North Indian cooking, listed as dating from 1976.",
  intro: "A restaurant on Convent Road in Ernakulam, across from Shenoys theatre.",
  light: {
    open: "Open until {until} by the map, {left} from now.",
    closed: "Closed by the map's hours. Opens {when} at {opens}.",
  },
  action: { label: "Call the restaurant", href: "tel:+914842368123" },
  places: [
    "Kochi and its backwaters",
    "Ernakulam by the water",
    "Around Shenoys",
    "The restaurant's door",
  ],
  sections: [
    {
      as: "years",
      id: "bill",
      menu: "The bill",
      on: "deep",
      title: "A long-running double bill",
      lead: "One side of the street shows films. The other serves lunch.",
      chapters: [
        {
          year: "1969",
          title: "Shenoys raises the curtain",
          text: [
            "The theatre opened with one screen. Its first film was an American one called Winning.",
          ],
          picture: {
            name: "projector",
            alt: "A large grey film projector with two round reel cases",
            caption: "A film projector of the reel kind",
          },
        },
        {
          year: "1972",
          title: "The road gets a name",
          text: ["Seventy Feet Road, called after its width, became Mahatma Gandhi Road."],
        },
        {
          year: "1976",
          title: "Chariot arrives",
          text: [
            "That is the year the restaurant's listing gives. Seven years after the films, dinner turned up across the way.",
          ],
        },
        {
          year: "2021",
          title: "Shenoys comes back",
          text: ["After years of rebuilding, the round theatre reopened with five screens."],
          picture: {
            name: "shenoys",
            alt: "A round cream coloured theatre building with a scalloped roofline",
            caption: "Shenoys theatre before it was rebuilt",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "programme",
      menu: "The programme",
      on: "field",
      title: "Now showing at the table",
      lead: "As listings and visitors describe it.",
      offers: [
        { name: "Dosa & idli", detail: "The morning show. Visitors mention curd vada too." },
        { name: "Fish curry meals", detail: "The main feature, by visitors' accounts." },
        { name: "Chinese", detail: "A foreign film, with no subtitles needed." },
        { name: "North Indian", detail: "Listed alongside the Kerala cooking." },
        { name: "Chai & snacks", detail: "For the interval, whenever yours falls." },
      ],
    },
    {
      as: "lit",
      id: "interval",
      on: "deep",
      title: "Before the film, or after",
      text: "A film has a start time and hunger does not check it. With Shenoys just across the road, this table is well placed for either side of the show.",
      picture: {
        name: "lumiere",
        alt: "Old poster drawing of an audience laughing in their seats in front of a screen",
        caption: "A French poster for the Lumière cinema, 1896",
      },
    },
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "Your chariot does not move",
      chapters: [
        {
          title: "Parked since the seventies",
          text: [
            "A chariot is for getting somewhere in style. This one has stayed at one address and let Ernakulam do the travelling.",
          ],
          picture: {
            name: "bronze-chariot",
            alt: "An ancient two wheeled chariot with bronze fittings in a museum case",
            caption: "An ancient chariot, rebuilt in the Vatican's Etruscan museum",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Where the chariot could take you",
      lead: "No need to. Each arrow points the true way from the door, and all are walks.",
      stops: [
        ["Shenoys", "Shenoys theatre"],
        "Ernakulam Public Library",
        ["College Ground Post Office", "Post office"],
        "Kavitha Cinemas",
        ["Maharaja's College Ground", "College ground"],
        ["Maharaja's College", "Metro station"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Take your seats",
      lead: "At Hotel Midland, Convent Road, off M. G. Road.",
      note: "Listings disagree about the hours, so ring 0484 2368123 before setting out.",
    },
  ],
  ending: { as: "roof", line: "Enjoy the show" },
  address: ["Hotel Midland, Convent Road", "Ernakulam, Kochi 682035"],
  phone: { label: "0484 2368123", href: "tel:+914842368123" },
  sources: [
    {
      label: "The restaurant's map listing",
      href: "https://www.openstreetmap.org/node/5601810821",
    },
    {
      label: "Justdial listing",
      href: "https://www.justdial.com/Ernakulam/Chariot-Restaurant-Near-Shenoy-Theater-Arangath-Pullepady/0484PX484-X484-000682178006-N9I6_BZDET",
    },
    { label: "Wanderlog", href: "https://wanderlog.com/place/details/3607490/chariot-restaurant" },
    { label: "Zomato", href: "https://www.zomato.com/kochi/chariot-mg-road" },
    { label: "Wikipedia on Shenoys", href: "https://en.wikipedia.org/wiki/Shenoys_Theatre" },
    {
      label: "Wikipedia on M. G. Road",
      href: "https://en.wikipedia.org/wiki/Mahatma_Gandhi_Road_(Kochi)",
    },
  ],
};

export default story;
