import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "window",
  name: ["Sai Durga", "Chicken Pakodi"],
  town: "Nizampet, Hyderabad",
  title: "Sai Durga Chicken Pakodi, opposite Nizampet's bus stop",
  description:
    "Chicken pakodi in a cellar shop at Hyma Arcade, Nizampet. The map listing says it opens at 16:32, not half past four.",
  intro: "Chicken pakodi opposite Nizampet's bus stop, in a cellar shop at Hyma Arcade.",
  light: {
    open: "Open until {until}, {left} from now, by its map listing.",
    closed: "Shut just now. Opens {when} at {opens}, by its map listing.",
  },
  action: { label: "Call for pakodi", href: "tel:+919177639163" },
  places: ["Hyderabad and its lakes", "The north-west side", "Nizampet", "The pakodi shop"],
  sections: [
    {
      as: "years",
      id: "clock",
      menu: "16:32",
      on: "deep",
      title: "Not half past four. 16:32",
      lead: "Most opening hours are rounded. The map listing for this counter is not.",
      chapters: [
        {
          year: "1025",
          title: "First, a flour fish",
          text: [
            "A text called Lokopakara describes gram flour pressed into fish shaped moulds and fried in mustard oil. The pakora's family starts out odd.",
          ],
          picture: {
            name: "chickpea",
            alt: "A chickpea plant with small feathery leaves and white flowers",
            caption: "Gram before it is flour: chickpea in flower, Catalonia",
          },
        },
        {
          year: "1130",
          title: "Then a recipe",
          text: [
            "The Manasollasa explains how to make something called parika from vegetables and gram flour. Chicken had to wait for its turn.",
          ],
        },
        {
          year: "16:32",
          title: "Now, Nizampet",
          text: [
            "Andhra, Telangana and Karnataka say pakodi. Here it is chicken, and by the listing the day starts two minutes after half past four. Nobody rushes oil.",
          ],
        },
      ],
    },
    {
      as: "sheets",
      id: "evening",
      menu: "Around",
      title: "Snack time, looking about",
      lead: "What is out there while the first batch is still a plan.",
      chapters: [
        {
          title: "Many windows",
          text: ["Nizampet had 48,835 people in 2011. There has been some building since."],
          picture: {
            name: "nizampet-skyline",
            alt: "Rows of flat roofed apartment blocks stretching to a hazy horizon under a blue sky",
            caption: "Nizampet from above, 2024",
          },
        },
        {
          title: "Water, and more green",
          text: ["Nizam Talab is under a kilometre from the counter. Far enough to earn a snack."],
          picture: {
            name: "nizam-talab",
            alt: "A still lake reflecting tall apartment blocks, with floating plants in front",
            caption: "The lake at Nizam Talab, Nizampet",
          },
        },
        {
          title: "The early diners",
          text: [
            "At Pragathi Nagar lake the birds have taken the best seats, on top of the rocks.",
          ],
          picture: {
            name: "pragathi-rocks",
            alt: "Birds standing on a stack of round boulders above trees by a lake",
            caption: "Birds at Pragathi Nagar lake",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "Counter",
      on: "paper",
      title: "Go downstairs for it",
      lead: "Cellar Shop No. 1, Hyma Arcade. The good news is on the lower level.",
      offers: [
        { name: "Chicken pakodi", detail: "It is in the name, so nobody need ask twice." },
        { name: "Opposite the bus stop", detail: "Nizampet's main one. Miss a bus, gain a snack." },
        {
          name: "Takeaway and delivery",
          detail: "Both are listed. Ring to check before counting on it.",
        },
        { name: "A phone number", detail: "91776 39163. Quicker than watching the clock." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way the smell travels",
      lead: "Arrows from the door, each pointing the true way. The smell is on its own.",
      stops: [
        "Sunray Hospital",
        "State Bank of India",
        "Ramalayam",
        "Nizampet Cheruvu",
        "Achari Kunta Lake",
        "Madhuranagar Lake",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Every day, from 16:32",
      lead: "Until 11 at night, by the map listing. Other listings give other hours.",
      note: "Coming at 16:33? Ring first on 91776 39163 and be sure.",
    },
  ],
  ending: { as: "roof", line: "Worth two minutes" },
  address: ["Cellar Shop No. 1, Hyma Arcade", "3-679 Nizampet, Hyderabad 500090"],
  phone: { label: "91776 39163", href: "tel:+919177639163" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4407801891" },
    {
      label: "Restaurant Guru listing",
      href: "https://restaurant-guru.in/Sai-Durga-Chicken-Pakodi-Hyderabad",
    },
    { label: "Wikipedia on the pakora", href: "https://en.wikipedia.org/wiki/Pakora" },
    { label: "Wikipedia on Nizampet", href: "https://en.wikipedia.org/wiki/Nizampet" },
  ],
};

export default story;
