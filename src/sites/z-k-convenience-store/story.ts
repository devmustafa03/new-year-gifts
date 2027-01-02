import type { Story } from "@/story/story";

const story: Story = {
  theme: "quarry",
  photos: "natural",
  opening: "banner",
  name: ["Z.K Convenience", "Store"],
  town: "Raichur",
  title: "Z.K Convenience Store on Hyderabad Road, Raichur",
  description:
    "A store on Hyderabad Road in Raichur, listed as delivering to homes, in a town that carved a picture of one very large delivery.",
  intro: "A store on Hyderabad Road in Raichur, listed as delivering to homes.",
  light: {
    open: "Open until {until}, {left} from now, by its map listing.",
    closed: "Shut just now. Opens {when} at {opens}, by its map listing.",
  },
  action: { label: "Call the store", href: "tel:+919482103854" },
  places: [
    "Raichur and the fields around it",
    "The north of Raichur",
    "Along Hyderabad Road",
    "The store's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "stone",
      menu: "The stone",
      on: "deep",
      title: "A heavy delivery",
      lead: "One item, no bag. It is a single stone about thirteen metres long, and it is still at the address.",
      chapters: [
        {
          title: "The order",
          text: [
            "The stone is an inscription, 42 feet long and 3 feet high, dated 1294. It records the building of Raichur fort for Gore Gangaya Reddi, minister of Queen Rudramma of Warangal.",
            "The words are Telugu, written in Kannada script.",
          ],
          picture: {
            name: "wall-tower",
            alt: "A round tower of large dressed stone blocks with bushes growing over its top",
            caption: "A tower on the southern wall of Raichur fort",
          },
        },
        {
          title: "The transport",
          text: [
            "Nearby, a carving shows how it came from the quarry: on a cart with solid wheels, behind a long team of buffaloes.",
            "Men drive the animals and others push at the wheels with levers. Nobody offered a delivery slot.",
          ],
          picture: {
            name: "buffalo",
            alt: "A water buffalo standing in dry grass and looking straight ahead",
            caption: "A water buffalo at Balamuri in Coorg, not on duty",
          },
        },
        {
          title: "Still there",
          text: [
            "The stone is set in the fort's inner wall, and can still be seen near the bus stand. The store is about three kilometres north of the fort.",
          ],
          picture: {
            name: "fort-rocks",
            alt: "Stone walls and a square tower built on top of huge rounded rocks",
            caption: "Raichur fort on its rocks",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "store",
      menu: "The store",
      on: "field",
      title: "Lighter loads, no buffaloes",
      lead: "What the listings say about the store, which is easier to carry than the above.",
      offers: [
        { name: "Home delivery", detail: "Listed by a directory. Ring to ask how far it goes." },
        { name: "Convenience store", detail: "On the map as a supermarket." },
        {
          name: "Every day",
          detail: "Eight in the morning to half past nine at night on the map.",
        },
        { name: "Shops 3 and 4", detail: "On Hyderabad Road, near RIMS." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Nearby",
      on: "paper",
      title: "Which way to haul",
      lead: "Every arrow points the true way from the store's door.",
      stops: [
        "Canara Bank",
        ["Raichur Institute of Medical Sciences", "RIMS college"],
        "State Bank of India",
        ["Rajiv Gandhi Memorial Hospital", "Rajiv Gandhi Hospital"],
        "Raichur Fort",
        ["Raichur (station)", "Raichur station"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      title: "Seven days, no quarry",
      lead: "3 & 4, Hyderabad Road, near RIMS, Raichur.",
      note: "Hours are from the map listing. Ring first on 94821 03854. A directory also gives 95356 58226.",
    },
  ],
  ending: {
    as: "picture",
    line: "Safely delivered",
    picture: {
      name: "boulders",
      alt: "Large rounded boulders balanced one on another above green bushes",
      caption: "Rocks at Raichur. Not for delivery",
    },
  },
  address: ["3 & 4, Hyderabad Road", "Raichur, Karnataka 584102"],
  phone: { label: "94821 03854", href: "tel:+919482103854" },
  sources: [
    {
      label: "Raichur district on its history",
      href: "https://raichur.nic.in/en/history/",
    },
    {
      label: "Archaeological report of the Nizam's Dominions",
      href: "https://ia800407.us.archive.org/30/items/in.ernet.dli.2015.95414/2015.95414.Annual-Report-Of-The-Archaeological-Department-Of-This-Exalted-Highness-The-Nizams-Dominions_text.pdf",
    },
    {
      label: "Justdial listings",
      href: "https://www.justdial.com/Raichur/Supermarkets-in-Azad-Nagar-Raichur/nct-10463784",
    },
    { label: "The store's map listing", href: "https://www.openstreetmap.org/node/4540031391" },
  ],
};

export default story;
