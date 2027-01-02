import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "window",
  name: ["Image", "Exposure"],
  town: "Sevoke Road, Siliguri",
  title: "Image Exposure, a photo shop on Sevoke Road in Siliguri",
  description:
    "A photo shop on Sevoke Road, Siliguri, about 300 metres from where Kangchenjunga was once caught in 1/522 of a second.",
  intro: "A photo shop on Sevoke Road in Siliguri.",
  action: { label: "Call the photo shop", href: "tel:+919749570342" },
  places: [
    "Siliguri below the hills",
    "The city from above",
    "Around Sevoke Road",
    "The photo shop's door",
  ],
  sections: [
    {
      as: "beside",
      id: "morning",
      menu: "The view",
      on: "paper",
      title: "A mountain in 1/522 of a second",
      lead: "That is how long a phone let the light in, about 300 metres from this door, and caught something far off.",
      chapters: [
        {
          title: "Find the mountain",
          text: [
            "21 August 2024, 6:16 in the morning. Zoom in right of the middle, just above the blue hills, on a very small patch of white. Take your time. The camera didn’t.",
          ],
          picture: {
            name: "august-morning",
            alt: "Rooftops and trees of a city, long blue hills behind them and a tiny patch of snow beyond",
            caption: "Early August morning in Siliguri",
          },
        },
        {
          title: "The speck, closer",
          text: [
            "Kangchenjunga stands 8,586 metres high, the third highest mountain in the world, and about 110 kilometres from Sevoke Road. One reading of its name is “the five treasures of the high snow”.",
          ],
          picture: {
            name: "kangchenjunga",
            alt: "A long range of snow peaks under a deep blue sky, with small clouds below",
            caption: "Kangchenjunga, seen from Sikkim",
          },
        },
        {
          title: "Meanwhile, on the corner",
          text: [
            "The Lions Clock Tower keeps time a short walk away. It deals in hours and minutes and leaves the fractions of a second to others.",
          ],
          picture: {
            name: "clock-tower",
            alt: "A tall golden clock tower with a red roof in the middle of a busy road junction",
            caption: "The Lions Clock Tower",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The shop",
      on: "deep",
      title: "Drawing with light",
      lead: "That is what the parts of the word photography mean. On Sevoke Road there is a shop for it.",
      offers: [
        { name: "A photo shop", detail: "Listed on the map as Image Exposure, on Sevoke Road." },
        {
          name: "On the ground floor",
          detail: "The map puts it at street level, so look at eye height.",
        },
        { name: "Cash or UPI", detail: "By its map listing. Leave the card in your pocket." },
        { name: "A number to ring", detail: "97495 70342. Ask before you set out." },
      ],
    },
    {
      as: "sheets",
      id: "road",
      menu: "The road",
      title: "Follow the road's name",
      lead: "Sevoke is a town near Siliguri, on the bank of the Teesta. The road shares its name.",
      chapters: [
        {
          title: "Where the hills close in",
          text: ["The Teesta comes down between steep green sides. Bring more than one exposure."],
          picture: {
            name: "teesta",
            alt: "A brown river winding down a deep valley between forested hills",
            caption: "The Teesta, with hills of Sikkim on the left",
          },
        },
        {
          title: "The tiger bridge",
          text: [
            "At Sevoke the Coronation Bridge crosses the Teesta in one arch. It was finished in 1941, and people call it Baghpool, the tiger bridge.",
          ],
          picture: {
            name: "coronation-bridge",
            alt: "A white arched bridge across a wide river between forested slopes in mist",
            caption: "Coronation Bridge at Sevoke",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Closer than the mountain",
      lead: "Each arrow points the true way from the door. None of these needs a clear morning.",
      stops: [
        "Lions Clock Tower",
        ["COFFEE HOUSE", "Coffee House"],
        "Domino's",
        ["Gurudwara Sri Guru Singh Sabha", "Gurudwara Singh Sabha"],
        ["Sanjeevani Neuro and Multispeciality Hospital", "Sanjeevani Hospital"],
        "Surya Sen Park",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come into focus",
      lead: "On Sevoke Road, Siliguri 734001.",
      note: "No hours are listed, so ring 97495 70342 before setting out.",
    },
  ],
  ending: { as: "roof", line: "Watch for a clear morning" },
  address: ["Sevoke Road", "Siliguri, West Bengal 734001"],
  phone: { label: "97495 70342", href: "tel:+919749570342" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13269888594" },
    {
      label: "The August morning picture",
      href: "https://commons.wikimedia.org/wiki/File:Early_August_morning_in_Siliguri.jpg",
    },
    { label: "Wikipedia on Kangchenjunga", href: "https://en.wikipedia.org/wiki/Kangchenjunga" },
    { label: "Wikipedia on Sevoke", href: "https://en.wikipedia.org/wiki/Sevoke" },
    {
      label: "Wikipedia on the Coronation Bridge",
      href: "https://en.wikipedia.org/wiki/Coronation_Bridge",
    },
    { label: "Wiktionary on photography", href: "https://en.wiktionary.org/wiki/photography" },
  ],
};

export default story;
