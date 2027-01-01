import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "banner",
  name: ["Wolf The", "Fitness Garage"],
  town: "Sector 49, Noida",
  title: "Wolf The Fitness Garage, a gym in Hindon Vihar, Noida",
  description:
    "A gym in Hindon Vihar, Barola, Noida. Half of its name is an animal that rarely howls, and half is a word for shelter.",
  intro: "A gym in Hindon Vihar, by Barola village in Sector 49, Noida.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call the gym", href: "tel:+918439159954" },
  places: ["Noida and the Yamuna", "Around Sector 49", "Barola", "The garage door"],
  sections: [
    {
      as: "beside",
      id: "wolf",
      menu: "The wolf",
      on: "paper",
      title: "The wolf that skips the howling",
      lead: "Half the name is an animal. India has its own wolf, and it is a quiet worker.",
      chapters: [
        {
          title: "Not much noise",
          text: [
            "The Indian wolf has rarely been known to howl. Gym members who count their reps silently are in good company.",
          ],
          picture: {
            name: "wolf-face",
            alt: "Close view of a grey wolf with tall ears and amber eyes, looking straight ahead",
            caption: "An Indian wolf",
          },
        },
        {
          title: "Plenty of stamina",
          text: [
            "These wolves are said to be exceptional in speed and endurance. No treadmill was consulted.",
          ],
          picture: {
            name: "wolf-walking",
            alt: "A lean tawny wolf trotting across dry yellow grass with its mouth open",
            caption: "An Indian wolf at Bhigwan, Maharashtra",
          },
        },
        {
          title: "A small pack",
          text: [
            "Their packs are small, rarely more than six to eight. Enough to notice who didn't turn up.",
          ],
          picture: {
            name: "wolf-standing",
            alt: "A slim grey-brown wolf standing side on among green bushes, its head turned to the camera",
            caption: "An Indian grey wolf",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "clubs",
      menu: "Old tools",
      on: "deep",
      title: "An old tool for any garage",
      text: "In the 19th century the British met club swinging in India, took the idea home and called the things Indian clubs. It was an Olympic event in 1904 and again in 1932. Here the wooden club is the mugdar.",
      picture: {
        name: "club-diagram",
        alt: "An open book with two line drawings of a man swinging a club in each hand, circles showing their paths",
        caption: "Exercises from the book Indian Clubs, and How to Use Them",
      },
    },
    {
      as: "poster",
      id: "bay",
      menu: "The work",
      on: "field",
      title: "What goes on in the garage",
      lead: "The first three are from the gym's own Facebook page. Zumba and yoga are from its Justdial listing.",
      offers: [
        { name: "Strength" },
        { name: "CrossFit" },
        { name: "Aerobics" },
        { name: "Zumba" },
        { name: "Yoga" },
      ],
    },
    {
      as: "lit",
      id: "river",
      on: "deep",
      title: "A river in the address",
      text: "Hindon Vihar shares its name with the Hindon, once called the Harnadi. The river joins the Yamuna here in Noida, down at Sector 150. It has been going the distance a while.",
      picture: {
        name: "hindon",
        alt: "A winding muddy river seen from high in the air, with fields on one side and a town on the other",
        caption: "The Hindon from the air over Ghaziabad",
      },
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Garage first meant shelter",
      lead: "The word comes from French for cover. Justdial puts this one upstairs at A11, near the atta chakki.",
      note: "These are the map listing's hours. Other listings differ, so ring 84391 59954 before an early or late session.",
    },
  ],
  ending: { as: "roof", line: "Quietly does it" },
  address: ["A11 Hindon Vihar, Barola, Sector 49", "Noida, Uttar Pradesh 201301"],
  phone: { label: "84391 59954", href: "tel:+918439159954" },
  sources: [
    { label: "The gym's map listing", href: "https://www.openstreetmap.org/way/350820114" },
    {
      label: "The gym on Facebook",
      href: "https://www.facebook.com/people/Wolf-The-Fitness-Garage/100063900186704/",
    },
    {
      label: "Justdial",
      href: "https://www.justdial.com/Noida/Wolf-The-Fitness-Garage-Near-Atta-Chakki-Barola-Noida-Sector-49/011PXX11-XX11-210121174500-L2E4_BZDET",
    },
    { label: "Wikipedia on the Indian wolf", href: "https://en.wikipedia.org/wiki/Indian_wolf" },
    { label: "Wiktionary on garage", href: "https://en.wiktionary.org/wiki/garage" },
    { label: "Wikipedia on Indian clubs", href: "https://en.wikipedia.org/wiki/Indian_club" },
    { label: "Wikipedia on the Hindon", href: "https://en.wikipedia.org/wiki/Hindon_River" },
  ],
};

export default story;
