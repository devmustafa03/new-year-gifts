import type { Story } from "@/story/story";

const story: Story = {
  theme: "mustard",
  photos: "natural",
  opening: "window",
  name: ["Hare Krishna", "Associates"],
  town: "Vrindavan",
  title: "Hare Krishna Associates, estate agent in Vrindavan",
  description:
    "An estate agent by Bhaktivedanta Swami Marg in Vrindavan, the town whose name means a grove of tulsi.",
  intro: "An estate agent by Bhaktivedanta Swami Marg in Vrindavan.",
  action: { label: "Call the agent", href: "tel:+917500666697" },
  places: ["Braj and the Yamuna", "Vrindavan", "Around the Marg", "The agent's door"],
  sections: [
    {
      as: "beside",
      id: "grove",
      menu: "The grove",
      on: "paper",
      title: "An address in a forest",
      lead: "Vrinda is tulsi, the holy basil. Vana is a forest. An agent here deals in pieces of both words.",
      chapters: [
        {
          title: "First, the tulsi",
          text: [
            "The town takes its name from a plant small enough to grow by a doorstep, and from a whole grove of it.",
          ],
          picture: {
            name: "tulsi",
            alt: "A tall green flower spike of a tulsi plant above its leaves, against a dark background",
            caption: "Tulsi in flower",
          },
        },
        {
          title: "Then the temples among trees",
          text: [
            "In 1515 Chaitanya Mahaprabhu came looking for the lost places of Krishna's life. Temples followed. A painter from England later drew one, with plenty of green around it.",
          ],
          picture: {
            name: "daniell",
            alt: "Coloured print of tall temple towers standing among trees under a cloudy sky",
            caption: "Temples at Vrindavan, Thomas Daniell's print of 1795",
          },
        },
        {
          title: "Then the neighbours moved in",
          text: [
            "Over the last 250 years the forest has largely become town, and only small patches remain. Somebody has to know which door is which.",
          ],
          picture: {
            name: "sunset",
            alt: "An orange sunset behind trees and buildings, with lamps along a wall in front",
            caption: "Sunset over Vrindavan",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "agent",
      menu: "The agent",
      on: "deep",
      title: "Before you buy some grove",
      lead: "An estate agent stands between the person who has a key and the person who would like one.",
      offers: [
        {
          name: "Property",
          detail: "The firm is mapped as an estate agent, a short walk from the Marg.",
        },
        {
          name: "Bring your questions",
          detail: "Which lane, how far to walk, whose papers. Ask all three.",
        },
        {
          name: "See it standing there",
          detail: "A photograph cannot tell you how the street sounds.",
        },
        { name: "Three telephone numbers", detail: "75006 66697, 99274 35915 and 96275 72255." },
      ],
    },
    {
      as: "sheets",
      id: "road",
      title: "What the road nearby is called",
      lead: "It carries the name of Bhaktivedanta Swami, who founded ISKCON.",
      chapters: [
        {
          title: "Down the road",
          text: [
            "His white marble samadhi stands beside the Krishna-Balaram temple, which the map puts 419 metres from this address.",
          ],
          picture: {
            name: "samadhi",
            alt: "White marble domes and arches of a temple building lit up at night",
            caption: "Srila Prabhupada's samadhi, Vrindavan",
          },
        },
        {
          title: "Older red stone",
          text: [
            "The Madan Mohan temple, the one in the old print, still stands on its mound. Few addresses keep their looks so well.",
          ],
          picture: {
            name: "madan-mohan",
            alt: "Red stone temple towers on a walled mound with steps leading up",
            caption: "The Madan Mohan temple",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "paper",
      title: "Every arrow from the Marg",
      lead: "The first question about any address is what is near it. This one has answers.",
      stops: [
        "UCO Bank",
        ["Chaitanya Vihar Park 1", "Chaitanya Vihar park"],
        "Radha Rani hospital",
        "Prem Mandir",
        ["Krishna-Balaram Temple", "Krishna-Balaram temple"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Here is the spot in the grove",
      lead: "By Bhaktivedanta Swami Marg, Vrindavan 281121.",
      note: "Ring before setting out. The numbers are 75006 66697, 99274 35915 and 96275 72255.",
    },
  ],
  ending: { as: "roof", line: "May you find your address" },
  address: ["By Bhaktivedanta Swami Marg", "Vrindavan, Uttar Pradesh 281121"],
  phone: { label: "75006 66697", href: "tel:+917500666697" },
  sources: [
    { label: "The firm's map listing", href: "https://www.openstreetmap.org/node/2548668315" },
    { label: "Wikipedia on Vrindavan", href: "https://en.wikipedia.org/wiki/Vrindavan" },
    {
      label: "Wikimedia Commons on Daniell's print",
      href: "https://commons.wikimedia.org/wiki/File:Daniell_Hindu_temples.jpg",
    },
  ],
};

export default story;
