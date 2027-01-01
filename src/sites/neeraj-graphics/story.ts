import type { Story } from "@/story/story";

const story: Story = {
  theme: "sky",
  opening: "sill",
  name: ["Neeraj", "Graphics"],
  town: "North Campus, Delhi",
  title: "Neeraj Graphics on Shreya Mishra Marg, North Campus, Delhi",
  description:
    "A graphics shop by Patel Chest in north Delhi. Neeraj can mean born of water, and so, in its way, is every sheet of paper.",
  intro: "A graphics and copy shop on Shreya Mishra Marg, by Patel Chest on Delhi's North Campus.",
  action: { label: "Call the shop", href: "tel:+917042403404" },
  places: [
    "Delhi and the Yamuna",
    "North Delhi by the Ridge",
    "Around Patel Chest",
    "The shop's door",
  ],
  sections: [
    {
      as: "lit",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "Born of water",
      text: "Neeraj is a boy's name, and a Hindi word for water born things: a lotus, or a pearl. Paper could join the list. Every sheet starts out swimming.",
      picture: {
        name: "papermaker",
        alt: "Woodcut of a man holding a frame over a large wooden tub while a child carries a stack away",
        caption: "The Papermaker, a woodcut by Jost Amman, 1568",
      },
    },
    {
      as: "sheets",
      id: "paper",
      menu: "The paper",
      title: "Getting the water out",
      lead: "China's Cai Lun is the traditional inventor of paper, about 105 CE. The job is still mostly drying.",
      chapters: [
        {
          title: "Into the vat",
          text: [
            "Fibres float in water. A screen lifts them out in a thin, even layer, and the water runs back.",
          ],
          picture: {
            name: "vat",
            alt: "Line drawing of a man lifting a screen from a brick vat of water, with two pails beside it",
            caption: "Lifting a sheet, from a Chinese woodcut",
          },
        },
        {
          title: "Under the weight",
          text: [
            "The wet sheets are stacked and pressed. Nobody in this stack gets to be first out.",
          ],
          picture: {
            name: "press",
            alt: "Line drawing of a man laying sheets from a screen onto a stack, with a second stack under a press",
            caption: "Stacking and pressing, from a Chinese woodcut",
          },
        },
        {
          title: "Up the wall",
          text: [
            "Then the sheets go up to dry. After all that, someone can finally print on them.",
          ],
          picture: {
            name: "wall",
            alt: "Line drawing of people brushing sheets of paper onto a wall, with a ladder and a tree",
            caption: "Drying sheets on a wall, from a Chinese woodcut",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "Where dry paper goes next",
      lead: "One online listing gives the shop a longer name: Neeraj Graphics & Golden Binding.",
      offers: [
        { name: "Graphics", detail: "Half of the name. Bring the file and say what size." },
        {
          name: "Golden binding",
          detail: "By that listing's name for the shop. Ask before the deadline does.",
        },
        {
          name: "Two telephones",
          detail: "70424 03404 first. If it is busy printing, 99533 02615.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "A paper eating neighbourhood",
      lead: "Libraries and colleges sit within a few minutes' walk. Each arrow points the true way from the door.",
      stops: [
        "Braille Library",
        ["Vallabhbhai Patel Chest Institute", "Patel Chest Institute"],
        "Arts Library",
        "Miranda House",
        ["Shri Ram College of Commerce", "SRCC"],
        ["Maurice Nagar Police Station", "Maurice Nagar police"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Come in out of the wet",
      lead: "Shreya Mishra Marg, by Patel Chest, Delhi 110007.",
      note: "One listing gives the hours as 11 to 8. Ring 70424 03404 to check before you set out.",
    },
  ],
  ending: { as: "roof", line: "Dry, pressed and ready" },
  address: ["Shreya Mishra Marg, Patel Chest", "Delhi 110007"],
  phone: { label: "70424 03404", href: "tel:+917042403404" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14107314076" },
    {
      label: "magicpin's listing",
      href: "https://magicpin.in/New-Delhi/Vijay-Nagar/Grocery/Neeraj-Graphics-and-Golden-Binding/store/4319a0/",
    },
    {
      label: "Wiktionary on neeraj",
      href: "https://en.wiktionary.org/wiki/%E0%A4%A8%E0%A5%80%E0%A4%B0%E0%A4%9C",
    },
    { label: "Wikipedia on papermaking", href: "https://en.wikipedia.org/wiki/Papermaking" },
  ],
};

export default story;
