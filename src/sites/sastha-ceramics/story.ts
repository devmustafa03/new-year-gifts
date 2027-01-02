import type { Story } from "@/story/story";

const story: Story = {
  theme: "linen",
  photos: "natural",
  opening: "sill",
  name: ["Sastha", "Ceramics"],
  town: "Koyambedu, Chennai",
  title: "Sastha Ceramics, tiles on the 100 Feet Road at Koyambedu",
  description:
    "A tile showroom on the 100 Feet Road at Koyambedu, with a name that leads to the clay horses of Aiyanar.",
  intro: "A tile showroom on the 100 Feet Road at Koyambedu, Chennai.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the showroom", href: "tel:+917639667721" },
  places: ["Chennai and the sea", "West of the old city", "Koyambedu", "The showroom door"],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "A name with horses behind it",
      lead: "Ceramics are fired clay. The first word over the door has a link to fired clay too.",
      chapters: [
        {
          title: "Sastha",
          text: [
            "Sastha is another name for Aiyanar. Terracotta horses stand outside his temples, offered as mounts for his rounds at night.",
          ],
          picture: {
            name: "horses",
            alt: "A row of painted horse figures with bright heads in a museum display",
            caption: "Aiyanar horses at the Tropenmuseum, Amsterdam",
          },
        },
        {
          title: "Koyambedu",
          text: [
            "The quarter's name holds a horse as well. It is traced to horse, arrow and fence: in the story, Lava and Kusha penned Rama's horse inside a fence of arrows.",
          ],
        },
      ],
    },
    {
      as: "strip",
      id: "kiln",
      menu: "Two tiles",
      on: "deep",
      title: "One Tamil tile never sees a kiln",
      lead: "At Athangudi in Chettinad, floor tiles are cement, sand and colour, made one at a time.",
      chapters: [
        {
          title: "Cast on glass",
          text: [
            "Colour is poured on a sheet of glass and backed with cement and sand. The tile soaks for a day in water, then dries for a week.",
          ],
          picture: {
            name: "tile-making",
            alt: "Hands working beside a square mould holding a green and yellow pattern",
            caption: "Making a Chettinad tile by hand",
          },
        },
        {
          title: "Backed, not baked",
          text: [
            "Sand and cement make the back. A vitrified tile takes the opposite road, usually past 1,200 degrees in a kiln, until its body turns glassy.",
          ],
          picture: {
            name: "tile-colour",
            alt: "A person seated on a sandy floor filling a square tile mould, with stacked plates behind",
            caption: "Backing a tile in a Chettinad workshop",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "floor",
      menu: "Tiles",
      on: "paper",
      title: "For the floor, and up the wall",
      lead: "Two tile makers list Sastha Ceramics on their own dealer pages.",
      offers: [
        { name: "Floor tiles", detail: "For the part of the house everybody walks all over." },
        { name: "Wall tiles", detail: "Bathrooms and kitchens, where paint gives up first." },
        { name: "Kajaria", detail: "Its dealer page calls this an authorised showroom." },
        { name: "Somany", detail: "Listed on its dealer page at 30 and 31." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "From the door, by the arrows",
      lead: "Each arrow here points the true way, and none is part of a fence.",
      stops: [
        "Rohini Silver Screens",
        ["Koyambedu (station)", "Koyambedu station"],
        "Koyambedu Omni Bus Station",
        "Koyambedu Flower Market",
        ["Koyambedu Fruit and Vegetable Market", "Fruit market"],
        ["Chennai Mofussil Bus Terminus", "Bus terminus"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Bring your floor plan",
      lead: "30 and 31, Jawaharlal Nehru Road, the 100 Feet Road.",
      note: "Directories give other numbers. This page uses the map's, 76396 67721.",
    },
  ],
  ending: {
    as: "picture",
    line: "Start from the ground up",
    picture: {
      name: "flowers",
      alt: "Cardboard boxes of yellow, white and pink flowers standing against a wall",
      caption: "Flowers at the Koyambedu flower market",
    },
  },
  address: ["30 & 31 Jawaharlal Nehru Road (100 Feet Road)", "Koyambedu, Chennai 600107"],
  phone: { label: "76396 67721", href: "tel:+917639667721" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14286925101" },
    {
      label: "Kajaria's dealer page",
      href: "https://dealers.kajariaceramics.com/kajaria-tiles-in-tamil-nadu-chennai-koyambedu-79947/home",
    },
    {
      label: "Somany's dealer page",
      href: "https://dealers.somanyceramics.com/tiles-and-bathware/chennai/koyambedu/somany-ceramics-sastha-ceramics-in-koyambedu-chennai--4xwjUy/category/ceramic-tiles--759065ea-64ca-4baa-85b5-3d60d1af696a",
    },
    { label: "Wikipedia on Aiyanar", href: "https://en.wikipedia.org/wiki/Ayyanar" },
    { label: "Wikipedia on Koyambedu", href: "https://en.wikipedia.org/wiki/Koyambedu" },
    {
      label: "Benny Kuriakose on Athangudi tiles",
      href: "https://www.bennykuriakose.com/post/athangudi-tiles-and-chettinad-tiles-everything-you-want-to-know-about",
    },
    { label: "Wikipedia on vitrified tiles", href: "https://en.wikipedia.org/wiki/Vitrified_tile" },
  ],
};

export default story;
