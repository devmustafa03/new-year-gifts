import type { Story } from "@/story/story";

const story: Story = {
  theme: "quarry",
  photos: "natural",
  opening: "window",
  name: ["K.K Mobile", "Studio"],
  town: "Olavanna, Kozhikode",
  title: "K.K Mobile Studio, a phone shop on Olavanna Nallalam Road",
  description:
    "A mobile phone shop at Kodinattimukku, Kozhikode, listed open until 9.40 at night. A page that wonders, kindly, about those last forty minutes.",
  intro: "A mobile phone shop on Olavanna Nallalam Road, Kozhikode.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+917907749619" },
  places: [
    "Kozhikode and its rivers",
    "Olavanna and around",
    "Around the Olavanna road",
    "The shop's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "day",
      menu: "The day",
      on: "paper",
      title: "A day of exactly 700 minutes",
      lead: "Ten in the morning to twenty to ten at night, every day of the week, by the listing.",
      chapters: [
        {
          title: "Ten o'clock",
          text: [
            "The listed day starts on a round number. So far, nothing to explain.",
            "Phones across Olavanna have been awake for hours and already want something.",
          ],
          picture: {
            name: "boats",
            alt: "Brightly painted fishing boats moored together in shallow sea under a white sky",
            caption: "Boats off Kozhikode beach",
          },
        },
        {
          title: "Sundown",
          text: [
            "The sun goes down over Kozhikode and the listed hours carry on. Somebody's battery is certainly at four percent.",
          ],
          picture: {
            name: "mananchira",
            alt: "The sun setting behind trees and roofs, reflected in a wide pond",
            caption: "Sunset over Mananchira, Kozhikode",
          },
        },
        {
          title: "Twenty to ten",
          text: [
            "Not nine thirty. Not ten. Nine forty, as precise as a train, and the map gives no reason.",
          ],
          picture: {
            name: "night",
            alt: "A lamp-lit road at night with cars, an auto rickshaw and tall buildings",
            caption: "The road at Kozhikode beach by night",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "why",
      menu: "Why 21:40",
      on: "field",
      title: "Four theories about 21:40",
      lead: "It is a mobile phone shop. The closing time is its own business, so these are guesses.",
      offers: [
        {
          name: "One last question",
          detail: "Nine thirty arrives, and so does someone holding a cracked screen guard.",
        },
        {
          name: "Ten felt greedy",
          detail: "Nine forty leaves twenty minutes to get home and look at a phone.",
        },
        {
          name: "A round number is too easy",
          detail: "Anyone can close at half past. This takes character.",
        },
        {
          name: "It adds up",
          detail: "Ten to nine forty makes 700 minutes. That one, at least, is round.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Nearby",
      on: "paper",
      title: "Where the evening could go",
      lead: "Every arrow points the true way from the door.",
      stops: [
        ["Panchayath Stadium", "Panchayat stadium"],
        ["Government Lower Primary School Olavanna", "Olavanna LP School"],
        ["kunnathpalam", "Kunnathupalam bus stand"],
        ["E M S Hall", "EMS Hall"],
        "Mamiyil Pond",
        ["Mampuzha  River", "Mampuzha River"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Beat the clock to this door",
      lead: "On Olavanna Nallalam Road at Kodinattimukku, Kozhikode.",
      note: "Cutting it fine? Ring 79077 49619 first. It is a phone shop, after all.",
    },
  ],
  ending: { as: "roof", line: "See you before twenty to ten" },
  address: ["Olavanna Nallalam Road, Kodinattimukku", "Kozhikode, Kerala 673019"],
  phone: { label: "79077 49619", href: "tel:+917907749619" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14363869001" },
    {
      label: "Vyapar Business listing",
      href: "https://vyaparbusiness.com/shops/n14363869001-k-k-mobile-studio/",
    },
  ],
};

export default story;
