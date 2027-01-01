import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "sill",
  name: ["Pratibha", "Medical"],
  town: "Barfani Nagar, Indore",
  title: "Pratibha Medical, chemist in Barfani Nagar, Indore",
  description:
    "A chemist at 221, Barfani Nagar, Indore. Pratibha means brilliance and barfani means snowy, in a city where May reaches 40 degrees.",
  intro: "A chemist at 221, Barfani Nagar, Indore.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the chemist", href: "tel:+919993065113" },
  places: [
    "Indore from far above",
    "North-east Indore",
    "Around Barfani Nagar",
    "The chemist's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "snow",
      menu: "The name",
      title: "Brilliance, in the snow",
      lead: "Two words on one address slip, and both of them shine.",
      chapters: [
        {
          title: "Pratibha",
          text: [
            "It means splendour, brilliance, genius. It is also a woman's name, so the shop may simply be named for somebody. Either way, it is a lot to live up to.",
          ],
          picture: {
            name: "gold-peak",
            alt: "A snow mountain lit gold by low sun against a dark sky",
            caption: "Nanda Devi in low sun, Uttarakhand",
          },
        },
        {
          title: "Barfani",
          text: [
            "It means snowy, from barf, snow. As addresses go, this one sounds pleasantly chilled.",
          ],
          picture: {
            name: "blue-peak",
            alt: "A snow covered peak under a deep blue sky",
            caption: "Nanda Devi under a clear sky",
          },
        },
        {
          title: "Indore, however",
          text: [
            "In May the city's average afternoon reaches 40.4°C. The snow stays in the name, where it cannot melt.",
          ],
          picture: {
            name: "snow-crystals",
            alt: "Close view of fresh snow crystals",
            caption: "Fresh snow crystals, seen close",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "A bright idea: ring first",
      lead: "Behind the shining name is a chemist's counter.",
      offers: [
        { name: "Medicines", detail: "The everyday work of a chemist. No snow cones." },
        {
          name: "Your prescription",
          detail: "Bring the paper. Even a genius cannot guess a dose.",
        },
        {
          name: "Two sittings",
          detail: "Morning and evening, with the afternoon off, by its map listing.",
        },
        { name: "A telephone", detail: "99930 65113. Ring to ask whether it is on the shelf." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "deep",
      title: "A snowy neighbour",
      lead: "Shri Barfani Academy is 39 metres off, so the snow is not yours alone. Every arrow points the true way.",
      stops: [
        "Shri Barfani Academy",
        "Sankalp Eye Hospital",
        "Shivam Garden",
        ["State Bank of India", "State Bank"],
        "Children's Park",
        "Radisson Square",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "ground",
      title: "The afternoon thaw",
      lead: "221, Barfani Nagar.",
      note: "By its map listing the shop shuts from 1 to 5, and on Sunday after 1. Ring 99930 65113.",
    },
  ],
  ending: {
    as: "picture",
    line: "Stay cool, shine on",
    picture: { name: "snow-morning", alt: "Morning light across a snow field with a bare tree" },
  },
  address: ["221 Barfani Nagar", "Indore, Madhya Pradesh 452001"],
  phone: { label: "99930 65113", href: "tel:+919993065113" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/6202910429" },
    {
      label: "Wiktionary on pratibha",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%A4%E0%A4%BF%E0%A4%AD%E0%A4%BE",
    },
    {
      label: "Wiktionary on barfani",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AC%E0%A4%B0%E0%A5%8D%E0%A4%AB%E0%A4%BC%E0%A4%BE%E0%A4%A8%E0%A5%80",
    },
    { label: "Wikipedia on Indore", href: "https://en.wikipedia.org/wiki/Indore" },
  ],
};

export default story;
