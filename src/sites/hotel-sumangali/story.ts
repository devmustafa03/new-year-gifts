import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "sill",
  name: ["Hotel", "Sumangali"],
  town: "Kovalam, Kerala",
  title: "Hotel Sumangali, by Lighthouse Beach in Kovalam",
  description:
    "A hotel on Beach Road, Kovalam, with a name that speaks of good fortune and a lighthouse for a neighbour.",
  intro: "A hotel on Beach Road in Kovalam, a short walk from Lighthouse Beach.",
  action: { label: "Call the hotel", href: "tel:+919447555382" },
  places: ["The coast of south Kerala", "Kovalam and Vizhinjam", "The bays", "The hotel's door"],
  sections: [
    {
      as: "lit",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "A lucky name to sleep under",
      text: "A sumangali is a lucky, fortunate woman. The word starts with su, good, and carries on to mangala, auspicious. A hotel could hang worse over its door.",
      picture: {
        name: "palms",
        alt: "Tall coconut palms in front of the sea and a rocky headland",
        caption: "Palms above the sea at Kovalam",
      },
    },
    {
      as: "sheets",
      id: "light",
      menu: "The light",
      title: "The beach is named for a lamp",
      lead: "Kovalam is said to mean a coconut grove. Its southern beach took its name from something taller.",
      chapters: [
        {
          title: "The tower on the hill",
          text: [
            "Vizhinjam Lighthouse stands 36 metres tall on Kurumkal hill, and Lighthouse Beach is named after it. From the hotel it is about 440 metres, south south east.",
          ],
          picture: {
            name: "lighthouse",
            alt: "A red and white lighthouse on a wooded headland above breaking waves, under a grey sky",
            caption: "The lighthouse on a monsoon morning",
          },
        },
        {
          title: "Working since 1972",
          text: [
            "It wears red and white bands, so nobody mistakes it by day. The palms have tried to compete and lost.",
          ],
          picture: {
            name: "tower",
            alt: "A tall red and white banded lighthouse seen from below, beside palm leaves",
            caption: "Vizhinjam Lighthouse",
          },
        },
        {
          title: "Every fifteen seconds",
          text: [
            "After dark it gives one white flash every fifteen seconds. Count along from the sand. It is very reliable company.",
          ],
          picture: {
            name: "evening",
            alt: "People at the water's edge in the evening, with the lighthouse on the headland beyond",
            caption: "Evening on Lighthouse Beach",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "stay",
      menu: "The stay",
      on: "paper",
      title: "Your share of the fortune",
      lead: "A bed on Beach Road, with the sea doing the talking nearby.",
      offers: [
        {
          name: "A place to stay",
          detail: "A hotel at 1/857 Beach Road, Kovalam.",
        },
        {
          name: "The beach close by",
          detail: "The map puts Lighthouse Beach about 135 metres from the door.",
        },
        {
          name: "Wireless internet",
          detail: "Marked on its map listing. For sending home pictures of the lighthouse.",
        },
        {
          name: "A telephone",
          detail: "94475 55382. Ask about a room before you set out.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from the door",
      lead: "Each arrow points the true way, with the distance as the map measures it.",
      stops: [
        "Lighthouse Beach",
        "Kovalam Surf Club",
        "German Bakery",
        "Kovalam Poets Monument",
        "Aavuthura Devi Temple",
        "Pranavam Yoga Shala",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Follow the light, then this map",
      lead: "1/857 Beach Road, Kovalam.",
      note: "Ring before you come, and ask where a car should set you down.",
    },
  ],
  ending: {
    as: "picture",
    line: "Good fortune on your way",
    picture: {
      name: "bay",
      alt: "A curved bay with surf, sand and a row of buildings, seen from above palm trees",
      caption: "Kovalam seen from the lighthouse",
    },
  },
  address: ["1/857 Beach Road", "Kovalam, Kerala 695527"],
  phone: { label: "94475 55382", href: "tel:+919447555382" },
  sources: [
    { label: "The hotel's map listing", href: "https://www.openstreetmap.org/node/4946616396" },
    {
      label: "Yappe's listing of the hotel",
      href: "https://yappe.in/kerala/kovalam/hotel-sumangali/22567",
    },
    { label: "Wikipedia on Kovalam", href: "https://en.wikipedia.org/wiki/Kovalam" },
    {
      label: "Wikipedia on Vizhinjam Lighthouse",
      href: "https://en.wikipedia.org/wiki/Vizhinjam_Lighthouse",
    },
    {
      label: "Alar dictionary on sumangala",
      href: "https://alar.ink/dictionary/kannada/english/%E0%B2%B8%E0%B3%81%E0%B2%AE%E0%B2%82%E0%B2%97%E0%B2%B2",
    },
    {
      label: "Wisdom Library on sumangali",
      href: "https://www.wisdomlib.org/definition/sumangali",
    },
    {
      label: "Wiktionary on mangala",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AE%E0%A4%99%E0%A5%8D%E0%A4%97%E0%A4%B2",
    },
  ],
};

export default story;
