import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "window",
  name: ["House", "of Veg"],
  town: "Erandwane, Pune",
  title: "House of Veg, a vegetarian restaurant in Erandwane, Pune",
  description:
    "A pure vegetarian restaurant in the Lighthouse building near Mhatre Bridge, Pune, a long way from any ship.",
  intro: "A pure vegetarian restaurant in the Lighthouse building, near Mhatre Bridge in Pune.",
  action: { label: "Call the restaurant", href: "tel:+918698987877" },
  places: ["Pune and its rivers", "Along the Mutha", "By Mhatre Bridge", "House of Veg"],
  sections: [
    {
      as: "lit",
      id: "light",
      menu: "The light",
      on: "deep",
      title: "A lighthouse with no sea",
      text: "Lighthouses are for people coming in hungry from a long way off. This one stands inland, beside a river with no shipping to speak of, and what it guides you to is dinner.",
      picture: {
        name: "lighthouse",
        alt: "A white stone lighthouse tower with a red lantern top against a deep blue sky",
        caption: "Anjanvel lighthouse at Guhagar, where there is a sea",
      },
    },
    {
      as: "beside",
      id: "cargo",
      on: "paper",
      title: "Still, ships did help the kitchen",
      lead: "Three things an Indian kitchen would hate to lose began on the far side of the world, in the Americas.",
      chapters: [
        {
          title: "Tomato",
          text: ["A newcomer from the New World that now behaves as if it founded the gravy."],
          picture: {
            name: "tomato",
            alt: "Old coloured plate of a tomato plant with a ribbed red fruit, whole and cut",
            caption: "A ribbed tomato, drawn for a French book of 1828",
          },
        },
        {
          title: "Potato",
          text: ["Also from over there. It has since agreed to go into nearly anything."],
          picture: {
            name: "potato",
            alt: "Old French wall chart of a potato plant with its tubers, flowers and fruit",
            caption: "The potato, on a French school chart",
          },
        },
        {
          title: "Chilli",
          text: [
            "The Portuguese brought it from Mexico in the sixteenth century. Nobody has asked for it to be sent back.",
          ],
          picture: {
            name: "chilli",
            alt: "Watercolour of a chilli plant with long red fruit and green leaves",
            caption: "A chilli plant in watercolour",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "field",
      title: "Everything ashore is vegetarian",
      lead: "North Indian and Continental cooking, among others, and not a fish in the harbour.",
      offers: [
        { name: "Paneer", detail: "The crew's favourite, by the look of any vegetarian table." },
        { name: "Tandoori roti", detail: "Out of the clay oven. Tear while warm." },
        { name: "Potato soup", detail: "The traveller from the Americas, in a bowl." },
        { name: "Brownies and cheesecake", detail: "Listed among the desserts. Leave room." },
        { name: "Cold coffee", detail: "For a hot afternoon on dry land." },
      ],
    },
    {
      as: "row",
      id: "ashore",
      menu: "Ashore",
      on: "paper",
      title: "Landmarks for sailors on foot",
      stops: [
        {
          picture: {
            name: "river",
            alt: "A narrow river channel between green banks under a blue sky",
          },
          name: "The Mutha from Mhatre Bridge",
          away: "670 m north",
        },
        {
          picture: {
            name: "kalagram",
            alt: "A lit arched gateway with a tiled roof at night",
          },
          name: "Deshpande Kalagram",
          away: "600 m south-east",
        },
        {
          picture: {
            name: "okayama",
            alt: "A garden pond with a fountain, lawns and a bamboo fence",
          },
          name: "Pune-Okayama garden",
          away: "770 m south",
        },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Drop anchor here",
      lead: "Lighthouse, Raja Mantri Path, near Mhatre Bridge.",
      note: "Listings disagree about the opening hours, so ring first on 86989 87877.",
    },
  ],
  ending: { as: "roof", line: "Safely into port" },
  address: ["Lighthouse by Skyi, Raja Mantri Path", "Erandwane, Pune 411052"],
  phone: { label: "86989 87877", href: "tel:+918698987877" },
  sources: [
    {
      label: "The restaurant's map listing",
      href: "https://www.openstreetmap.org/node/10731595751",
    },
    { label: "Restaurant Guru listing", href: "https://restaurant-guru.in/House-Of-Veg-Pune" },
    { label: "Wikipedia on Indian cuisine", href: "https://en.wikipedia.org/wiki/Indian_cuisine" },
  ],
};

export default story;
