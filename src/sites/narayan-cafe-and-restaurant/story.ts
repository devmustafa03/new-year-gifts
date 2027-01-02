import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "sill",
  name: ["Narayan", "Café"],
  town: "Mahadev Chowk, Pushkar",
  title: "Narayan Café & Restaurant at Mahadev Chowk, Pushkar",
  description:
    "A cafe and restaurant at Mahadev Chowk in Pushkar, listed as open from half past six. Its name and its town both lead back to water.",
  intro: "A cafe at Mahadev Chowk in Pushkar, listed as open from half past six.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the café", href: "tel:+919983052502" },
  places: [
    "Pushkar and the Aravalli ridges",
    "The town round its lake",
    "North of the lake",
    "The café's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "water",
      menu: "The name",
      on: "paper",
      title: "A name that rests on water",
      lead: "The cafe may simply be named after somebody. The name itself has a fine place to sit.",
      chapters: [
        {
          title: "Narayan",
          text: [
            "It is a man's first name and a name of Vishnu. An old reading takes it apart: the waters are nara, and they were his first resting place.",
          ],
          picture: {
            name: "resting-on-water",
            alt: "Painting of Vishnu reclining on a many-headed serpent on the waters, with Lakshmi at his feet",
            caption: "Vishnu at rest on the waters, painted by M. V. Dhurandhar",
          },
        },
        {
          title: "Pushkar",
          text: [
            "The town's name means a blue lotus in Sanskrit. Tradition says Brahma let one fall, and where it came down there was a lake.",
          ],
          picture: {
            name: "lotus",
            alt: "A pink lotus flower in bloom",
            caption: "A lotus. The town is named for a blue one",
          },
        },
        {
          title: "Down to the lake",
          text: [
            "Fifty-two bathing ghats ring the water. From Mahadev Chowk the lake is a few minutes on foot, which is about one digestion long.",
          ],
          picture: {
            name: "lake-morning",
            alt: "Still lake water, a stone walkway lined with birds and posts, hills behind",
            caption: "Pushkar Lake",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "deep",
      title: "The fruit salad has a following",
      lead: "What visitors write home about, from their own reviews. Ask what is on today.",
      offers: [
        {
          name: "Fruit salad",
          detail: "With muesli, curd, coconut and honey. It gets mentioned more than once.",
        },
        { name: "Pancakes", detail: "Honey has been known to get involved." },
        { name: "Parathas", detail: "For anyone who thinks breakfast should put up a fight." },
        { name: "Masala chai", detail: "The usual argument for sitting a little longer." },
        { name: "Fresh juices", detail: "Fruit, with the chewing already done." },
      ],
    },
    {
      as: "lit",
      id: "roses",
      on: "paper",
      title: "Meanwhile, out in the fields",
      text: "Pushkar grows roses ten months of the year, and hardest as March turns to April. The petals become rose water and gulkand, a sweet rose preserve.",
      picture: {
        name: "rose-petals",
        alt: "Hands sorting a heap of pink rose petals spread on a cloth",
        caption: "Sorting rose petals",
      },
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      title: "Every arrow from the chowk",
      lead: "Each one points the true way from the door, with the distance as the map has it.",
      stops: [
        ["महादेव मंदिर", "Mahadev Temple"],
        ["Pushkar Bazar Post Office", "Post office"],
        "Varaha Ghat",
        "Varaha Temple",
        "Old Rangji Temple",
        "Pushkar Lake",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Early is allowed",
      lead: "Mahadev Chowk, on Main Market Road. Listed as open every day.",
      note: "Hours are from the cafe's public listings, so ring 99830 52502 before a long walk. Maps may spell it Nayaran.",
    },
  ],
  ending: {
    as: "picture",
    line: "Come and rest a while",
    picture: {
      name: "town-from-hill",
      alt: "Pushkar's white and pale buildings spread around a lake, seen from high up",
      caption: "Pushkar from the hill of the Savitri temple",
    },
  },
  address: ["Mahadev Chowk, Main Market Road", "Pushkar, Rajasthan 305022"],
  phone: { label: "99830 52502", href: "tel:+919983052502" },
  sources: [
    { label: "The cafe's map listing", href: "https://www.openstreetmap.org/node/5421642422" },
    {
      label: "Wanderlog on the cafe",
      href: "https://wanderlog.com/place/details/1522046/narayan-restaurant--cafe",
    },
    {
      label: "Restaurant Guru on the cafe",
      href: "https://restaurant-guru.in/Narayan-Retaurant-and-Cafe-Pushkar",
    },
    { label: "Wikipedia on Narayana", href: "https://en.wikipedia.org/wiki/Narayana" },
    { label: "Wikipedia on Pushkar", href: "https://en.wikipedia.org/wiki/Pushkar" },
    { label: "Wikipedia on Pushkar Lake", href: "https://en.wikipedia.org/wiki/Pushkar_Lake" },
    {
      label: "A study of Pushkar's rose growers",
      href: "https://ijrar.org/papers/IJRAR2001849.pdf",
    },
  ],
};

export default story;
