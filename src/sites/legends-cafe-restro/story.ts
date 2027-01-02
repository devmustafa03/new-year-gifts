import type { Story } from "@/story/story";

const story: Story = {
  theme: "spruce",
  photos: "natural",
  opening: "panel",
  name: ["Legends", "Cafe & Restro"],
  town: "Kalipur, Arambagh",
  title: "Legends Cafe & Restro at Kalipur, Arambagh",
  description:
    "Legends Cafe & Restro is on SH2 at Kalipur, open 11 to 11 by its map listing. A legend is a thing to be read, and so were the old towers around here.",
  intro: "A cafe and restaurant on SH2 at Kalipur, across the river from Arambagh.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call Legends", href: "tel:+918001548876" },
  places: [
    "Fields and rivers of Hooghly",
    "The river and Arambagh",
    "Where the roads meet",
    "Legends on SH2",
  ],
  sections: [
    {
      as: "sheets",
      id: "signs",
      menu: "The towers",
      on: "paper",
      title: "Legends: things to be read",
      lead: "The word comes from Latin for what ought to be read. Around here, some of that stood very tall.",
      chapters: [
        {
          title: "Words with arms",
          text: [
            "A visual telegraph spelled out messages with moving arms on a tower. The next tower read them through a telescope and passed them on.",
          ],
          picture: {
            name: "signal-print",
            alt: "Old Dutch print with a drawing of a signal with two arms worked by men with ropes",
            caption: "A Dutch print of 1794 explaining a French signal machine",
          },
        },
        {
          title: "Calcutta to Chunar",
          text: [
            "The East India Company ran a line of these towers from Calcutta to Chunar. In clear weather a message made the trip in about 50 minutes.",
            "The line was given up in 1828. Several towers declined to leave.",
          ],
          picture: {
            name: "tower-brick",
            alt: "Tall round brick tower with small holes and a plant growing from its side",
            caption: "A signal tower on the way from Arambagh to Gourhati",
          },
        },
        {
          title: "One in a paddy field",
          text: [
            "Parbatichak, near Arambagh, still has its tower, standing among the crops. Goghat has another, which people there call Girja, the church.",
          ],
          picture: {
            name: "tower-fields",
            alt: "A brick tower in green fields seen from above, with houses and a river behind",
            caption: "The signal tower at Parbatichak, near Arambagh",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "key",
      menu: "The key",
      on: "deep",
      title: "The key to this legend",
      lead: "On a map, the legend is the box that says what each sign means. Here is the one for this table.",
      offers: [
        { name: "11 to 11", detail: "Every day of the week, by the map listing." },
        { name: "Seats outdoors", detail: "Marked on the map listing. Read the sky as you like." },
        { name: "Takeaway", detail: "For legends that are better told at home." },
        { name: "Chinese and North Indian", detail: "The kitchens named on its Justdial listing." },
        { name: "Special biryani", detail: "Recommended in Justdial's summary of reviews." },
        { name: "Butter garlic fish", detail: "Recommended there too. No telescope required." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "The arrows",
      title: "Arrows, no telescope needed",
      lead: "Each one points the true way from the door, which is quicker than waving at a tower.",
      stops: [
        "Netaji Mahavidyalaya",
        ["Arambag", "Arambag station"],
        ["Goghat", "Goghat station"],
        "Kamarpukur",
        "Jayrambati",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "Seven days, the same legend",
      lead: "Eleven in the morning to eleven at night, on SH2 at Kalipur.",
      note: "Hours are from the map listing. To be sure, ring 80015 48876.",
    },
  ],
  ending: { as: "roof", line: "Now read the menu" },
  address: ["SH2, Goghat I", "Hooghly, West Bengal 712602"],
  phone: { label: "80015 48876", href: "tel:+918001548876" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/way/1504079968" },
    { label: "The shop's Facebook page", href: "https://www.facebook.com/legendsarambagh/" },
    {
      label: "Justdial listing",
      href: "https://www.justdial.com/Hooghly/Legends-Cafe-Restro-Near-Kalipur-Railway-Bridge-Arambagh/9999PXX33-XX33-250125172534-D8B3_BZDET",
    },
    { label: "Wiktionary on legend", href: "https://en.wiktionary.org/wiki/legend" },
    {
      label: "Live History India on the signal towers",
      href: "https://www.livehistoryindia.com/story/cover-story/mysterious-towers-relics-of-the-visual-telegraph",
    },
    {
      label: "Rangan Datta on the Arambagh towers",
      href: "https://rangandatta.wordpress.com/2013/07/17/semaphore-towers-a-pre-telegram-communication-system/",
    },
  ],
};

export default story;
