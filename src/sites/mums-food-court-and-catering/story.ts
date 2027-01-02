import type { Story } from "@/story/story";

const story: Story = {
  theme: "carmine",
  photos: "natural",
  opening: "sill",
  name: ["Mums Food Court", "& Catering"],
  town: "Valiyaparambu, Thrissur",
  title: "Mums food court & catering on the Annamanada Ashtamichira Road",
  description:
    "Arab and Asian cooking and catering on the Annamanada Ashtamichira Road in Valiyaparambu, a place whose name makes room.",
  intro: "A restaurant and caterer on the Annamanada to Ashtamichira road, in Valiyaparambu.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call Mums", href: "tel:+917025674256" },
  places: [
    "Thrissur district",
    "Between the two villages",
    "Valiyaparambu",
    "The door on the road",
  ],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "A caterer's kind of address",
      lead: "Valiyaparambu comes apart into two Malayalam words. Both are useful when a crowd is coming.",
      chapters: [
        {
          title: "Valiya means big",
          text: [
            "It is the everyday word for large, and for grown up, and sometimes for great. A caterer can use all three.",
          ],
          picture: {
            name: "river-reflection",
            alt: "A wide still river reflecting clouds, with thick green trees on both banks",
            caption: "The Chalakudy River from Vettukadavu Bridge",
          },
        },
        {
          title: "Parambu means compound",
          text: [
            "A compound is a plot of ground, the sort with room for one more row of chairs. Put the words together and it reads as the big compound.",
          ],
          picture: {
            name: "river-bend",
            alt: "A broad river curving between green banks under a pale sky",
            caption: "The Chalakudy River",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "deep",
      title: "Eat here, or have it catered",
      lead: "The map listing names two styles of cooking, and the shop's own name does the rest.",
      offers: [
        { name: "Arab cooking", detail: "Listed by the map. Ask what is on today." },
        { name: "Asian cooking", detail: "A large continent. Ask which part turned up." },
        { name: "Food court", detail: "On the Annamanada Ashtamichira Road." },
        { name: "Catering", detail: "Ring ahead. Crowds are easier with notice." },
      ],
    },
    {
      as: "lit",
      id: "pepper",
      on: "paper",
      title: "Food has always travelled",
      text: "The ancient port of Muziris, on this coast, shipped out black pepper. Ships also brought cargoes in from Arabia.",
      picture: {
        name: "pepper",
        alt: "A hanging spike of green peppercorns among large leaves against a tree trunk",
        caption: "Green pepper on the vine",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from the counter",
      lead: "Each arrow points the true way from the door. The river is under two kilometres off.",
      stops: [
        "Bhavana Bakery",
        ["Annamanada Bus Terminal", "Bus terminal"],
        "Fish Market",
        "Pulikkadavu Bridge",
        ["Annamanada mahadeva temple", "Mahadeva temple"],
        "Chalakudy River",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Eleven to eleven",
      lead: "Every day by the map listing, on the Annamanada Ashtamichira Road.",
      note: "Bringing a party, or wanting one fed elsewhere? Ring first: 70256 74256.",
    },
  ],
  ending: { as: "roof", line: "There's room in the name" },
  address: ["Annamanada Ashtamichira Road", "Valiyaparambu, Kerala 680741"],
  phone: { label: "70256 74256", href: "tel:+917025674256" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4614381293" },
    {
      label: "Wiktionary on valiya",
      href: "https://en.wiktionary.org/wiki/%E0%B4%B5%E0%B4%B2%E0%B4%BF%E0%B4%AF",
    },
    {
      label: "Wikipedia on parambu",
      href: "https://en.wikipedia.org/wiki/Cheraman_Parambu",
    },
    { label: "Wikipedia on Muziris", href: "https://en.wikipedia.org/wiki/Muziris" },
  ],
};

export default story;
