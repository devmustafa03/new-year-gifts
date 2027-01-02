import type { Story } from "@/story/story";

const story: Story = {
  theme: "quarry",
  photos: "natural",
  opening: "window",
  name: ["Gaadylo", "Enterprises"],
  town: "Oshiwara, Mumbai",
  title: "Gaadylo Enterprises, car hire on Oshiwara Garden Road, Mumbai",
  description:
    "Car hire on Oshiwara Garden Road, Mumbai. The name sounds like gaadi lo, take the car, so here is everything that one word has carried.",
  intro: "Car hire on Oshiwara Garden Road in Oshiwara, Mumbai.",
  action: { label: "Call for a car", href: "tel:+919004200105" },
  places: [
    "The coast of north Mumbai",
    "Oshiwara and the railway lines",
    "Around Oshiwara Garden Road",
    "The car hire's door",
  ],
  sections: [
    {
      as: "beside",
      id: "word",
      menu: "The word",
      on: "paper",
      title: "Gaadi, lo",
      lead: "Read the name slowly. Gaadi is Hindi for a vehicle, and lo is what you say for take it.",
      chapters: [
        {
          title: "First, a cart",
          text: [
            "Gaadi goes back to an older word for a cart. The cart is still one of its meanings, should anyone turn up hoping for bullocks.",
          ],
          picture: {
            name: "cart",
            alt: "A wooden cart with a large spoked wheel standing in a field of dry straw",
            caption: "A bullock cart at Nagaon, Assam",
          },
        },
        {
          title: "Then a carriage",
          text: [
            "It means a carriage too. Old Bombay had those, and trams, sharing the road with great patience.",
          ],
          picture: {
            name: "flora-fountain",
            alt: "Black and white postcard of a street with a horse carriage, a tram and a clock tower",
            caption: "Flora Fountain, Bombay, on a postcard from before 1914",
          },
        },
        {
          title: "Next, a car",
          text: [
            "This is the meaning Gaadylo deals in. The map lists it under car rental, which saves everyone a conversation about bullocks.",
          ],
          picture: {
            name: "padmini",
            alt: "A white saloon car of an old design parked at a roadside",
            caption: "A Premier Padmini in Patna",
          },
        },
        {
          title: "Also a train",
          text: [
            "A train is a gaadi as well. Ram Mandir station, which serves Oshiwara, opened in 2016. By the map it is about 700 metres from the door.",
          ],
          picture: {
            name: "ram-mandir-station",
            alt: "A blue station building over railway platforms and tracks",
            caption: "Ram Mandir station",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "hire",
      menu: "The hire",
      on: "ground",
      title: "The lo part",
      lead: "One word to say what it is, one to hand it over. The rest is a telephone call.",
      offers: [
        { name: "Car hire", detail: "The trade the map gives it. Two words, like the name." },
        {
          name: "Your dates",
          detail: "Say which day and for how long. A car cannot guess.",
        },
        {
          name: "With a driver?",
          detail: "The listing does not say. Ask before you practise your parking.",
        },
        { name: "90042 00105", detail: "The number to ring. Lo." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Which way to take it",
      lead: "Every arrow points the true way from the door. The first thing you meet is a chemist.",
      stops: [
        "Carona Chemist",
        "Oshiwara River",
        "Nahori Chaya Katta",
        "Ram Mandir",
        "Bombay Exhibition Center",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come and take it",
      lead: "Oshiwara Garden Road, Oshiwara, Mumbai 400102.",
      note: "No hours are listed, so ring 90042 00105 before you set out.",
    },
  ],
  ending: { as: "wall", line: "Gaadi, lo" },
  address: ["Oshiwara Garden Road", "Mumbai, Maharashtra 400102"],
  phone: { label: "90042 00105", href: "tel:+919004200105" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12290063725" },
    {
      label: "Wiktionary on gaadi",
      href: "https://en.wiktionary.org/wiki/%E0%A4%97%E0%A4%BE%E0%A4%A1%E0%A4%BC%E0%A5%80",
    },
    { label: "Wiktionary on lo", href: "https://en.wiktionary.org/wiki/%E0%A4%B2%E0%A5%8B" },
    {
      label: "Wikipedia on Ram Mandir station",
      href: "https://en.wikipedia.org/wiki/Ram_Mandir_railway_station",
    },
  ],
};

export default story;
