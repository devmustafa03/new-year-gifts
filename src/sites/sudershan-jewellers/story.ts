import type { Story } from "@/story/story";

const story: Story = {
  theme: "oxblood",
  photos: "natural",
  opening: "sill",
  name: ["Sudershan", "Jewellers"],
  town: "Laxmi Nagar, Delhi",
  title: "Sudershan Jewellers, V3S East Center, Laxmi Nagar",
  description:
    "A jeweller on the first floor of V3S East Center on Vikas Marg in Delhi. Sudarshan means good to look at, so here is a page for looking closely.",
  intro: "A jeweller on the first floor of V3S East Center, on Vikas Marg in Laxmi Nagar.",
  action: { label: "Call the jeweller", href: "tel:+911143081190" },
  places: [
    "Delhi and the Yamuna",
    "East of the river",
    "Around Vikas Marg",
    "The jeweller's building",
  ],
  sections: [
    {
      as: "lit",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "Good to look at",
      text: "Sudarshan joins the Sanskrit for good and for sight. It is also the name of Vishnu's discus. For a jeweller, it sets the bar politely high.",
      picture: {
        name: "jaipur-pendant",
        alt: "A diamond-shaped gold pendant with red flowers and green leaves on a white ground",
        caption: "Made by Ghuma Singh of Jaipur, 1879. Now in Los Angeles",
      },
    },
    {
      as: "beside",
      id: "look",
      menu: "Long looks",
      on: "deep",
      title: "Things that reward a second look",
      lead: "Two pieces from collections far from Vikas Marg, where looking is all there is to do.",
      chapters: [
        {
          title: "A bird with something to hold",
          text: [
            "This turban ornament was made in Jaipur in the 19th century, in gold, enamel and gemstones. The bird carries the heavy part in its beak and does not complain.",
          ],
          picture: {
            name: "turban-bird",
            alt: "An ornament shaped as a green enamelled bird with a cluster of pink stones hanging from its beak",
            caption: "Turban ornament, Honolulu Museum of Art",
          },
        },
        {
          title: "A nose ring with a crowd on it",
          text: [
            "Gold, pearls and jadau work, from 19th century India. Whoever wore it had no trouble being noticed.",
          ],
          picture: {
            name: "nose-ring",
            alt: "A large round nose ring thickly strung with pearls and set with red and green stones",
            caption: "A 19th century nose ring, from a collection",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "stone",
      on: "paper",
      title: "Gold gets looked at on stone",
      text: "Rub gold on a touchstone and it leaves a streak, to compare with streaks of known purity. Hindi calls the stone kasauti, and uses the same word for a test of any kind.",
      picture: {
        name: "black-stone",
        alt: "A rough dark grey stone crossed by thin white veins",
        caption: "Lydite from Saxony, a kind of stone used for touchstones",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "Up one floor",
      lead: "Places to eat crowd around this building. Jewellery keeps longer.",
      offers: [
        { name: "Jewellery", detail: "The trade on the sign, and the reason for the stairs." },
        { name: "First floor", detail: "F-57 and 58, V3S East Center." },
        { name: "By the metro", detail: "Nirman Vihar station is a short walk along Vikas Marg." },
        { name: "A telephone", detail: "011 4308 1190. Ring to ask before setting out." },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Come and have a look",
      lead: "F-57-58, First Floor, V3S East Center, Vikas Marg.",
      note: "Hours are not listed here. Ring 011 4308 1190 first.",
    },
  ],
  ending: { as: "roof", line: "Worth a look" },
  address: ["F-57-58, First Floor, V3S East Center", "Vikas Marg, Laxmi Nagar, Delhi 110092"],
  phone: { label: "011 4308 1190", href: "tel:+911143081190" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11212071468" },
    {
      label: "Wiktionary on sudarshana",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B8%E0%A5%81%E0%A4%A6%E0%A4%B0%E0%A5%8D%E0%A4%B6%E0%A4%A8",
    },
    {
      label: "Wiktionary on kasauti",
      href: "https://en.wiktionary.org/wiki/%E0%A4%95%E0%A4%B8%E0%A5%8C%E0%A4%9F%E0%A5%80",
    },
    {
      label: "Wikipedia on the touchstone",
      href: "https://en.wikipedia.org/wiki/Touchstone_(assaying_tool)",
    },
    {
      label: "Wikipedia on Nirman Vihar station",
      href: "https://en.wikipedia.org/wiki/Nirman_Vihar_metro_station",
    },
  ],
};

export default story;
