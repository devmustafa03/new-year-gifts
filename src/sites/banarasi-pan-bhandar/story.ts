import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "sill",
  name: ["Banarasi", "Pan Bhandar"],
  town: "Sindhu Farm Road, Delhi",
  title: "Banarasi Pan Bhandar, Sindhu Farm Road, Delhi",
  description:
    "A paan store on Sindhu Farm Road in Delhi, named for a city far downriver. How a leaf travels, turns red and earns its boxes.",
  intro: "A paan shop on Sindhu Farm Road in Delhi, not far from the Agra Canal.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919718058463" },
  places: ["South Delhi and the Yamuna", "Around the Agra Canal", "Meethapur", "Sindhu Farm Road"],
  sections: [
    {
      as: "sheets",
      id: "name",
      menu: "The name",
      title: "Banaras, care of Delhi",
      lead: "Banarasi means of Banaras. Bhandar means a store. The middle word is the leaf.",
      chapters: [
        {
          title: "A leaf takes the train",
          text: [
            "Not every leaf in a Banaras paan grew up there. Growers in Nawada, in Bihar, send their Magahi leaves to the city by train.",
          ],
          picture: {
            name: "betel-garden",
            alt: "Betel vines with heart shaped leaves climbing thin poles under a thatched roof",
            caption: "A betel garden in Malda district, West Bengal",
          },
        },
        {
          title: "The city of the name",
          text: [
            "In the Varanasi market the leaves change hands by the dholi, a bundle of two hundred. Then the city does what it does and they come out famous.",
          ],
          picture: {
            name: "banaras-river",
            alt: "Crowded stone steps and pink buildings beside a river with boats",
            caption: "The Ganga at Varanasi",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "box",
      menu: "The box",
      on: "deep",
      title: "A leaf that got its own silver",
      text: "This betel box was made around 1800 in Hyderabad or Bidar, in bidri work. It now lives in a museum in Los Angeles. Your paan need not travel so far.",
      picture: {
        name: "bidri-box",
        alt: "A round black lidded box inlaid with silver flowers, seen from above",
        caption: "A betel box in the Los Angeles County Museum of Art",
      },
    },
    {
      as: "ledger",
      id: "fold",
      menu: "The fold",
      on: "paper",
      title: "What goes inside the fold",
      lead: "A paan usually holds some of these. Ask at the counter what goes into this one.",
      offers: [
        { name: "The betel leaf", detail: "The wrapper, and the reason for the whole parcel." },
        { name: "Slaked lime", detail: "A dab. It has a colourful job to do." },
        {
          name: "Areca nut",
          detail: "“It makes the mouth exceedingly red,” wrote Pigafetta in 1521.",
        },
        { name: "The sweet extras", detail: "Coconut, dates or saffron, depending on the recipe." },
        { name: "The spices", detail: "Cardamom and cloves. Small, and not at all shy." },
      ],
    },
    {
      as: "lit",
      id: "canal",
      on: "deep",
      title: "The neighbour goes to Agra",
      text: "The map puts the Agra Canal about 700 metres away. Opened in 1874, it leaves the Yamuna at Okhla. It once carried boats, and now it waters fields.",
      picture: {
        name: "canal-1875",
        alt: "Old sepia photograph of a long row of stone piers across water beside a bare bank",
        caption: "The entrance of the Agra Canal, photographed before 1875",
      },
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "Seven to eleven, every day",
      lead: "A3 Sindhu Farm Road, Delhi. The hours are the ones on its map listing.",
      note: "Coming from far? Ring 97180 58463 first.",
    },
  ],
  ending: { as: "roof", line: "No train needed" },
  address: ["A3 Sindhu Farm Road", "Delhi 110044"],
  phone: { label: "97180 58463", href: "tel:+919718058463" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/6334759086" },
    { label: "Wikipedia on Magahi paan", href: "https://en.wikipedia.org/wiki/Magahi_Paan" },
    {
      label: "30 Stades on Bihar's leaf",
      href: "https://30stades.com/2021/02/03/how-bihar-gi-tagged-magahi-paan-losing-to-calcutta-desi-varieties-banarasi-betel-quid-vine/",
    },
    { label: "Wikipedia on paan", href: "https://en.wikipedia.org/wiki/Betel_nut_chewing" },
    { label: "Wikipedia on the Agra Canal", href: "https://en.wikipedia.org/wiki/Agra_Canal" },
  ],
};

export default story;
