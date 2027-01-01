import type { Story } from "@/story/story";

const story: Story = {
  theme: "spruce",
  photos: "natural",
  opening: "sill",
  name: ["Foresta", "Bistro & Cafe"],
  town: "Champa Gali, Saidulajab",
  title: "Foresta Bistro & Cafe, a rooftop in Champa Gali, Delhi",
  description:
    "A rooftop cafe in Champa Gali, Saidulajab. Foresta is Italian for forest, the lane is named for a flower, and Delhi's Ridge forest is not far off.",
  intro: "A bistro and rooftop cafe at 631, Lane 3, Champa Gali, in Saidulajab, Delhi.",
  action: { label: "Call the cafe", href: "tel:+919710009004" },
  places: ["Delhi and the Yamuna", "South Delhi", "Saidulajab", "The cafe's door"],
  sections: [
    {
      as: "beside",
      id: "forest",
      menu: "The forest",
      on: "deep",
      title: "Foresta means forest",
      lead: "That is the Italian for it. Delhi, as it happens, can supply the real thing.",
      chapters: [
        {
          title: "The one next door, nearly",
          text: [
            "Sanjay Van is a forest on the South Central Ridge, part of the Aravalli range, roughly two or three kilometres north-west of the lane. It does not take reservations.",
          ],
          picture: {
            name: "sanjay-van",
            alt: "Green scrub forest stretching to distant city buildings under a pale hazy sky",
            caption: "Evening over Sanjay Van",
          },
        },
        {
          title: "Regulars of the other forest",
          text: [
            "Nilgai live there too. They are the largest antelope in Asia, and they have never once asked for the menu.",
          ],
          picture: {
            name: "neelgai",
            alt: "A brown antelope with black and white ankle marks, head down under leafy branches",
            caption: "A nilgai in Sanjay Van",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "lane",
      on: "paper",
      title: "A lane named for a flower",
      text: "Time Out tells it like this. In 2013 a designer took over empty poultry sheds. A coffee roaster followed with champa plants, and the flowers named the lane.",
      picture: {
        name: "champa",
        alt: "A pale orange flower with long folded petals among large green leaves",
        caption: "A champa flower",
      },
    },
    {
      as: "ledger",
      id: "roof",
      menu: "The roof",
      on: "deep",
      title: "Up among the treetops, roughly",
      lead: "Second floor. A 2018 write-up found a rooftop, a swing chair and a view of the Qutub Minar.",
      offers: [
        { name: "The rooftop", detail: "Open sky. Pick your weather with care." },
        { name: "North Indian and Mughlai", detail: "Listed on Swiggy, for the properly hungry." },
        { name: "Chinese", detail: "Also listed. The forest is international." },
        { name: "Pizza", detail: "On the EazyDiner list, with rolls and biryani." },
        { name: "Drinks", detail: "Beverages are listed too, welcome after the climb." },
      ],
    },
    {
      as: "beside",
      id: "wall",
      on: "paper",
      title: "Older than the lane",
      chapters: [
        {
          title: "Qila Rai Pithora",
          text: [
            "The map marks a stretch of this old fort wall about two hundred metres from the door. Wikipedia says it is termed the first city of Delhi. The cafes came later.",
          ],
          picture: {
            name: "wall",
            alt: "The broad rounded top of an old rubble stone wall, with green trees behind",
            caption: "A stretch of the Qila Rai Pithora wall",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Trail markers from Lane 3",
      lead: "Each arrow points the true way from the door. No compass required.",
      stops: [
        "JugMug Thela",
        ["Wall of Qila Rai Pithora", "The fort wall"],
        "Butterfly Park",
        ["Saket Metro Station Gate No 2", "Saket metro"],
        "The Garden of Five Senses",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Take the trail to 631",
      lead: "631, second floor, Lane 3, Champa Gali, Westend Marg, Saidulajab.",
      note: "Listings disagree about closing time, so ring first. They disagree about one digit of the telephone too: if 97100 09004 stays silent, the map has 97100 09005.",
    },
  ],
  ending: { as: "roof", line: "The forest is upstairs" },
  address: ["631, 2nd Floor, Lane 3, Champa Gali", "Saidulajab, New Delhi 110030"],
  phone: { label: "97100 09004", href: "tel:+919710009004" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/6119095026" },
    { label: "The cafe's Facebook page", href: "https://www.facebook.com/ForestaBistronCafe/" },
    {
      label: "So Delhi in 2018",
      href: "https://so.city/delhi/article/this-new-rooftop-cafe-in-champa-gali-has-comfy-swing-chairs-a-distant-view-of-qutub-minar",
    },
    {
      label: "Swiggy Dineout",
      href: "https://www.swiggy.com/restaurants/foresta-bistro-and-cafe-saket-delhi-81516/dineout",
    },
    {
      label: "EazyDiner",
      href: "https://www.eazydiner.com/delhi-ncr/foresta-bistro-cafe-saidulajab-south-delhi-656989",
    },
    { label: "Time Out on Saket", href: "https://www.timeout.com/delhi/things-to-do/saket" },
    { label: "Wiktionary on foresta", href: "https://en.wiktionary.org/wiki/foresta" },
    { label: "Wikipedia on Sanjay Van", href: "https://en.wikipedia.org/wiki/Sanjay_Van" },
    { label: "Wikipedia on the nilgai", href: "https://en.wikipedia.org/wiki/Nilgai" },
    {
      label: "Wikipedia on Qila Rai Pithora",
      href: "https://en.wikipedia.org/wiki/Qila_Rai_Pithora",
    },
  ],
};

export default story;
