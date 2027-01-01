import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  photos: "natural",
  opening: "banner",
  name: ["Sharavanaa's", "Delight"],
  town: "Palakollu",
  title: "Sharavanaa's Delight, a family kitchen in Palakollu",
  description:
    "A family kitchen by the Srinivasa theatre and the bus stand in Palakollu, a town whose names keep coming back to milk.",
  intro: "Sharavanaa's Delight is a family kitchen by the Srinivasa theatre in Palakollu.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}, by its map listing.",
  },
  action: { label: "Call the kitchen", href: "tel:+916262565677" },
  places: ["Palakollu and its fields", "The town", "Around the bus stand", "The kitchen's door"],
  sections: [
    {
      as: "beside",
      id: "milk",
      menu: "Milk town",
      on: "paper",
      title: "A kitchen in the town of milk",
      lead: "Pala means of milk in Telugu. The town has also gone by Ksheerapuri, and ksheera is milk again.",
      chapters: [
        {
          title: "A lake of it",
          text: [
            "The temple's own story tells of Upamanyu, a devotee. Shiva struck the ground for him and milk poured out. The pool gave Palakolanu, a lake of milk.",
          ],
          picture: {
            name: "paddy",
            alt: "A wide green paddy field with young plants in front and trees and houses far off",
            caption: "Paddy at Pinakadem, West Godavari",
          },
        },
        {
          title: "Ksheerarama",
          text: [
            "One of the five Pancharama temples of Shiva stands about two hundred metres from the kitchen. Its lingam is described as milky white.",
          ],
          picture: {
            name: "gopuram",
            alt: "A tall pale temple tower at the end of a street with shops, motorcycles and people walking",
            caption: "The temple tower from the street, Palakollu",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "deep",
      title: "What comes to the table",
      lead: "Dishes that listings and diners name. Ask what is cooking today.",
      offers: [
        {
          name: "Biryani",
          detail: "Chicken dum biryani turns up in diners' reviews.",
        },
        {
          name: "Paneer and naan",
          detail: "Paneer is made from milk. In this town, what else would you expect?",
        },
        {
          name: "Soup",
          detail: "Veg manchow has been ordered and written about.",
        },
        {
          name: "Baby corn manchurian",
          detail: "Small corn, dressed for a big occasion.",
        },
        {
          name: "Fried rice",
          detail: "For the one at the table who always orders fried rice.",
        },
      ],
    },
    {
      as: "lit",
      id: "family",
      on: "field",
      title: "Look up on the way",
      text: "The tower of Ksheerarama stands over the neighbourhood. A family coming to eat can see it first and talk about supper second.",
      picture: {
        name: "temple",
        alt: "A carved temple tower with red flags seen past leafy branches and a metal roof with orange bunting",
        caption: "The tower of Ksheerarama",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Off the bus and straight to supper",
      lead: "Each arrow points the true way from the door.",
      stops: [
        ["APSRTC Bus Station ,  Palakollu", "Palakollu bus station"],
        ["Palakol Municipal Park", "Municipal Park"],
        ["Ksheera Ramalingeswara Swamy Temple", "Ksheerarama temple"],
        ["DNR -Dasari Narayana Rao Bridge", "Dasari Narayana Rao Bridge"],
        ["State Bank of India", "State Bank of India"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Lunch to late supper",
      lead: "Srinivasa Theatre, Main Road, Palakollu.",
      note: "Hours are from the map listing, so ring +91 62625 65677 before a late visit.",
    },
  ],
  ending: { as: "roof", line: "Room at the family table" },
  address: ["Srinivasa Theatre, Main Road", "Palakollu, Andhra Pradesh 534260"],
  phone: { label: "62625 65677", href: "tel:+916262565677" },
  sources: [
    { label: "The kitchen's map listing", href: "https://www.openstreetmap.org/node/11383252243" },
    {
      label: "Restaurant Guru's listing",
      href: "https://restaurant-guru.in/SHARAVANAAs-DELIGHT-Palakollu",
    },
    { label: "Zomato's listings", href: "https://www.zomato.com/palakollu/fine-dining" },
    { label: "Wikipedia on Palakollu", href: "https://en.wikipedia.org/wiki/Palakollu" },
    { label: "Wikipedia on Ksheerarama", href: "https://en.wikipedia.org/wiki/Ksheerarama" },
    {
      label: "The temple legend, retold",
      href: "https://sanathanadharma.substack.com/p/palakollu-ksheerarama-temple",
    },
    {
      label: "Wiktionary on the Telugu word",
      href: "https://en.wiktionary.org/wiki/%E0%B0%AA%E0%B0%BE%E0%B0%B2%E0%B1%81",
    },
  ],
};

export default story;
