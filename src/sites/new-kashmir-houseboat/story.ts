import type { Story } from "@/story/story";

const story: Story = {
  theme: "walnut",
  photos: "natural",
  opening: "banner",
  name: ["New Kashmir", "Houseboat"],
  town: "Dal Lake, Srinagar",
  title: "New Kashmir Houseboat on Dal Lake, Srinagar",
  description:
    "A houseboat for guests on Dal Lake, listed at Ghat No. 7, and the old land rule that put Srinagar's grandest rooms on the water.",
  intro: "A houseboat for guests on Dal Lake in Srinagar, listed at Ghat No. 7.",
  action: { label: "Call the houseboat", href: "tel:+917006308122" },
  places: [
    "Srinagar and Dal Lake",
    "The city meets the lake",
    "The water by Boulevard Road",
    "The houseboat's mooring",
  ],
  sections: [
    {
      as: "years",
      id: "law",
      menu: "The idea",
      on: "deep",
      title: "Where the land law ran out",
      lead: "Outsiders could not own land here. “The land law stopped at the shoreline,” wrote Sonali Gupta.",
      chapters: [
        {
          year: "1883",
          title: "An Englishman has a thought",
          text: [
            "M. T. Kennard pictured a floating house. A local man, Pandit Naraindas, helped make it real, and is said to have taken up boat building himself.",
          ],
        },
        {
          year: "1888",
          title: "Victory, fifty feet of it",
          text: [
            "A doonga, the Kashmiri boat with rooms, was finished that year and named Victory. A large name for a first attempt.",
          ],
        },
        {
          year: "1947",
          title: "New hands at home",
          text: [
            "Since independence the Hanji, Kashmir's lake people, have built, owned and looked after the houseboats.",
          ],
          picture: {
            name: "shikara-sunset",
            alt: "Carved wooden houseboats under tall trees with canopied small boats on the water",
            caption: "Houseboats and shikaras on Dal Lake",
          },
        },
      ],
    },
    {
      as: "beside",
      id: "boat",
      menu: "The boat",
      on: "paper",
      title: "How the house is built",
      lead: "The Dal Lake houseboat, in three parts: the wood, the length and the way ashore.",
      chapters: [
        {
          title: "Cedar",
          text: [
            "The boats are usually built of cedar. Here that means a tree that gave up the hills for a life on the water.",
          ],
          picture: {
            name: "deodar",
            alt: "Branches of a cedar with small cones against a pale blue sky",
            caption: "A deodar cedar in Himachal Pradesh",
          },
        },
        {
          title: "Long and narrow",
          text: [
            "A houseboat here usually runs 24 to 38 metres long and 3 to 6 wide. Think of a corridor with ambitions.",
          ],
          picture: {
            name: "winter-water",
            alt: "A man paddles a narrow boat past moored wooden houseboats under a grey sky",
            caption: "Houseboats on a still, grey day in Srinagar",
          },
        },
        {
          title: "Its own shikara",
          text: [
            "Each houseboat has a shikara to take guests ashore. It is paddled, roofed, and in no hurry at all.",
          ],
          picture: {
            name: "shikara-seat",
            alt: "A bright flowered seat under a canopy at the front of a boat on a green channel",
            caption: "The seat of a shikara",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "aboard",
      menu: "Aboard",
      on: "deep",
      title: "What the boat offers",
      lead: "What the listings say, without any varnish. The boat can supply its own.",
      offers: [
        {
          name: "A bed on the lake",
          detail: "A houseboat that takes guests, listed with Dal Lake's houseboat owners.",
        },
        {
          name: "Wifi",
          detail: "Listed on the map. The view needs no password.",
        },
        {
          name: "70063 08122",
          detail: "Ring to ask about a room, the rate and where to meet the shikara.",
        },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "field",
      title: "Start at Ghat No. 7",
      lead: "Boulevard Road, Dal Lake. The last stretch is by water.",
      note: "Ring 70063 08122 before setting out, and ask which ghat to wait at.",
    },
  ],
  ending: {
    as: "picture",
    line: "No land needed",
    picture: {
      name: "houseboats-evening",
      alt: "A long row of lit houseboats on calm water with blue mountains behind",
      caption: "Houseboats on Dal Lake, seen from Boulevard Road",
    },
  },
  address: ["Ghat No. 7, Boulevard Road", "Dal Lake, Srinagar 190001"],
  phone: { label: "70063 08122", href: "tel:+917006308122" },
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/6055645889" },
    {
      label: "Ministry of Tourism directory",
      href: "https://nidhi.tourism.gov.in/home/directory?categoryCode=01&subcategory=HB",
    },
    {
      label: "Houseboat Owners Association list",
      href: "https://khboa.com/houseboat-kashmir/?varname=Dal+Lake",
    },
    { label: "The Association on houseboats", href: "https://khboa.com/about-houseboat/" },
    {
      label: "The Tribune, Life on a houseboat",
      href: "https://www.tribuneindia.com/news/spectrum/life-on-a-houseboat",
    },
    { label: "Wikipedia on Dal Lake", href: "https://en.wikipedia.org/wiki/Dal_Lake" },
  ],
};

export default story;
