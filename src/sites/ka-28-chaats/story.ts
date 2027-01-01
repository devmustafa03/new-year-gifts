import type { Story } from "@/story/story";

const story: Story = {
  theme: "mustard",
  photos: "natural",
  opening: "sill",
  name: ["KA 28", "Chaats"],
  town: "Vijayapura",
  title: "KA 28 Chaats on Ashram Road, Vijayapura",
  description:
    "Evening chaat on Ashram Road in Vijayapura, under a name that is also the town's number plate.",
  intro: "A chaat shop in Gachhinakatti Complex on Ashram Road, Vijayapura.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut now. The counter opens {when} at {opens}.",
  },
  action: { label: "Call KA 28", href: "tel:+918217037527" },
  places: [
    "Vijayapura and its fields",
    "The town from above",
    "Around Ashram Road",
    "The chaat counter",
  ],
  sections: [
    {
      as: "beside",
      id: "plate",
      menu: "The name",
      on: "paper",
      title: "A number plate you can eat at",
      lead: "Most shop names need explaining. This one is also painted on the town's scooters.",
      chapters: [
        {
          title: "KA is the state",
          text: [
            "Number plates registered in Karnataka start with these two letters. So does the shop.",
          ],
        },
        {
          title: "28 is the town",
          text: [
            "It is the code for Vijayapura, the city of victory, which took that name back officially in 2014. The town's most famous roof is a very large dome.",
          ],
          picture: {
            name: "gol-gumbaz",
            alt: "The Gol Gumbaz, a square stone tomb with corner towers under a great dome",
            caption: "Gol Gumbaz, Vijayapura",
          },
        },
        {
          title: "Chaat is the instruction",
          text: [
            "The word is tied to the Hindi for licking, as in your fingers. No other part of the name tells you what to do.",
          ],
        },
      ],
    },
    {
      as: "lit",
      id: "whisper",
      menu: "The whisper",
      on: "deep",
      title: "In this town, whispers travel",
      text: "Inside Gol Gumbaz, about three kilometres from the counter, a whisper can be heard across the gallery by an ear held to the wall. So be careful where you praise the chaat.",
      picture: {
        name: "gallery",
        alt: "The curved gallery running round the inside of a great dome",
        caption: "The Whispering Gallery, Gol Gumbaz",
      },
    },
    {
      as: "ledger",
      id: "evening",
      menu: "Evenings",
      on: "paper",
      title: "The town's five o'clock",
      lead: "By its map listing the shop opens at five and shuts at ten, Monday to Saturday.",
      picture: {
        name: "minaret-evening",
        alt: "A carved stone tower in silhouette against an orange sunset",
        caption: "Sunset at Gol Gumbaz",
      },
      offers: [
        { name: "Chaat", detail: "It is in the name, right after the number." },
        { name: "Evenings only", detail: "Lunch will have to manage without it." },
        { name: "Sundays off", detail: "Plan the craving for a weekday, or for Saturday." },
        { name: "82170 37527", detail: "Ring first if you are crossing town for it." },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Park your own KA 28 nearby",
      lead: "Gachhinakatti Complex, Gururaj Colony, Ashram Road.",
      note: "Other number plates are presumably served too.",
    },
  ],
  ending: { as: "roof", line: "No need to whisper" },
  address: ["Gachhinakatti Complex, Gururaj Colony", "Ashram Road, Vijayapura 586101"],
  phone: { label: "82170 37527", href: "tel:+918217037527" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11813472499" },
    {
      label: "Policybazaar on KA 28",
      href: "https://www.policybazaar.com/rto/karnataka/bijapur/",
    },
    { label: "Wikipedia on Vijayapura", href: "https://en.wikipedia.org/wiki/Bijapur,_Karnataka" },
    { label: "Wikipedia on Gol Gumbaz", href: "https://en.wikipedia.org/wiki/Gol_Gumbaz" },
    { label: "Wikipedia on chaat", href: "https://en.wikipedia.org/wiki/Chaat" },
  ],
};

export default story;
