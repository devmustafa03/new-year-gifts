import type { Story } from "@/story/story";

const story: Story = {
  theme: "orchid",
  photos: "natural",
  opening: "window",
  name: ["Dreamz", "Lodge"],
  town: "Shantinagar, Bengaluru",
  title: "Dreamz Lodge, near Shantinagar bus station in Bengaluru",
  description:
    "A lodge at 40 Annipura Main Road, by Double Road in Bengaluru. Its name gives it away, so here is when in the night the dreams arrive.",
  intro: "A lodge on Annipura Main Road, a short walk from Shantinagar bus station.",
  action: { label: "Call the lodge", href: "tel:+918041204347" },
  places: ["Bengaluru", "Around Lalbagh", "Sudhama Nagar", "The lodge's door"],
  sections: [
    {
      as: "beside",
      id: "night",
      menu: "The night",
      on: "paper",
      title: "The long dreams come late",
      lead: "Sleep runs in rounds of about ninety minutes. A full night probably holds five.",
      chapters: [
        {
          title: "First, the heavy part",
          text: [
            "The early rounds carry more of the deep sleep. The first stretch of the dreaming kind, called REM, turns up after about seventy minutes and is short.",
          ],
          picture: {
            name: "sleeping-cat",
            alt: "Painting of a cat curled up asleep",
            caption: "Sleeping Cat, painted by Renoir in 1862",
          },
        },
        {
          title: "Then the balance tips",
          text: [
            "As the night goes on, deep sleep shrinks and REM takes more of each round: around fifteen minutes early, twenty five towards the end.",
          ],
          picture: {
            name: "moon",
            alt: "Painting of a moonlit road under a cloudy sky with bare trees",
            caption: "A Wet Moon, painted by John Atkinson Grimshaw in 1886",
          },
        },
        {
          title: "So stay for the ending",
          text: [
            "Most dreaming is tied to REM, though some happens outside it. An alarm set too early cuts the richest part of the show.",
          ],
          picture: {
            name: "lake-dusk",
            alt: "A tree and an empty bench against a blue evening sky",
            caption: "Dusk by Lalbagh lake, Bengaluru",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "road",
      menu: "The road",
      on: "deep",
      title: "Two roads for the price of one",
      text: "KH Road nearby is still Double Road to many. The name dates from the early 1950s, when a mud track was split into two carriageways.",
      picture: {
        name: "bus-station",
        alt: "A long many-storeyed bus station building with open bays below",
        caption: "Shantinagar bus station",
      },
    },
    {
      as: "ledger",
      id: "stay",
      menu: "The stay",
      on: "paper",
      title: "What a sleeper needs to know",
      lead: "The dreams are your own department. The rest is here.",
      offers: [
        { name: "A lodge", detail: "A place to lie down, which is where most good dreams start." },
        {
          name: "Buses close by",
          detail: "Shantinagar bus station is about 260 metres off by the map.",
        },
        { name: "A landline", detail: "080 4120 4347. Ask about rooms, rates and times." },
        { name: "A mobile too", detail: "89707 00900, for the traveller already on the road." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Arrows for the half awake",
      lead: "Each points the true way from the door.",
      stops: [
        "Maari Amma Temple",
        "Hotel Revoli",
        ["Shantinagara Bus Station", "Bus station"],
        "Cambridge School",
        ["Al-Ameen Arts and Science College", "Al-Ameen College"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Where the night starts",
      lead: "40 Annipura Main Road, 1st Cross, near Double Road.",
      note: "Listings also give Double Road, opposite the bus stand. Ring if the turning hides.",
    },
  ],
  ending: { as: "roof", line: "Sleep till the good part" },
  address: ["40 Annipura Main Road, 1st Cross", "Bengaluru, Karnataka 560027"],
  phone: { label: "080 4120 4347", href: "tel:+918041204347" },
  sources: [
    { label: "The lodge's map listing", href: "https://www.openstreetmap.org/node/11295814511" },
    {
      label: "Magicpin listing",
      href: "https://magicpin.in/Bangalore/Sudhama-Nagar/Hotel/Dreamz-Lodge/store/1a18852",
    },
    { label: "Wikipedia on the sleep cycle", href: "https://en.wikipedia.org/wiki/Sleep_cycle" },
    {
      label: "Wikipedia on REM sleep",
      href: "https://en.wikipedia.org/wiki/Rapid_eye_movement_sleep",
    },
    {
      label: "Asianet on Double Road",
      href: "https://newsable.asianetnews.com/karnataka-news/why-is-kh-road-called-double-road-fascinating-story-behind-bengaluru-famous-name-articleshow-y3b4wet",
    },
  ],
};

export default story;
