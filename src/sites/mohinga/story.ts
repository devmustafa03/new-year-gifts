import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "panel",
  name: ["Mohinga"],
  town: "Humayunpur, New Delhi",
  title: "Mohinga, a Burmese restaurant in Humayunpur, New Delhi",
  description:
    "Mohinga in Humayunpur is named for Myanmar's morning bowl of noodle soup, and serves it until eleven at night. The door, the menu and the way there.",
  intro: "A Burmese restaurant in Humayunpur, beside Safdarjung Enclave in New Delhi.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call Mohinga", href: "tel:+917982752510" },
  places: ["South Delhi", "Around Deer Park", "Humayunpur", "The restaurant's door"],
  sections: [
    {
      as: "sheets",
      id: "breakfast",
      menu: "The name",
      on: "paper",
      title: "Named after breakfast",
      lead: "Rice noodles in fish soup. It is a national dish of Myanmar, traditionally eaten in the morning.",
      chapters: [
        {
          title: "There, it comes on wheels",
          text: [
            "In Myanmar it is sold from stalls and by the roadside, and these days at any hour. Breakfast got out of hand.",
          ],
          picture: {
            name: "peddler",
            alt: "A man pedals a trishaw loaded with pots along a street in Mandalay",
            caption: "A trishaw selling mohinga in Mandalay",
          },
        },
        {
          title: "Here, through a door",
          text: [
            "In Humayunpur it has a lit sign, a drawing of a bowl and a passage of small wooden tables. The menu prints the name in Burmese too: မုန့်ဟင်းခါး.",
            "The map counts nine tables and room for thirty six. Time Out says they can be hard to get.",
          ],
          picture: {
            name: "door",
            alt: "The lit sign reading Mohinga over an open doorway with wooden tables inside",
            caption: "The door of Mohinga in Humayunpur",
          },
        },
      ],
    },
    {
      as: "menu",
      id: "menu",
      menu: "The menu",
      on: "deep",
      title: "The menu says mingalaba first",
      lead: "That is the Burmese greeting. Then it gets to the noodles.",
      groups: [
        {
          title: "The namesake",
          items: [
            {
              name: "Mohinga ramyun",
              detail:
                "Rice noodles, chickpea and banana stem broth, lemongrass, lentil crisps, egg and fried garlic.",
            },
            {
              name: "Mohinga dry",
              detail:
                "Noodles with chickpea and almond powder and spiced peanut oil. The soup sits alongside.",
            },
          ],
        },
        {
          title: "Salads",
          items: [
            {
              name: "Laphet salad",
              detail: "Fermented tea leaves with beans, peanuts, seeds and tomato.",
            },
            { name: "Burmese tofu salad", detail: "Chickpea tofu, fresh and fried." },
            { name: "Papaya or lotus root salad", detail: "Choose your crunch." },
          ],
        },
        {
          title: "And also",
          items: [
            { name: "Khow suey" },
            { name: "Shan noodles" },
            { name: "Mala hin", detail: "Vegetables, five kinds of noodle and tofu sausages." },
            { name: "Egg bejo", detail: "Boiled eggs, stuffed." },
            { name: "Shwe yin aye", detail: "A Burmese jelly dessert. The cool ending." },
          ],
        },
      ],
      note: "From the menu as photographed in February 2026. It lists vegetarian versions as well as others, so ask for yours, and ask the price.",
    },
    {
      as: "lit",
      id: "tea",
      on: "paper",
      title: "Where you eat your tea",
      text: "Laphet is tea fermented to be eaten. An old saying ranks the mango first among fruit and laphet first among leaves. The salad here is the chance to check.",
      picture: {
        name: "tea-leaves",
        alt: "A red tub heaped with green fermented tea leaves at a market",
        caption: "Laphet for sale in Mandalay",
      },
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "deep",
      title: "Waiting for a table?",
      lead: "The map marks over forty places to eat and drink within two hundred metres. The arrows point true.",
      stops: [
        "Green Neko",
        "Jat Choupal",
        ["Gurudwara Sri Guru Singh Sabha", "The gurudwara"],
        "Ram park",
        "Deer Park",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "Breakfast, most of the week",
      lead: "Humayunpur was a village in the 17th century. It is now known for where to eat.",
      note: "The map listing says closed on Wednesdays. Time Out says open every day. Ring 79827 52510 before a Wednesday trip.",
    },
  ],
  ending: { as: "roof", line: "Breakfast till eleven" },
  address: ["Shop 2, Humayunpur", "Safdarjung Enclave, New Delhi 110029"],
  phone: { label: "79827 52510", href: "tel:+917982752510" },
  sources: [
    {
      label: "The restaurant's map listing",
      href: "https://www.openstreetmap.org/node/6785996652",
    },
    {
      label: "The menu, photographed on Panoramax",
      href: "https://api.panoramax.xyz/api/pictures/7d8d961d-d4db-4b74-b8f7-0f20e13555b6/sd.jpg",
    },
    {
      label: "Time Out Delhi",
      href: "https://www.timeout.com/delhi/restaurants/best-authentic-asian-restaurants-in-delhi",
    },
    { label: "Wikipedia on mohinga", href: "https://en.wikipedia.org/wiki/Mohinga" },
    { label: "Wikipedia on laphet", href: "https://en.wikipedia.org/wiki/Lahpet" },
    { label: "Wikipedia on Humayunpur", href: "https://en.wikipedia.org/wiki/Humayunpur" },
  ],
};

export default story;
