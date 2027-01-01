import type { Story } from "@/story/story";

const story: Story = {
  theme: "tangerine",
  photos: "natural",
  opening: "panel",
  name: ["Royal tea shope", "hot & cool"],
  town: "Kondotty",
  title: "Royal tea shope hot & cool, on the highway in Kondotty",
  description:
    "A tea shop on the Calicut-Malappuram-Palakkad Highway in Kondotty, open round the clock by its listing. Here is its name, read one word at a time.",
  intro: "A tea shop on the Calicut-Malappuram-Palakkad Highway in Kondotty.",
  light: { open: "Open now, and by its listing at every other hour too." },
  action: { label: "Call the shop", href: "tel:+917560981895" },
  places: ["Around Kondotty", "Kondotty and the runway", "Along the highway", "The shop's door"],
  sections: [
    {
      as: "poster",
      id: "sign",
      menu: "The name",
      on: "deep",
      title: "The name does the ordering",
      lead: "Two temperatures, no closing time.",
      offers: [
        { name: "Hot", detail: "For the drive that started too early." },
        { name: "& cool", detail: "For the one that ran into noon." },
        { name: "All day", detail: "The listing says 24 hours, seven days." },
        { name: "All night", detail: "Same listing, same answer." },
      ],
    },
    {
      as: "beside",
      id: "hot",
      menu: "Hot",
      on: "paper",
      title: "Hot came a long way",
      lead: "Ask for chaya and you are using an old travelling word.",
      chapters: [
        {
          title: "The leaf",
          text: [
            "Every cup starts with this plant, Camellia sinensis. It makes very little fuss for something that keeps so many people awake.",
          ],
          picture: {
            name: "tea-plate",
            alt: "Coloured botanical plate of a tea branch with white flowers and seeds",
            caption: "The tea plant, from a German book of medicinal plants, 1890",
          },
        },
        {
          title: "The word",
          text: [
            "Malayalam took chaya from Hindi, Hindi took it from Persian, and Persian had it from the Chinese cha. It arrived still hot.",
          ],
          picture: {
            name: "china-1665",
            alt: "Old engraving of people picking leaves from tall tea bushes below a mountain",
            caption: "Tea picking in China, as a Dutch book showed it in 1665",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "cool",
      menu: "Cool",
      on: "deep",
      title: "Cool once came by ship",
      text: "In 1833 a ship called the Tuscany sailed from America to Calcutta with ice. About a hundred tons arrived. Kondotty can now get something cool without waiting for Boston.",
      picture: {
        name: "ice-lift",
        alt: "Old photograph of workers floating blocks of ice to a lift beside an ice house",
        caption: "Ice harvesting in America, where such cargo began",
      },
    },
    {
      as: "sheets",
      id: "town",
      title: "Company for a long cup",
      chapters: [
        {
          title: "A poet was born here",
          text: [
            "Moyinkutty Vaidyar, born in 1852, is one of the best known poets of Mappila songs. One of his works is about a war between rats. A memorial stands at his birthplace.",
          ],
          picture: {
            name: "vaidyar",
            alt: "A long two-storey building with a tiled roof beside a road",
            caption: "The Moyinkutty Vaidyar memorial, Kondotty",
          },
        },
        {
          title: "Flights to meet",
          text: [
            "The Calicut airport is about three kilometres from town. Anyone going to meet a flight has a good reason to stop for tea.",
          ],
          picture: {
            name: "airport-night",
            alt: "Passenger aircraft parked on a wet apron lit at night",
            caption: "Night at the Calicut airport",
          },
        },
        {
          title: "And the road goes by",
          text: [
            "The highway ties Kozhikode to Malappuram and Palakkad, straight through Kondotty. Traffic has three places to be. You may have a seat.",
          ],
          picture: {
            name: "highway",
            alt: "A town road with cars, autorickshaws and shopfronts",
            caption: "A road in Kondotty, 2015",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Finished your cup?",
      lead: "Each arrow points the true way from the shop's door.",
      stops: [
        ["post office", "Post office"],
        ["kondotty police station", "Police station"],
        ["Relief hospital", "Relief Hospital"],
        ["kalpaka theatre", "Kalpaka theatre"],
        ["Kondotty Bus Stand", "Bus stand"],
        ["Kavita theatre", "Kavita theatre"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Pull over here",
      lead: "1444, Calicut-Malappuram-Palakkad Highway, Kondotty.",
      note: "Coming specially, and it is very late? Ring 75609 81895 first.",
    },
  ],
  ending: { as: "roof", line: "Hot or cool?" },
  address: ["1444 Calicut-Malappuram-Palakkad Highway", "Kondotty, Kerala 673638"],
  phone: { label: "75609 81895", href: "tel:+917560981895" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13699083202" },
    {
      label: "Wiktionary on chaya",
      href: "https://en.wiktionary.org/wiki/%E0%B4%9A%E0%B4%BE%E0%B4%AF",
    },
    { label: "Wikipedia on the ice trade", href: "https://en.wikipedia.org/wiki/Ice_trade" },
    {
      label: "Wikipedia on Moyinkutty Vaidyar",
      href: "https://en.wikipedia.org/wiki/Moyinkutty_Vaidyar",
    },
    { label: "Wikipedia on Kondotty", href: "https://en.wikipedia.org/wiki/Kondotty" },
    {
      label: "Wikipedia on Calicut airport",
      href: "https://en.wikipedia.org/wiki/Calicut_International_Airport",
    },
  ],
};

export default story;
