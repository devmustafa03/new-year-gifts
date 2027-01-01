import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "sill",
  name: ["Navodaya", "Medicose"],
  town: "Suman Nagar, Indore",
  title: "Navodaya Medicose, chemist in Suman Nagar, Indore",
  description:
    "A chemist at 19 Suman Nagar, Indore. Navodaya means a new rising, so this page finds the sunrise from the door.",
  intro: "A chemist at 19 Suman Nagar in Indore.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Closed just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the chemist", href: "tel:+917772866882" },
  places: ["Indore and its fields", "The city's roads", "Around Suman Nagar", "The chemist's door"],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "A new rising, every morning",
      lead: "Few names suit the first of January so well.",
      chapters: [
        {
          title: "Nava and udaya",
          text: [
            "Navodaya joins nava, which is new, to udaya, which is rising. In Hindi uday is the word for sunrise.",
            "Sanskrit can use navodaya of a newly risen moon as well. That rather suits a counter listed as open until eleven at night.",
          ],
        },
        {
          title: "On Suman Nagar",
          text: [
            "Suman means a flower in Hindi, and happy too. It is also a person's name, so the colony may simply be named for somebody.",
          ],
          picture: {
            name: "cosmos",
            alt: "An orange cosmos flower with a yellow centre among green leaves",
            caption: "A cosmos flower, photographed in Indore",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "sunrise",
      menu: "Sunrise",
      on: "deep",
      title: "First sunrise of 2027",
      text: "On 1 January the sun rose over Indore at 7:06. The counter is listed from 9:30, so the sun had a head start of more than two hours.",
      picture: {
        name: "gandhi-sagar",
        alt: "The sun on the horizon above dark hills, trees and water",
        caption: "Sunrise at Gandhi Sagar, Mandsaur district, Madhya Pradesh",
      },
    },
    {
      as: "signpost",
      id: "east",
      title: "Where the sun came up",
      lead: "That morning it rose a little south of east. From this door, that is between Hotel Infiniti and Effotel.",
      stops: [
        "Hotel Infiniti",
        "Effotel",
        "Bombay Hospital",
        "Satya Sai Square",
        "Basant Vihar Park",
        "Vijay Nagar Square",
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "From half past nine to eleven",
      lead: "Those are the listed hours, all seven days of the week.",
      picture: {
        name: "bombay-hospital",
        alt: "A low sun in a pink sky over water, with a tall white building at the right",
        caption: "A low sun and Bombay Hospital, Indore",
      },
      offers: [
        { name: "Medicines", detail: "The reason for the counter, from breakfast to bedtime." },
        {
          name: "Your prescription",
          detail: "Bring the paper. The handwriting is the doctor's fault.",
        },
        { name: "Two numbers", detail: "0731 4986227 and 77728 66882." },
        { name: "A call first", detail: "Ask whether it is on the shelf, and save the walk." },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Follow the light to 19",
      lead: "19 Suman Nagar, Indore.",
      note: "Hours are as the map listing gives them. Ring on 77728 66882 before a late trip.",
    },
  ],
  ending: { as: "roof", line: "Here's to new mornings" },
  address: ["19 Suman Nagar", "Indore, Madhya Pradesh 452001"],
  phone: { label: "77728 66882", href: "tel:+917772866882" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/6187540870" },
    {
      label: "Wiktionary on navodaya",
      href: "https://en.wiktionary.org/wiki/%E0%A4%A8%E0%A4%B5%E0%A5%8B%E0%A4%A6%E0%A4%AF",
    },
    {
      label: "Wiktionary on uday",
      href: "https://en.wiktionary.org/wiki/%E0%A4%89%E0%A4%A6%E0%A4%AF",
    },
    {
      label: "Wiktionary on suman",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B8%E0%A5%81%E0%A4%AE%E0%A4%A8",
    },
    {
      label: "Sunrise times for Indore",
      href: "https://www.timeanddate.com/sun/india/indore?month=1&year=2027",
    },
  ],
};

export default story;
