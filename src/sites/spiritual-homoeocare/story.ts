import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  photos: "natural",
  opening: "window",
  name: ["Spiritual", "Homoeocare"],
  town: "Katol Road, Nagpur",
  title: "Spiritual Homoeocare, homoeopathy on Katol Road, Nagpur",
  description:
    "A homoeopathy clinic on Katol Road in Nagpur with two sittings a day, Monday to Saturday, and a long pause between them.",
  intro: "A homoeopathy clinic on Katol Road in Nagpur, with mornings and evenings.",
  light: {
    open: "Open until {until}, {left} from now, by its map listing.",
    closed: "Shut just now. Opens {when} at {opens}, by its map listing.",
  },
  action: { label: "Call the clinic", href: "tel:+919052556085" },
  places: [
    "Nagpur and its green patches",
    "North-west Nagpur",
    "Along Katol Road",
    "The clinic's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "day",
      menu: "The day",
      title: "A day in two halves",
      lead: "Monday to Saturday the clinic opens, shuts for four hours and opens again.",
      chapters: [
        {
          title: "Half past ten",
          text: ["The morning sitting begins on Katol Road and runs until half past one."],
          picture: {
            name: "katol-road",
            alt: "A tarred road between trees and scrub under a cloudy sky, with a rider far off",
            caption: "The Nagpur to Katol road",
          },
        },
        {
          title: "The long pause",
          text: [
            "From half past one the door rests. A May afternoon in Nagpur averages a high of 43 degrees, so find some shade.",
          ],
          picture: {
            name: "footpath",
            alt: "A red paved footpath under a row of trees, with a white fence beside it",
            caption: "A footpath on Walker's Road, Nagpur",
          },
        },
        {
          title: "Half past five",
          text: ["The evening sitting starts and goes on until nine. Sunday has a morning only."],
          picture: {
            name: "futala",
            alt: "A low sun in a pale sky over a lake with a dark line of trees",
            caption: "Futala Lake, Nagpur",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "clinic",
      menu: "The clinic",
      on: "paper",
      title: "Before you set out",
      lead: "A few things worth knowing, so that the trip is not spent reading a shut door.",
      offers: [
        {
          name: "Homoeopathy",
          detail: "The map lists the clinic under Dr. Tripti A. Harsh.",
        },
        {
          name: "Mornings",
          detail: "10:30 to 1:30, Monday to Saturday. On Sunday it is 11 to 1:30.",
        },
        {
          name: "Evenings",
          detail: "5:30 to 9, Monday to Saturday. Sunday evening is nobody's.",
        },
        {
          name: "A telephone",
          detail: "90525 56085. Quicker than finding out at two o'clock.",
        },
      ],
    },
    {
      as: "signpost",
      id: "pause",
      menu: "The pause",
      on: "deep",
      title: "Turned up at two? No matter",
      lead: "The map has ideas for the wait. Every arrow points the true way from the door.",
      stops: [
        "Tandoori Villa",
        ["Pivli Nadi", "The Pivli river"],
        "Amrut Chai",
        "All About Coffee",
        ["DInshaw's Ice Cream shop", "Dinshaw's ice cream"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "The week, with its gaps",
      lead: "On Katol Road, which runs on to Katol and its orange country.",
      note: "These are the hours on the map listing. Ring 90525 56085 before a special trip.",
    },
  ],
  ending: { as: "wall", line: "Back after the pause" },
  address: ["Katol Road", "Nagpur, Maharashtra 440013"],
  phone: { label: "90525 56085", href: "tel:+919052556085" },
  sources: [
    { label: "The clinic's map listing", href: "https://www.openstreetmap.org/node/11575936034" },
    { label: "Wikipedia on Nagpur", href: "https://en.wikipedia.org/wiki/Nagpur" },
    { label: "Wikipedia on Katol", href: "https://en.wikipedia.org/wiki/Katol" },
  ],
};

export default story;
