import type { Story } from "@/story/story";

const story: Story = {
  theme: "spruce",
  photos: "natural",
  opening: "sill",
  name: ["Mahaa Ulagamatha", "Star Winner Seeds"],
  town: "East Veli Street, Madurai",
  title: "Mahaa Ulagamatha Star Winner Seeds, East Veli Street, Madurai",
  description:
    "A seed shop on East Veli Street, Madurai. Veli means outside, which is where a seed belongs.",
  intro: "A seed shop at 57/25 East Veli Street in Madurai.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "By its map listing, it opens {when} at {opens}.",
  },
  action: { label: "Call the seed shop", href: "tel:+914522632759" },
  places: [
    "Madurai and the country round it",
    "The city and the Vaigai",
    "Around East Veli Street",
    "The seed shop's door",
  ],
  sections: [
    {
      as: "beside",
      id: "street",
      menu: "The street",
      on: "paper",
      title: "A street called Outside",
      lead: "Veli is the Tamil word for outside, and for open space. It is a good address for something that wants sowing.",
      chapters: [
        {
          title: "Streets in rings",
          text: [
            "Old Madurai is laid out in four-sided rings around the Meenakshi temple. Aadi, Chithirai, Avani Moola and Masi are tied to months of the Tamil year.",
            "Then comes Veli, which is no month at all. It is the outside one.",
          ],
          picture: {
            name: "map-1906",
            alt: "Printed 1906 map of Madura with the close streets of the old town beside the river",
            caption: "The Madura municipality, mapped in 1906",
          },
        },
        {
          title: "A wall made into a road",
          text: [
            "A fort wall and a moat once went round the old town. In 1837 the British pulled the wall down and filled the moat, and new roads were laid with the rubble.",
            "Veli Street was one of them. Few shops can say their street used to be a fortification.",
          ],
        },
      ],
    },
    {
      as: "sheets",
      id: "name",
      menu: "The name",
      title: "A big name for a small thing",
      lead: "A seed can sit on a fingernail. The signboard has to fit a good deal more.",
      chapters: [
        {
          title: "Mother of the world",
          text: [
            "Ulagam is the world and matha is mother. Mahaa puts “great” in front, and Star Winner follows behind. No seed here can complain of low expectations.",
          ],
          picture: {
            name: "paddy-plate",
            alt: "Botanical plate of three rice plants with their roots and ears",
            caption: "Rice, drawn for a book of plants from the Philippines",
          },
        },
        {
          title: "Paddy next door",
          text: [
            "This corner of town is Nelpettai, and nel is the Tamil word for paddy. The map marks Nelpettai Market about ninety metres from the door.",
          ],
          picture: {
            name: "paddy-ears",
            alt: "Close view of ripening ears of rice among green leaves",
            caption: "Paddy in the ear",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Next season, sold in advance",
      lead: "One directory dates the shop to 1978. That is a lot of sowing seasons to have seen off.",
      offers: [
        { name: "Seeds", detail: "It is in the name, and the listing says a seed retailer." },
        {
          name: "Farm and garden trade",
          detail: "The map files it as an agrarian shop. Ask for what you mean to grow.",
        },
        {
          name: "A telephone",
          detail: "0452 2632759. Quicker than waiting to see what comes up.",
        },
        {
          name: "Monday to Saturday",
          detail: "Listings disagree about the hours, so ring before a long trip.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "What grows around the door",
      lead: "Each arrow points the true way from East Veli Street. None of these sprouted overnight.",
      stops: [
        "Nelpettai Market",
        "Yaanaikal",
        "Albert Victor Bridge",
        "Vilakkuthoon",
        "Pudhu Mandapam",
        ["Meenakshi Amman Temple", "Meenakshi Temple"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Where the rings end",
      lead: "57/25 East Veli Street, near the A V Bridge.",
      note: "Ring 0452 2632759 before setting out.",
    },
  ],
  ending: {
    as: "picture",
    line: "Now take it outside",
    picture: {
      name: "field-road",
      alt: "An earth road between green paddy fields towards coconut palms and hills",
      caption: "Paddy fields in Tirunelveli district",
    },
  },
  address: ["57/25 East Veli Street", "Madurai, Tamil Nadu 625001"],
  phone: { label: "0452 2632759", href: "tel:+914522632759" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4881626922" },
    {
      label: "Justdial's listing",
      href: "https://www.justdial.com/Madurai/Mahaa-Ulagamatha-Star-Winner-Seeds-Near-A-V-Bridge-Lakshmipuram/0452PX452-X452-110205201402-I4B9_BZDET",
    },
    { label: "Wikipedia on Madurai", href: "https://en.wikipedia.org/wiki/Madurai" },
    {
      label: "Wiktionary on veli",
      href: "https://en.wiktionary.org/wiki/%E0%AE%B5%E0%AF%86%E0%AE%B3%E0%AE%BF",
    },
    {
      label: "Wiktionary on nel",
      href: "https://en.wiktionary.org/wiki/%E0%AE%A8%E0%AF%86%E0%AE%B2%E0%AF%8D",
    },
    {
      label: "Wiktionary on ulagam",
      href: "https://en.wiktionary.org/wiki/%E0%AE%89%E0%AE%B2%E0%AE%95%E0%AE%AE%E0%AF%8D",
    },
    {
      label: "Wiktionary on matha",
      href: "https://en.wiktionary.org/wiki/%E0%AE%AE%E0%AE%BE%E0%AE%A4%E0%AE%BE",
    },
  ],
};

export default story;
