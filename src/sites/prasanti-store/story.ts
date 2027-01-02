import type { Story } from "@/story/story";

const story: Story = {
  theme: "quarry",
  opening: "panel",
  name: ["Prasanti", "Store"],
  town: "Baramunda, Bhubaneswar",
  title: "Prasanti Store, appliance repairs at Ruchika Market, Baramunda",
  description:
    "Repairs for fridges, washing machines, fans and television sets at C-13 Ruchika Market, Baramunda, Bhubaneswar.",
  intro: "A repair shop for fridges, washing machines and fans at Ruchika Market, Baramunda.",
  action: { label: "Call the shop", href: "tel:+919776209426" },
  places: ["Bhubaneswar", "The west of the city", "Baramunda", "The shop's door"],
  sections: [
    {
      as: "lit",
      id: "name",
      menu: "The name",
      on: "deep",
      title: "Peace, by way of repair",
      text: "Prashanta is Sanskrit for calm, and the proprietor is Prasant Mohapatra. A household with a dead fridge knows what calm is worth.",
      picture: {
        name: "elephant",
        alt: "An elephant's head and forelegs carved out of a dark rock, with a white dome on the hill behind",
        caption: "The rock elephant at Dhauli, south of the city",
      },
    },
    {
      as: "beside",
      id: "troubles",
      menu: "The suspects",
      on: "paper",
      title: "Old troublemakers",
      lead: "These two have been promising a quiet life for a century. Somebody has to make them keep it.",
      chapters: [
        {
          title: "The washing machine",
          text: [
            "This advertisement of 1920 hoped it was the most perfect one ever made. Perfect machines also stop halfway through the sheets.",
          ],
          picture: {
            name: "washer",
            alt: "An old magazine advertisement showing an electric washing machine",
            caption: "An advertisement for the Thor washer, 1920",
          },
        },
        {
          title: "The refrigerator",
          text: [
            "By 1927 it stood in magazines, doors open and shelves in order. Ninety years and more later it still chooses the hottest week to sulk.",
          ],
          picture: {
            name: "fridge",
            alt: "A black and white advertisement with a tall refrigerator, its doors open on full shelves",
            caption: "An advertisement for the Seeger refrigerator, 1927",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "repairs",
      menu: "Repairs",
      on: "field",
      title: "What gets put right",
      lead: "The shop's own trade listing names these. Rico Appliances also lists it as a service centre.",
      offers: [
        { name: "Refrigerators", detail: "For when the milk starts keeping its own counsel." },
        { name: "Washing machines", detail: "Spin, drain, and the mysterious thump." },
        { name: "LED and LCD sets", detail: "A black screen is not much of a programme." },
        { name: "Fans and inverters", detail: "The two most missed things on a hot night." },
        {
          name: "Microwaves and induction",
          detail: "Cold dinner is a fault too. Mixer grinders listed as well.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from C-13",
      lead: "Each one points the true way from the shop. The peace pagoda at Dhauli is across town, built in 1972.",
      stops: [
        ["Durgapuja Mandap, Ruchika Market ", "Durga Puja Mandap"],
        "Rajdhani College",
        "Fireman statue",
        "Baramunda Fire Station",
        "Baramunda Bus Stand",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Bring the noisy one here",
      lead: "C-13 Ruchika Market, Baramunda, Bhubaneswar 751003.",
      note: "Ring 97762 09426 first, or 86584 33007 as on the map. Describing the noise is optional but welcome.",
    },
  ],
  ending: { as: "roof", line: "Peace restored" },
  address: ["C-13 Ruchika Market, Baramunda", "Bhubaneswar, Odisha 751003"],
  phone: { label: "97762 09426", href: "tel:+919776209426" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4222292991" },
    {
      label: "The shop's IndiaMART page",
      href: "https://www.indiamart.com/prasanti-store/other-services.html",
    },
    { label: "Rico Appliances' service centres", href: "https://www.rico.in/pages/contact-us" },
    {
      label: "Wiktionary on prashanta",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%B6%E0%A4%BE%E0%A4%A8%E0%A5%8D%E0%A4%A4",
    },
    { label: "Wikipedia on Dhauli", href: "https://en.wikipedia.org/wiki/Dhauli" },
  ],
};

export default story;
