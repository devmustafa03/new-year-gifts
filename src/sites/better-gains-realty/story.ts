import type { Story } from "@/story/story";

const story: Story = {
  theme: "spruce",
  photos: "natural",
  opening: "window",
  name: ["Better Gains", "Realty"],
  town: "Sushant Lok, Gurugram",
  title: "Better Gains Realty, estate agent in Sushant Lok 1, Gurugram",
  description:
    "An estate agent at Sushant Shopping Arcade, Gurugram. Gain is a word with an old farming streak, in a city that began as a village.",
  intro: "An estate agent at Sushant Shopping Arcade in Sushant Lok 1, Gurugram.",
  action: { label: "Call the agent", href: "tel:+919810015383" },
  places: [
    "Gurugram and its surroundings",
    "Across the city",
    "Around Sushant Lok",
    "Sushant Shopping Arcade",
  ],
  sections: [
    {
      as: "sheets",
      id: "word",
      menu: "The word",
      title: "Gain has mud on its boots",
      lead: "Part of the word came through French, where it once covered working the land.",
      chapters: [
        {
          title: "First, plough",
          text: [
            "Old French had a verb, gaaignier. It meant to till, to earn and to win. Middle French gain still counted cultivation among its senses.",
          ],
          picture: {
            name: "plough",
            alt: "Painting of a man in a red turban ploughing behind a white bullock and a brown one",
            caption: "Ploughing, from an Indian album of miniatures, 1870",
          },
        },
        {
          title: "A village for a teacher",
          text: [
            "The Mahabharata tells of Yudhishthira giving this land to his teacher, Drona. Gurugram is read as the village of the guru.",
          ],
          picture: {
            name: "mustard",
            alt: "A field of yellow mustard flowers in front of dark green trees",
            caption: "A mustard field in flower, in India",
          },
        },
        {
          title: "Then the village grew",
          text: [
            "Maruti's car plant began production in 1983, and DLF bought land in large tracts. The 2011 census counted 876,969 people.",
          ],
          picture: {
            name: "sector-47",
            alt: "Houses, trees and tall blocks under a cloudy orange evening sky",
            caption: "Sector 47, Gurugram, at dusk",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "office",
      menu: "The office",
      on: "paper",
      title: "Property, one floor down",
      lead: "For a trade that deals in ground, the map puts this office neatly below it.",
      offers: [
        {
          name: "Estate agent",
          detail: "Property is the business. Ring and say what ground you have in mind.",
        },
        {
          name: "Unit F1",
          detail: "Sushant Shopping Arcade, Sushant Lok 1, on the level below the street.",
        },
        {
          name: "Wheelchairs",
          detail: "The map marks the office as accessible by wheelchair.",
        },
        {
          name: "98100 15383",
          detail: "Shorter than the walk round the arcade looking for F1.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "What stands on this ground",
      lead: "The map marks a dozen places to eat within fifty metres, and then some. Lunch is handled.",
      stops: [
        "Max Hospital",
        "Dhyaan Vatika",
        ["The Palms Town & Country Club", "The Palms Club"],
        ["Police Station Sushant Lok", "Police station"],
        ["Millennium City Centre Gurugram Metro Station Gate #4", "City Centre metro"],
        "Marriott Courtyard",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Break ground at F1",
      lead: "Unit F1, Sushant Shopping Arcade, Sushant Lok 1.",
      note: "No opening hours are listed, so ring 98100 15383 before setting out.",
    },
  ],
  ending: {
    as: "picture",
    line: "Good ground to you",
    picture: {
      name: "aravalli",
      alt: "A small orange sun over dark trees and hills standing in fog",
      caption: "Winter sunrise in the Aravalli hills",
    },
  },
  address: ["Unit F1, Sushant Shopping Arcade", "Sushant Lok 1, Gurugram 122009"],
  phone: { label: "98100 15383", href: "tel:+919810015383" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12091690471" },
    { label: "Wiktionary on gain", href: "https://en.wiktionary.org/wiki/gain" },
    {
      label: "Wikipedia on Gurugram district",
      href: "https://en.wikipedia.org/wiki/Gurugram_district",
    },
    { label: "Wikipedia on Gurugram", href: "https://en.wikipedia.org/wiki/Gurgaon" },
  ],
};

export default story;
