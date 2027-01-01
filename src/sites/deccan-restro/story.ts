import type { Story } from "@/story/story";

const story: Story = {
  theme: "carmine",
  photos: "natural",
  opening: "panel",
  name: ["Deccan", "Restro"],
  town: "City Station Road, Udaipur",
  title: "Deccan Restro, a restaurant on City Station Road, Udaipur",
  description:
    "A restaurant at 48 City Station Road, Udaipur, named for the south, a short way from Udaipol and the city railway station.",
  intro: "A restaurant at 48 City Station Road in Udaipur.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Closed now. Opens {when} at {opens}, by its map listing.",
  },
  action: { label: "Call the restaurant", href: "tel:+919772778880" },
  places: ["Udaipur and its lakes", "The old city", "Near Udaipol", "The restaurant's door"],
  sections: [
    {
      as: "sheets",
      id: "south",
      menu: "The south",
      on: "paper",
      title: "A name that points south",
      lead: "Deccan comes from dakshina, Sanskrit for south. In Udaipur you can eat at the word without packing a bag.",
      chapters: [
        {
          title: "A whole tableland",
          text: [
            "The Deccan is the high ground of the peninsula. It runs from the Satpura and Vindhya ranges down to the Nilgiri Hills, with the Ghats on either side.",
          ],
          picture: {
            name: "rajgad",
            alt: "Flat-topped hills and a distant fort in dry season light",
            caption: "Rajgad fort seen from Pabe Ghat, Maharashtra",
          },
        },
        {
          title: "Built in layers",
          text: [
            "Much of its north-west is basalt, poured out as lava about 66 million years ago. The rocks are called the Deccan Traps. Nobody gets caught in them.",
          ],
          picture: {
            name: "traps",
            alt: "Stepped basalt hills above dry fields and trees",
            caption: "The Deccan Traps",
          },
        },
        {
          title: "Forts on top",
          text: [
            "A country of flat heights suits a fort. Daulatabad, in Maharashtra, was drawn with riders passing below and the rock towering over them.",
          ],
          picture: {
            name: "daulatabad",
            alt: "Old print of a steep fortified hill with a tall tower and riders below",
            caption: "Daulatabad fort in the Deccan, printed in 1847",
          },
        },
      ],
    },
    {
      as: "beside",
      id: "train",
      menu: "The train",
      on: "deep",
      title: "The real one is down the road",
      lead: "For anyone the name sends travelling, Udaipur City station is about a kilometre south. Good start.",
      chapters: [
        {
          title: "Once a week",
          text: [
            "Train 19667 leaves Udaipur City for Mysuru and calls at Pune on the way. Pune sits on the western edge of the Deccan.",
          ],
          picture: {
            name: "platform",
            alt: "A train standing at a covered platform with a yellow station sign",
            caption: "A platform at Udaipur City station",
          },
        },
        {
          title: "Or stay for the meal",
          text: ["It is a much shorter walk to number 48, and no berth to book."],
          picture: {
            name: "station",
            alt: "Station buildings and tracks seen from above with hills behind",
            caption: "Udaipur City station and the hills beyond",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "ground",
      title: "South by name, handy by hours",
      lead: "Going by the map listing, the day here is a long one.",
      offers: [
        { name: "From half past nine", detail: "For a late breakfast or a very early lunch." },
        { name: "Until half past eleven", detail: "Dinner can run late. So can trains." },
        { name: "Every day", detail: "Monday gets the same hours as Sunday." },
        { name: "A phone call away", detail: "97727 78880, to ask what is cooking." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Which way from the table",
      lead: "Every arrow points the true way from the door. The Deccan is the long way down.",
      stops: [
        "Udaipol",
        "Udaipur Bus Stand",
        ["Suraj Pol (Sun Gate)", "Suraj Pol"],
        ["Vintage and Classic Car Collection", "Vintage car collection"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Alight at number 48",
      lead: "48 City Station Road, near Udaipol.",
      note: "Ring ahead on 97727 78880 if you are coming far.",
    },
  ],
  ending: { as: "roof", line: "South is served" },
  address: ["48 City Station Road", "Udaipur, Rajasthan 313001"],
  phone: { label: "97727 78880", href: "tel:+919772778880" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4983407722" },
    {
      label: "Wikipedia on the Deccan",
      href: "https://en.wikipedia.org/wiki/Deccan_Plateau",
    },
    { label: "Wikipedia on Pune", href: "https://en.wikipedia.org/wiki/Pune" },
    {
      label: "Wikipedia on the Mysuru train",
      href: "https://en.wikipedia.org/wiki/Udaipur_City%E2%80%93Mysuru_Palace_Queen_Humsafar_Express",
    },
  ],
};

export default story;
