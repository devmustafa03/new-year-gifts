import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "window",
  name: ["The Highstreet", "Legacy"],
  town: "Balewadi, Pune",
  title: "The Highstreet Legacy, a hotel on Balewadi High Street, Pune",
  description:
    "A hotel on Balewadi High Street in Pune. A high street first meant a high road, and this one now has a metro station up the way.",
  intro: "A ten room hotel on Balewadi High Street, Pune, by its listings.",
  action: { label: "Call the hotel", href: "tel:+919090168989" },
  places: [
    "Pune and its hills",
    "Balewadi and Baner",
    "Around the High Street",
    "The hotel's roof",
  ],
  sections: [
    {
      as: "beside",
      id: "word",
      menu: "The name",
      on: "paper",
      title: "High did not mean tall",
      lead: "A high street began as a high road, which is to say the main one.",
      chapters: [
        {
          title: "An old English road",
          text: [
            "The words go back to Old English hēahstrǣt, high road. Britain still calls a town's main street the high street.",
          ],
          picture: {
            name: "peacock",
            alt: "A painting of horse drawn mail coaches crowding the street outside a brick inn",
            caption: "Mail coaches at the Peacock in Islington, painted in 1821",
          },
        },
        {
          title: "Balewadi's version",
          text: [
            "Balewadi was a village outside Pune until 1997, when it joined the city. Its High Street is now known for places to eat and drink.",
          ],
          picture: {
            name: "baner",
            alt: "Blocks of flats and bare ground seen from a hillside under a hazy sky",
            caption: "Baner, next door, seen from its biodiversity park",
          },
        },
      ],
    },
    {
      as: "years",
      id: "road",
      menu: "The road",
      on: "deep",
      title: "The road kept getting busier",
      lead: "Four dates between a village and a station.",
      chapters: [
        {
          year: "1994",
          title: "The games arrive",
          text: ["The sports complex at Balewadi opened for that year's National Games."],
          picture: {
            name: "hockey",
            alt: "Players on a bright blue hockey pitch behind a fence, with a curved roof beyond",
            caption: "The hockey turf at Balewadi sports complex",
          },
        },
        {
          year: "1997",
          title: "Village to city",
          text: ["Balewadi became part of Pune Municipal Corporation, with 22 other villages."],
        },
        {
          year: "2008",
          title: "Young visitors",
          text: ["The complex hosted the Commonwealth Youth Games."],
        },
        {
          year: "2026",
          title: "A station up the road",
          text: [
            "On 25 November, Balewadi High Street got its own stop on Metro Line 3. The high road now has a higher one.",
          ],
          picture: {
            name: "train",
            alt: "An elevated concrete metro viaduct on pillars over a river under a grey sky",
            caption: "Another Pune Metro line, the Aqua Line, on its viaduct",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "rooms",
      menu: "The rooms",
      on: "paper",
      title: "Ten rooms on the High Street",
      lead: "What the booking listings say is waiting at the end of the road.",
      offers: [
        {
          name: "Air conditioned rooms",
          detail: "Each with a bathroom of its own and a flat screen.",
        },
        { name: "A desk all night", detail: "Reception is listed as open round the clock." },
        {
          name: "Somewhere to park",
          detail: "Listings disagree about parking, so ask when you call.",
        },
        { name: "Wi-Fi", detail: "Listed as free. The road outside is the slower connection." },
        { name: "A jacuzzi", detail: "Ask for it when you call. The metro does not have one." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Off the High Street, in arrows",
      lead: "Each arrow points the true way from the door. The station is the one to the north.",
      stops: [
        ["Balewadi High Street", "Metro station"],
        "Effingut",
        "Baner Police Station",
        ["H.B.P. Sopanrao Saykar Garden", "Saykar Garden"],
        ["Benecare Superspeciality Hospital", "Benecare Hospital"],
        ["Independence Brewing Co.", "Independence Brewing"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Get down at High Street",
      lead: "109/4, Balewadi High Street, beside Effingut, Baner.",
      note: "Ring first for rooms and times. The numbers are 90901 68989 and 90907 68989.",
    },
  ],
  ending: { as: "roof", line: "End of the high road" },
  address: ["109/4 Balewadi High Street", "Baner, Pune 411045"],
  phone: { label: "90901 68989", href: "tel:+919090168989" },
  sources: [
    { label: "The hotel's map listing", href: "https://www.openstreetmap.org/node/12861335430" },
    {
      label: "A booking directory's page",
      href: "https://the-highstreet-legacy.pune-hotels.com/en/",
    },
    { label: "Wiktionary on high street", href: "https://en.wiktionary.org/wiki/high_street" },
    { label: "Wikipedia on Balewadi", href: "https://en.wikipedia.org/wiki/Balewadi" },
    {
      label: "Wikipedia on the sports complex",
      href: "https://en.wikipedia.org/wiki/Shree_Shiv_Chhatrapati_Sports_Complex",
    },
    {
      label: "Metro Rail News on the station",
      href: "https://metrorailnews.in/pune-metro-line-3-balewadi-stations-opened/",
    },
  ],
};

export default story;
