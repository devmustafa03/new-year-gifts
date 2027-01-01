import type { Story } from "@/story/story";

const story: Story = {
  theme: "tangerine",
  photos: "natural",
  opening: "sill",
  name: ["Thakur", "Sports"],
  town: "Sidhbari, Dharamshala",
  title: "Thakur Sports, sports goods at Sidhbari, Dharamshala",
  description:
    "A sports shop on the Dharamshala to Palampur road at Sidhbari, below the Dhauladhar, in a district where the cricket ground is known for sixes.",
  intro: "A sports shop on the Palampur road at Sidhbari, near the Gyuto monastery.",
  action: { label: "Call the sports shop", href: "tel:+919418542261" },
  places: [
    "Dharamshala and the Dhauladhar",
    "Sidhbari below the mountains",
    "Around the Palampur road",
    "The sports shop's door",
  ],
  sections: [
    {
      as: "lit",
      id: "six",
      menu: "The sixes",
      on: "deep",
      title: "The ball travels well up here",
      text: "Dharamshala's cricket ground sits high enough to be known for sixes. In 2011 Adam Gilchrist hit one there that went 122 metres. Nobody offered to fetch it on foot.",
      picture: {
        name: "ground-snow",
        alt: "A cricket stadium with red roofed pavilion and coloured stands below snow streaked mountains",
        caption: "The Himachal Pradesh cricket ground at Dharamshala",
      },
    },
    {
      as: "ledger",
      id: "kit",
      menu: "The kit",
      on: "paper",
      title: "Come down to earth and kit up",
      lead: "Not every match has floodlights. Every match needs somebody to have brought the things.",
      offers: [
        {
          name: "Sports goods",
          detail: "The trade on the map, on the road between Dharamshala and Palampur.",
        },
        {
          name: "Football kits",
          detail: "Its own Facebook page has offered new ones, with shorts or without.",
        },
        {
          name: "A question by telephone",
          detail: "94185 42261 or 98168 32389. Ask for your size before you set out.",
        },
      ],
    },
    {
      as: "sheets",
      id: "sidhbari",
      menu: "Sidhbari",
      title: "Below the white range",
      lead: "Dhauladhar means the white range. Sidhbari gets to look at it all day.",
      chapters: [
        {
          title: "Named for a sage",
          text: [
            "Sidhbari takes its name from a sage, Baba Sidh. The mountains behind were already there, and have not moved to make room for a pitch.",
          ],
          picture: {
            name: "rakkar-range",
            alt: "A bare rocky mountain ridge under a deep blue sky, with dark wooded slopes in front",
            caption: "The Dhauladhar seen from Rakkar village, beside Sidhbari",
          },
        },
        {
          title: "A neighbour in gold",
          text: [
            "The Gyuto monastery is about two hundred metres from the shop. Its order was founded in Tibet in 1475 and now has its main house here.",
          ],
          picture: {
            name: "gyuto",
            alt: "A paved path between clipped shrubs leading to a yellow monastery with a golden roof",
            caption: "The Gyuto monastery at Sidhbari",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Passes from the front door",
      lead: "Each arrow points the true way from the shop, which is more than can be said for most passes.",
      stops: [
        "Taste 2 Taste",
        "Gyuto Monastery",
        "Clock Tower",
        "Sidhbari Post Office",
        "Sidhbari Bazaar",
        "Ghiari Khad",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Your away ground",
      lead: "Dharamshala to Palampur road, Sidhbari.",
      note: "Ring before setting out. The numbers are 94185 42261 and 98168 32389.",
    },
  ],
  ending: { as: "roof", line: "Now go and hit one far" },
  address: ["Dharamshala Palampur Road, Sidhbari", "Himachal Pradesh 176057"],
  phone: { label: "94185 42261", href: "tel:+919418542261" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/6611958497" },
    {
      label: "The shop's Facebook page",
      href: "https://www.facebook.com/p/Thakur-Sports-Sidhbari-100054609692218/",
    },
    {
      label: "Wikipedia on the cricket ground",
      href: "https://en.wikipedia.org/wiki/Himachal_Pradesh_Cricket_Association_Stadium",
    },
    { label: "Wikipedia on Sidhbari", href: "https://en.wikipedia.org/wiki/Sidhbari" },
    { label: "Wikipedia on the Dhauladhar", href: "https://en.wikipedia.org/wiki/Dhauladhar" },
    { label: "Wikipedia on the Gyuto order", href: "https://en.wikipedia.org/wiki/Gyuto_Order" },
  ],
};

export default story;
