import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "panel",
  name: ["Shree", "Traders"],
  town: "Sri Vijaya Puram (Port Blair)",
  title: "Shree Traders, hardware by VIP Road in Port Blair",
  description:
    "A hardware shop across VIP Road from the airport runway in Sri Vijaya Puram, Port Blair, on islands where building material comes by sea.",
  intro: "A hardware shop across VIP Road from the airport in Sri Vijaya Puram (Port Blair).",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+918001239999" },
  places: [
    "South Andaman and its seas",
    "The town and its runway",
    "Beside the runway",
    "The shop's door",
  ],
  sections: [
    {
      as: "beside",
      id: "far",
      menu: "The distance",
      on: "paper",
      title: "Planes out front, nails by sea",
      lead: "The runway starts the imagination. The heavy things mostly take the boat.",
      chapters: [
        {
          title: "Across the road",
          text: [
            "The centre line of the airport runway is about 150 metres from this door. The runway is more than three kilometres long. Nobody here needs telling when a flight is in.",
          ],
          picture: {
            name: "runway",
            alt: "A grey runway running into the distance between green trees and buildings under a cloudy sky",
            caption: "The Port Blair runway, seen from Joggers Park",
          },
        },
        {
          title: "Over the water",
          text: [
            "Construction materials for the islands are shipped from Chennai, port officials there say. Travel guides put the voyage at about three days.",
            "In a straight line Visakhapatnam is about 1,220 kilometres off, Kolkata 1,300 and Chennai 1,360. Myanmar's Great Coco Island is about 280. The nearest foreign beach wins easily.",
          ],
        },
      ],
    },
    {
      as: "sheets",
      id: "wood",
      menu: "The timber",
      on: "deep",
      title: "Wood skipped the boat",
      lead: "Not every building part crosses the sea. Five kilometres north, on Chatham Island, there is a saw mill.",
      chapters: [
        {
          title: "Sawing since 1883",
          text: [
            "Chatham Saw Mill was set up to supply timber for building, here and in Britain. It is still state owned.",
          ],
          picture: {
            name: "timber",
            alt: "Stacks of sawn planks and offcuts in front of long sheds with green and red walls",
            caption: "Timber at the Government Saw Mill, Chatham",
          },
        },
        {
          title: "Logs on rails",
          text: ["Wood is heavy, and the mill has its own narrow track for it."],
          picture: {
            name: "mill-track",
            alt: "A narrow rail track running between piles of squared timber under palm trees",
            caption: "A track in the saw mill yard",
          },
        },
        {
          title: "Retired staff",
          text: [
            "A small red engine stands in the yard with a notice beside it. The mill has a timber museum too, for wood that made it into history.",
          ],
          picture: {
            name: "mill-engine",
            alt: "A small red rail engine displayed on a strip of track, with stacked planks behind it",
            caption: "An old engine at the saw mill",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "For what arrives, and what rusts",
      lead: "It rains on about 132 days a year here, some 3,113 millimetres of it. Metal takes that personally.",
      offers: [
        {
          name: "Hardware",
          detail: "The listing says hardware and leaves it there. No long speeches.",
        },
        {
          name: "Early starts",
          detail: "From 7.30, Monday to Saturday. Before the first leak gets ideas.",
        },
        {
          name: "Until seven",
          detail: "The door is listed open till 19:00. Sunday is for admiring your repairs.",
        },
        { name: "80012 39999", detail: "Ring with the size. It beats bringing the whole door." },
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      title: "Land right here",
      on: "deep",
      lead: "Just off VIP Road, across from the airport.",
      note: "These are the listed hours. Coming from far? Ring 80012 39999 first.",
    },
  ],
  ending: { as: "roof", line: "No boat needed from here" },
  address: ["By VIP Road, across from the airport", "Sri Vijaya Puram (Port Blair) 744101"],
  phone: { label: "80012 39999", href: "tel:+918001239999" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4629363289" },
    { label: "Wikipedia on Port Blair", href: "https://en.wikipedia.org/wiki/Port_Blair" },
    {
      label: "Nicobar Times on cargo from Chennai",
      href: "https://nicobartimes.com/local-news/andaman-journalists-visit-chennai-port-briefed-on-cargo-and-passenger-connectivity-with-islands/",
    },
    {
      label: "Tropical Andamans on the ship",
      href: "https://tropicalandamans.com/blog/chennai-to-andaman-ship/",
    },
    {
      label: "Wikipedia on Chatham Saw Mill",
      href: "https://en.wikipedia.org/wiki/Chatham_Saw_Mill",
    },
    { label: "Wikipedia on the Coco Islands", href: "https://en.wikipedia.org/wiki/Coco_Islands" },
  ],
};

export default story;
