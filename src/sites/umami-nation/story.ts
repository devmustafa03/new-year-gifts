import type { Story } from "@/story/story";

const zomato = "https://www.zomato.com/karaikudi/umami-nation-karaikudi-locality/order";

const story: Story = {
  theme: "carmine",
  photos: "natural",
  opening: "banner",
  name: ["Umami", "Nation"],
  town: "Karaikudi",
  title: "Umami Nation, a restaurant on 120 Feet Road, Karaikudi",
  description:
    "A restaurant near the New Bus Stand in Karaikudi, named after a taste that got its name in Tokyo. Tandoor, milagu soup, mandi and falooda.",
  intro: "A restaurant on 120 Feet Road in Karaikudi, near the New Bus Stand.",
  action: { label: "Call the restaurant", href: "tel:+919715684684" },
  places: [
    "Karaikudi and its fields",
    "The town and the railway",
    "The streets around 120 Feet Road",
    "The restaurant's door",
  ],
  sections: [
    {
      as: "years",
      id: "word",
      menu: "The name",
      on: "paper",
      title: "Named after the fifth taste",
      lead: "Sweet, sour, salt and bitter had their names. The savoury one had to wait.",
      chapters: [
        {
          year: "1908",
          title: "A bowl of broth",
          text: [
            "In Tokyo, Professor Kikunae Ikeda traced what made a seaweed broth savoury to glutamate, and called it umami.",
          ],
          picture: {
            name: "kombu-factory",
            alt: "Old printed photograph of workers outside a wooden shed, with seaweed hanging on poles",
            caption: "Kombu, the broth's seaweed, drying in Osaka, about 1905",
          },
        },
        {
          year: "1985",
          title: "The word travels",
          text: [
            "A meeting of scientists in Hawaii accepted umami as the proper term. Nobody had to translate it.",
          ],
        },
        {
          year: "2000",
          title: "The tongue agrees",
          text: [
            "Researchers in Miami found receptors for it on the tongue. Diners had not been waiting for the paperwork.",
          ],
        },
      ],
    },
    {
      as: "beside",
      id: "kitchens",
      menu: "The kitchen",
      on: "deep",
      title: "A Japanese name, a wide kitchen",
      lead: "The menu has a clay oven, a Tamil soup pot and an Arab rice dish on it.",
      chapters: [
        {
          title: "The clay oven",
          text: [
            "A tandoor holds its fire inside. Bread goes straight onto the hot wall, which is how naan gets made.",
          ],
          picture: {
            name: "tandoor",
            alt: "A large clay oven with four rounds of dough stuck to its inner wall",
            caption: "Bread in a Turkmen clay oven",
          },
        },
        {
          title: "Milagu",
          text: [
            "Tamil for pepper, and a fixture of Chettinad cooking. Here it turns up in the soups: vegetable, chicken or mutton.",
          ],
          picture: {
            name: "pepper",
            alt: "A yellow bowl heaped with black peppercorns",
            caption: "Black pepper",
          },
        },
        {
          title: "Home ground",
          text: [
            "Chettiar traders once brought ingredients home from Burma, Ceylon and Malaysia. A menu that wanders is nothing new here.",
          ],
          picture: {
            name: "courtyard",
            alt: "A long courtyard with green pillars under tiled roofs",
            caption: "A Chettinad mansion on MM Street, Karaikudi",
          },
        },
      ],
    },
    {
      as: "menu",
      id: "menu",
      menu: "The menu",
      on: "paper",
      title: "Savoury first, falooda after",
      lead: "A few lines from a long list.",
      groups: [
        {
          title: "From the fire",
          items: [
            { name: "Tandoori chicken", detail: "Named for the oven it comes out of." },
            { name: "Umami Cloud Tikka", detail: "Carries the family name." },
            { name: "Paneer tikka" },
            { name: "Butter naan" },
          ],
        },
        {
          title: "From the pot",
          items: [
            { name: "Mutton milagu soup" },
            { name: "Malabar biryani", detail: "Chicken, mutton, prawn, egg and more." },
            { name: "Al faham chicken mandi", detail: "For one, two or four people." },
            { name: "Nool parotta" },
          ],
        },
        {
          title: "From the cold side",
          items: [
            { name: "Umami Special Falooda" },
            { name: "Falooda @ 9pm", detail: "The name suggests a time. Appetite may differ." },
            { name: "King Of Karur Sundae" },
          ],
        },
      ],
      note: "From the restaurant's online menu. Ring to ask what is on today.",
    },
    {
      as: "signpost",
      id: "around",
      title: "Find the savoury corner",
      lead: "Each arrow points the true way from the door.",
      stops: [
        ["காரைக்குடி", "The bus stand"],
        "Karaikudi Municipal Park",
        ["Kannadasan Mani Mandabam", "Kannadasan memorial"],
        ["Vallal Dr. Alagappar Museum", "Alagappar Museum"],
        "Alagappa University",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Follow your tongue here",
      lead: "120 Feet Road, near the New Bus Stand, Karaikudi.",
      note: "Listings disagree on the hours, so ring 97156 84684 before setting out.",
    },
  ],
  ending: {
    as: "picture",
    line: "Come back for the fifth taste",
    picture: {
      name: "thousand-windows",
      alt: "A large white house with tiers of balconies around an arched gate",
      caption: "The Thousand Window House, Karaikudi",
    },
  },
  address: ["1192/380, 120 Feet Road, near the New Bus Stand", "Karaikudi, Tamil Nadu 630001"],
  phone: { label: "97156 84684", href: "tel:+919715684684" },
  sources: [
    { label: "The restaurant's online menu", href: zomato },
    { label: "The map listing", href: "https://www.openstreetmap.org/node/12558553409" },
    { label: "Wikipedia on umami", href: "https://en.wikipedia.org/wiki/Umami" },
    { label: "Wikipedia on the tandoor", href: "https://en.wikipedia.org/wiki/Tandoor" },
    {
      label: "Wikipedia on Chettinad cooking",
      href: "https://en.wikipedia.org/wiki/Chettinad_cuisine",
    },
  ],
};

export default story;
