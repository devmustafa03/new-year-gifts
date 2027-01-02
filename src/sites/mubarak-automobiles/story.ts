import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "sill",
  name: ["Mubarak", "Automobiles"],
  town: "Vandiperiyar, Idukki",
  title: "Mubarak Automobiles, vehicle repair at Vandiperiyar",
  description:
    "A repair workshop on the Kollam-Theni highway at Vandiperiyar, with a good wish for a name and the big river next door.",
  intro: "A vehicle repair workshop on the Kollam-Theni highway at Vandiperiyar.",
  light: { open: "By its map listing, open day and night." },
  action: { label: "Call the workshop", href: "tel:+919446522116" },
  places: [
    "The Idukki hills",
    "Vandiperiyar on the Periyar",
    "The town by the bridges",
    "The workshop's door",
  ],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "The name wishes you well",
      lead: "Mubarak means blessed. Not many workshops greet a car before they have looked at it.",
      chapters: [
        {
          title: "An old good word",
          text: [
            "It is Arabic, from a root that has to do with blessing, and it means blessed or fortunate. It travelled through Persian into Hindi and Urdu, and into everyday greetings.",
          ],
          picture: {
            name: "tea-hill",
            alt: "A hill covered in rows of bright green tea bushes with trees along the top",
            caption: "A tea plantation near Vandiperiyar",
          },
        },
        {
          title: "Said at New Year",
          text: [
            "Naya saal mubarak is Happy New Year in Hindi. Eid Mubarak wishes a blessed feast. This name needs no particular date.",
          ],
          picture: {
            name: "tea-road",
            alt: "Tea bushes and trees climbing a green hillside under a pale sky",
            caption: "Tea in Periyar, Idukki district",
          },
        },
      ],
    },
    {
      as: "sheets",
      id: "town",
      menu: "The town",
      on: "deep",
      title: "The town begins with a vehicle",
      lead: "Say Vandiperiyar slowly and there are two words in it that a workshop can use.",
      chapters: [
        {
          title: "Vandi",
          text: [
            "In Malayalam a vandi is a vehicle. It is a good first half for a town with a repair shop in it.",
            "The highway through town runs from Kollam by way of Kottayam and on past Theni. Plenty of vandi have somewhere to be.",
          ],
          picture: {
            name: "ghat-road",
            alt: "A paved road bending past green bushes with blue hills behind",
            caption: "A ghat road in Idukki",
          },
        },
        {
          title: "Periyar",
          text: [
            "The name of the river means big river. It is Kerala's longest, about 244 kilometres, and it runs right through this town.",
          ],
          picture: {
            name: "river",
            alt: "A wide rocky river with shallow water and tea covered hills beyond",
            caption: "The Periyar at Vandiperiyar",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "work",
      menu: "The work",
      on: "paper",
      title: "Blessings, and also repairs",
      lead: "A good wish is a fine start. A vehicle usually wants somebody to open the bonnet as well.",
      offers: [
        {
          name: "Vehicle repair",
          detail: "The trade the map lists it under. The wish comes with the name.",
        },
        {
          name: "Day and night",
          detail: "By its map listing. Breakdowns are not known for picking office hours.",
        },
        {
          name: "On the highway",
          detail: "Kollam-Theni Highway, Vandiperiyar. A handy place for a noise to start.",
        },
        {
          name: "A telephone first",
          detail: "94465 22116. Describe the noise. Imitations are welcome at your own risk.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from the workshop",
      lead: "Each arrow points the true way from the door.",
      stops: [
        ["Vandiperiyar Old Bridge", "The old bridge"],
        ["Vandiperiyar (bus_station)", "Bus station"],
        ["Community Health Centre Vandiperyar", "Health centre"],
        ["Panchayath Library", "Panchayat library"],
        ["Police Station ,Vandipeiyar", "Police station"],
        ["State Bank of India", "State Bank of India"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Bring the vandi here",
      lead: "Kollam-Theni Highway, Vandiperiyar, Idukki 685533.",
      note: "Coming from far, or at a very late hour? Ring 94465 22116 before setting out.",
    },
  ],
  ending: {
    as: "picture",
    line: "Go well. Mubarak.",
    picture: {
      name: "mist",
      alt: "A narrow road leading into thick mist past dim trees",
      caption: "The way to the Periyar Tiger Reserve, in fog",
    },
  },
  address: ["Kollam-Theni Highway", "Vandiperiyar, Idukki 685533"],
  phone: { label: "94465 22116", href: "tel:+919446522116" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4163653091" },
    {
      label: "Wiktionary on the Arabic word",
      href: "https://en.wiktionary.org/wiki/%D9%85%D8%A8%D8%A7%D8%B1%D9%83",
    },
    {
      label: "Wiktionary on the New Year greeting",
      href: "https://en.wiktionary.org/wiki/%E0%A4%A8%E0%A4%AF%E0%A4%BE_%E0%A4%B8%E0%A4%BE%E0%A4%B2_%E0%A4%AE%E0%A5%81%E0%A4%AC%E0%A4%BE%E0%A4%B0%E0%A4%95",
    },
    { label: "Wikipedia on Eid Mubarak", href: "https://en.wikipedia.org/wiki/Eid_Mubarak" },
    {
      label: "Wiktionary on vandi",
      href: "https://en.wiktionary.org/wiki/%E0%B4%B5%E0%B4%A3%E0%B5%8D%E0%B4%9F%E0%B4%BF",
    },
    { label: "Wikipedia on the Periyar", href: "https://en.wikipedia.org/wiki/Periyar_(river)" },
    { label: "Wikipedia on Vandiperiyar", href: "https://en.wikipedia.org/wiki/Vandiperiyar" },
    {
      label: "Wikipedia on the highway",
      href: "https://en.wikipedia.org/wiki/National_Highway_183_(India)",
    },
  ],
};

export default story;
