import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  photos: "natural",
  opening: "window",
  name: ["Nakoda", "Arts"],
  town: "Lal Ghat, Udaipur",
  title: "Nakoda Arts, 27-28 Lal Ghat, Udaipur",
  description:
    "A gift shop at 27-28 Lal Ghat, Udaipur. Lal means red, and the first brush drawing of an old Rajasthani miniature was red too.",
  intro: "A gift shop at 27-28 Lal Ghat, by Lake Pichola in Udaipur.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+912945102544" },
  places: ["Udaipur and its lakes", "The old city by the water", "Lal Ghat", "The shop's door"],
  sections: [
    {
      as: "beside",
      id: "red",
      menu: "Red first",
      on: "paper",
      title: "An address that starts in red",
      lead: "Lal is Hindi for red, and also for a dear one. Old painters in Rajasthan reached for red early, too.",
      chapters: [
        {
          title: "First the red line",
          text: [
            "After a charcoal sketch, the painter went over the drawing with a brush in sanguine, a red. A thin coat of white followed, then a black line.",
          ],
          picture: {
            name: "forest-page",
            alt: "Painting of figures among round trees and a cave, with two white birds and a red border",
            caption: "A painted page from Mewar, about 1680, red border and all",
          },
        },
        {
          title: "Then colour, and patience",
          text: [
            "Colour went on in coats. After each one the picture was laid face down and rubbed from the back until it shone.",
          ],
          picture: {
            name: "blindfold-game",
            alt: "Painting of children and blue Krishna at play among trees, cows and a lotus stream",
            caption: "Blindman's bluff, painted in Mewar around 1715",
          },
        },
        {
          title: "Gold can wait",
          text: [
            "Fine shading, and sometimes gold, waited until near the end. The thinnest brushes were a few hairs from a squirrel's tail.",
          ],
          picture: {
            name: "horse-and-rider",
            alt: "Painting of a rider on a prancing black horse under a red parasol, with attendants",
            caption: "Rawat Ragho Das on horseback, 1778",
          },
        },
      ],
    },
    {
      as: "spread",
      id: "shop",
      menu: "The shop",
      on: "deep",
      title: "Small pictures, close looking",
      lead: "A visitor's review calls Rajesh Velawat of Nakoda Arts a miniature painter.",
      offers: [
        {
          name: "Miniatures",
          detail: "Ask to see them, then lean in. That is the whole technique.",
        },
        {
          name: "Gifts",
          detail: "The map files the shop under gifts. A small picture packs flat.",
        },
        {
          name: "Late evenings",
          detail: "Listed as open to ten at night, long after the sightseeing.",
        },
      ],
      picture: {
        name: "lake-palace-walls",
        alt: "A tall cream palace with domed towers rising above a lake wall",
        caption: "The City Palace from Lake Pichola",
      },
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      title: "Every arrow from 27-28",
      lead: "Each one points the true way from the door, with the distance as the map has it.",
      stops: [
        "Lal Ghat",
        "Jaiwana Haveli",
        ["Bagore-ki-Haveli", "Bagore ki Haveli"],
        "Nav Ghat",
        "Gangaur Ghat",
        "Jagdish Mandir",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come and see the red",
      lead: "27-28 Lal Ghat. Listed as open 9 am to 10 pm, every day.",
      note: "Hours are from the map listing, so ring 0294 510 2544 before making a special trip.",
    },
  ],
  ending: {
    as: "picture",
    line: "The lake does orange",
    picture: {
      name: "pichola-evening",
      alt: "A canopied boat in silhouette on a golden lake, the sun setting behind hills",
      caption: "Evening on Lake Pichola",
    },
  },
  address: ["27-28 Lal Ghat", "Udaipur, Rajasthan 313001"],
  phone: { label: "0294 510 2544", href: "tel:+912945102544" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4596615989" },
    {
      label: "A visitor's review naming the painter",
      href: "https://www.tripadvisor.com/ShowUserReviews-g297672-d4811189-r231491563-Silver_Corner-Udaipur_Udaipur_District_Rajasthan.html",
    },
    {
      label: "Wiktionary on lal",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B2%E0%A4%BE%E0%A4%B2",
    },
    {
      label: "Wikipedia on Rajput painting",
      href: "https://en.wikipedia.org/wiki/Rajput_painting",
    },
    {
      label: "Hinduism Today on miniature painting",
      href: "https://www.hinduismtoday.com/magazine/april-may-june-2019/exploring-indias-miniature-painting-tradition/",
    },
  ],
};

export default story;
