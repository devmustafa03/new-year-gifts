import type { Story } from "@/story/story";

const story: Story = {
  theme: "slate",
  photos: "natural",
  opening: "panel",
  name: ["Mobile Center", "Athani"],
  town: "Athani, Aluva",
  title: "Mobile Center Athani, the phone shop at Athani junction",
  description:
    "A mobile phone shop at Athani near Aluva, a place named like the old stone rests where porters set down their loads.",
  intro: "A mobile phone shop on the highway at Athani, near Aluva.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919961363889" },
  places: [
    "The Periyar and the airport",
    "The villages around Athani",
    "Athani junction",
    "The shop's door",
  ],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "Named for putting things down",
      lead: "An athani is a stone rest beside a road, made for people carrying loads on their heads.",
      chapters: [
        {
          title: "Two posts and a slab",
          text: [
            "A porter could slide the load off onto the stone and take it up again, with nobody's help. Nothing holds the slab but its own weight.",
            "Where such stones stood, some spots grew into little markets and kept the name Athani.",
          ],
          picture: {
            name: "venmani-stone",
            alt: "A long stone slab resting on two upright stone posts in a grassy field with palms behind",
            caption: "An athani at Venmani",
          },
        },
        {
          title: "Loads go by air now",
          text: [
            "The road to Cochin International Airport starts at Athani. In 2015 the airport became the first in the world to run wholly on solar power.",
            "People still arrive there carrying far too much.",
          ],
          picture: {
            name: "airport",
            alt: "A many-storeyed building with tiled roofs and the words Cochin International Airport",
            caption: "The airport at Nedumbassery, five kilometres from Athani",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "porter",
      on: "deep",
      title: "He has put his down",
      text: "At Athani junction a statue of a labourer leans on an athani, with the basket up on the stone beside him. He looks in no hurry to pick it up.",
      picture: {
        name: "porter-statue",
        alt: "Dark statue of a man in a waist cloth leaning on a stone rest that holds a full basket",
        caption: "The porter's statue at Athani junction",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Your turn to set something down",
      lead: "The load is lighter these days. It fits in a pocket and it is usually the phone.",
      offers: [
        {
          name: "Mobile phones",
          detail: "The trade of the house. The porter never had one to charge.",
        },
        {
          name: "Every day of the week",
          detail: "9.30 in the morning to 9 at night, by its map listing.",
        },
        { name: "A number to ring", detail: "99613 63889. Ask before you carry yourself over." },
        {
          name: "Right at the junction",
          detail: "17/741 on the highway. The porter would approve.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Where the loads go from here",
      lead: "Each arrow points the true way from the shop's door.",
      stops: [
        "Athani Post Office",
        "Athani market",
        ["Amala Theatre", "Amala cinema"],
        "Kerala Judicial Academy",
        ["Government Lower Primary School Thurithissery", "Thurithissery school"],
        ["Kuruppanayam Kulam", "Kuruppanayam pond"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Rest your feet here",
      lead: "17/741, on the highway at Athani, PIN 683585.",
      note: "Coming from beyond the junction? Ring 99613 63889 first and save the walk.",
    },
  ],
  ending: { as: "roof", line: "Now carry on" },
  address: ["17/741 National Highway 544", "Athani, Kerala 683585"],
  phone: { label: "99613 63889", href: "tel:+919961363889" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12587229001" },
    {
      label: "Department of Archaeology, University of Kerala",
      href: "https://archaeologyuok.in/digital-museum/chumadutangi/",
    },
    {
      label: "Malayalam Wikipedia on the load rest",
      href: "https://ml.wikipedia.org/wiki/%E0%B4%9A%E0%B5%81%E0%B4%AE%E0%B4%9F%E0%B5%81%E0%B4%A4%E0%B4%BE%E0%B4%99%E0%B5%8D%E0%B4%99%E0%B4%BF",
    },
    { label: "Wikipedia on Athani", href: "https://en.wikipedia.org/wiki/Athani,_Ernakulam" },
    {
      label: "Wikipedia on Cochin airport",
      href: "https://en.wikipedia.org/wiki/Cochin_International_Airport",
    },
    {
      label: "The statue on Wikimedia Commons",
      href: "https://commons.wikimedia.org/wiki/File:Athani.jpg",
    },
  ],
};

export default story;
