import type { Story } from "@/story/story";

const story: Story = {
  theme: "quarry",
  photos: "natural",
  opening: "banner",
  name: ["CC Kurian and", "Sons"],
  town: "Perumpuzha, Ranni",
  title: "CC Kurian and Sons, hardware at Perumpuzha in Ranni",
  description:
    "A hardware shop at Perumpuzha in Ranni, where the year brings more than two and a half metres of rain and a roof is a serious matter.",
  intro: "A hardware shop at Perumpuzha in Ranni.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+918056183008" },
  places: ["The Ranni hills and the Pamba", "Ranni", "Perumpuzha", "The shop's door"],
  sections: [
    {
      as: "beside",
      id: "rain",
      menu: "The rain",
      on: "paper",
      title: "Bring a good roof",
      lead: "Ranni gets about 2.7 metres of rain in a year. That is well over anybody's head.",
      chapters: [
        {
          title: "June means it",
          text: [
            "June is the wettest month, with 482 millimetres, and July is close behind. January manages 21, and is presumably when people go up ladders.",
          ],
          picture: {
            name: "rain",
            alt: "Heavy rain falling past leafy branches over green water",
            caption: "Monsoon rain in Kerala",
          },
        },
        {
          title: "A river on both sides",
          text: [
            "The town stands on both banks of the Pamba. Water comes from above and also goes past.",
          ],
          picture: {
            name: "river",
            alt: "A broad brown river between wooded banks under a heavy sky",
            caption: "The Pamba from the new bridge at Ranni",
          },
        },
        {
          title: "Read the quarter's name",
          text: [
            "Peru is a Malayalam word for big, and puzha means river. Read Perumpuzha that way and the address is a weather warning.",
          ],
          picture: {
            name: "market",
            alt: "Vehicles parked on a wet street before buildings on a rainy evening",
            caption: "Ranni market on a rainy evening",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "stock",
      menu: "The goods",
      on: "field",
      title: "What stands up to it",
      lead: "As the trade directories list it. Ring to ask what is in today.",
      offers: [
        { name: "Roofing sheets" },
        { name: "Stainless steel" },
        { name: "Truss work" },
        { name: "Fencing work" },
        { name: "Crusher parts" },
      ],
    },
    {
      as: "lit",
      id: "dry",
      on: "deep",
      title: "Umbrellas help only so far",
      text: "An umbrella covers one person, sometimes two who are very friendly. For a whole house, the town needs people who deal in roofing.",
      picture: {
        name: "bridge",
        alt: "People under umbrellas walking away across a wet footbridge in the rain",
        caption: "Crossing a bridge in the rain, Kerala",
      },
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "paper",
      title: "The queen's neighbours",
      lead: "Ranni is said to take its name from a word for queen. Here is what surrounds this corner of the court.",
      stops: [
        "Ranni Bus stand",
        ["Ranni Post Office", "Post office"],
        ["Taluk Headquarters Hospital M C C M, Ranni", "Taluk Hospital"],
        ["M S Higher Secondary School Ranni", "M S School"],
        ["Police Station, Ranni", "Police station"],
        ["The village union library", "Village Union Library"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Come between showers",
      lead: "453 Perumpuzha, Ranni.",
      note: "Hours from the map listing. Another list closes earlier, so ring first: 80561 83008.",
    },
  ],
  ending: { as: "roof", line: "Keep it dry" },
  address: ["453 Perumpuzha", "Ranni, Kerala 689672"],
  phone: { label: "80561 83008", href: "tel:+918056183008" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14006278601" },
    {
      label: "IndiaOnline's trade listing",
      href: "https://www.indiaonline.in/kochi/business/cc-kurian-and-sons-22209",
    },
    { label: "Wikipedia on Ranni", href: "https://en.wikipedia.org/wiki/Ranni,_Kerala" },
    {
      label: "Wiktionary on peru",
      href: "https://en.wiktionary.org/wiki/%E0%B4%AA%E0%B5%86%E0%B4%B0%E0%B5%81",
    },
    {
      label: "Wiktionary on puzha",
      href: "https://en.wiktionary.org/wiki/%E0%B4%AA%E0%B5%81%E0%B4%B4",
    },
  ],
};

export default story;
