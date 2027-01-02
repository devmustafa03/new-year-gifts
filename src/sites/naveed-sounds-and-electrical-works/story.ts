import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "panel",
  name: ["Naveed Sounds &", "Electrical Works"],
  town: "Hanamkonda",
  title: "Naveed Sounds and Electrical Works, Hanamkonda",
  description:
    "Sound for marriages, birthdays and annual functions, and electrical works, on St. Peter school road in Hanamkonda.",
  intro: "Sound and electrical works on St. Peter school road in Hanamkonda.",
  light: { open: "Open now, and by its map listing at every hour." },
  action: { label: "Call for sound", href: "tel:+919849071877" },
  places: ["Hanamkonda and Warangal", "Hanamkonda", "Gokul Nagar", "The sound shop"],
  sections: [
    {
      as: "sheets",
      id: "check",
      menu: "The check",
      on: "paper",
      title: "One, two. One, two.",
      lead: "No event starts until somebody has said it. Here is a sound check of the town.",
      chapters: [
        {
          title: "One",
          text: [
            "Hanamkonda was the Kakatiya capital before the seat moved to Warangal. The town has had big occasions for a while.",
          ],
          picture: {
            name: "kalathoranam",
            alt: "A tall plain stone gateway over a tree shaded road with a motorbike passing through",
            caption: "A Kakatiya style arch near Padmakshi hill",
          },
        },
        {
          title: "Two",
          text: [
            "The Thousand Pillar Temple, usually dated to 1163, stands under three kilometres east of the shop.",
          ],
          picture: {
            name: "thousand-pillar",
            alt: "A dark carved stone temple on a raised platform with sandy ground around it",
            caption: "The Thousand Pillar Temple, Hanamkonda",
          },
        },
        {
          title: "Testing",
          text: [
            "Seen from a hill, the town is quiet. Down at street level it has weddings to get through.",
          ],
          picture: {
            name: "chowrasta",
            alt: "A town of low buildings seen across trees from a hillside, beside a rocky slope",
            caption: "Towards Hanumakonda Chowrasta from Padmakshi hill, 2022",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "occasions",
      menu: "Occasions",
      on: "deep",
      title: "Things worth turning up for",
      lead: "The shop's own trade listing names the days it brings sound to.",
      offers: [
        { name: "Marriages" },
        { name: "Anniversaries" },
        { name: "Birthdays" },
        { name: "Annual functions" },
        { name: "Events" },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Within earshot",
      lead: "Each arrow points the true way from the door. Whether they can hear you is another matter.",
      stops: [
        ["St. Peter's Central High School", "St. Peter's High School"],
        "Sri Matha Hotel",
        "Fika Cafe",
        "Canara Bank",
        "Rajiv Park",
        ["District Court Warangal", "District Court"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Bring the date",
      lead: "St. Peter school road, Gokul Nagar, Hanamkonda.",
      note: "Listed as open all day and night. Ring 98490 71877 before setting out.",
    },
  ],
  ending: { as: "wall", line: "Sound check complete" },
  address: ["St. Peter school road, Gokul Nagar", "Hanamkonda, Telangana 506001"],
  phone: { label: "98490 71877", href: "tel:+919849071877" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4332811189" },
    {
      label: "The shop's IndiaMART listing",
      href: "https://www.indiamart.com/naveed-sounds-electrical-work/",
    },
    { label: "Wikipedia on Hanamkonda", href: "https://en.wikipedia.org/wiki/Hanamkonda" },
    {
      label: "Wikipedia on the Thousand Pillar Temple",
      href: "https://en.wikipedia.org/wiki/Thousand_Pillar_Temple",
    },
  ],
};

export default story;
