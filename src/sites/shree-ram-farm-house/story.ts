import type { Story } from "@/story/story";

const story: Story = {
  theme: "marquee",
  photos: "natural",
  opening: "panel",
  name: ["Shree Ram", "Farm House"],
  town: "Lal Kuan, Ghaziabad",
  title: "Shree Ram Farm House, a wedding lawn at Lal Kuan, Ghaziabad",
  description:
    "A marriage lawn and banquet venue at Mansarovar Park, Lal Kuan, on the Grand Trunk Road in Ghaziabad.",
  intro: "A marriage lawn and banquet venue at Mansarovar Park, Lal Kuan, on the GT Road.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Find the gate", href: "#visit" },
  places: ["Ghaziabad and around", "East of the city", "Lal Kuan", "The lawn's door"],
  sections: [
    {
      as: "beside",
      id: "road",
      menu: "The road",
      on: "paper",
      title: "Your guests take the long road",
      lead: "The address says GT Road. That is the Grand Trunk Road, about 3,655 km from Teknaf to Kabul.",
      chapters: [
        {
          title: "Older than any invitation",
          text: [
            "It follows an ancient route called the Uttarapatha. Kipling called it “such a river of life as nowhere else exists in the world.”",
          ],
          picture: {
            name: "road-inspected",
            alt: "Old illustration of an elephant with a canopied seat on a road, and men working on the ground around it",
            caption: "Sher Shah inspecting his road, drawn in the 1920s",
          },
        },
        {
          title: "Counting the way",
          text: [
            "Brick towers called kos minars marked the distance. Anyone asking how much further had an answer in brick.",
          ],
          picture: {
            name: "kos-minar-karnal",
            alt: "A tapering plastered brick tower standing in a walled pit under a blue sky with clouds",
            caption: "A kos minar at Karnal, further up the road",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "lake",
      on: "deep",
      title: "A park with a lake's name",
      text: "Mansarovar joins the words for mind and lake. The lake itself is in Tibet, 4,586 metres up. The park is at Lal Kuan, which means red well, and is far easier to reach.",
      picture: {
        name: "manasarovar",
        alt: "A deep blue lake with snow mountains behind it and dry grass in front",
        caption: "Lake Manasarovar, with Gurla Mandhata behind",
      },
    },
    {
      as: "poster",
      id: "lawn",
      menu: "The lawn",
      on: "field",
      title: "What the gate opens on",
      lead: "As listed on Justdial, which dates the place to 2017.",
      offers: [
        { name: "Marriage lawn" },
        { name: "Party lawn" },
        { name: "Banquet hall" },
        { name: "Open air" },
      ],
    },
    {
      as: "lit",
      id: "baraat",
      menu: "The baraat",
      on: "paper",
      title: "Then the road comes in",
      text: "A baraat is the groom's procession: family and friends, often a decorated horse, a brass band or a dhol. At the other end the elders of both families meet. Every house has its own way of doing it.",
      picture: {
        name: "procession",
        alt: "Painting of a night procession: a veiled rider in gold on a dark horse, candles, drums and fireworks",
        caption: "A royal wedding procession, painted in Awadh around 1740 to 1750",
      },
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "The last stop",
      lead: "Mansarovar Park, Lal Kuan, on the GT Road.",
      note: "Listings disagree about closing time, so go by daylight when you first come to see it.",
    },
  ],
  ending: {
    as: "picture",
    line: "Come on in",
    picture: {
      name: "marigold",
      alt: "Orange marigold flowers and buds growing in sandy soil",
    },
  },
  address: ["Mansarovar Park, Lal Kuan, GT Road", "Ghaziabad, Uttar Pradesh 201002"],
  sources: [
    { label: "The venue's map listing", href: "https://www.openstreetmap.org/node/13425559107" },
    {
      label: "Justdial",
      href: "https://www.justdial.com/Ghaziabad/Shree-Ram-Farm-House-Mansrover-Park-Lal-Kuan-Ghaziabad/011PXX11-XX11-191120213921-M1F4_BZDET",
    },
    {
      label: "Wikipedia on the Grand Trunk Road",
      href: "https://en.wikipedia.org/wiki/Grand_Trunk_Road",
    },
    {
      label: "Wikipedia on Lake Manasarovar",
      href: "https://en.wikipedia.org/wiki/Lake_Manasarovar",
    },
    {
      label: "Wiktionary on kuan",
      href: "https://en.wiktionary.org/wiki/%E0%A4%95%E0%A5%81%E0%A4%86%E0%A4%81",
    },
    { label: "Wikipedia on the baraat", href: "https://en.wikipedia.org/wiki/Baraat" },
  ],
};

export default story;
