import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "sill",
  name: ["Aj Fashion", "Corner"],
  town: "Muniguda, Rayagada",
  title: "Aj Fashion Corner, clothes on Main Road, Muniguda",
  description:
    "A clothes shop on Main Road, Muniguda, near the Niyamgiri hills, where an embroidered shawl carries the shape of the peaks.",
  intro: "A clothes shop on Main Road in Muniguda, near the Niyamgiri hills.",
  light: {
    open: "Open until {until} by its listing, {left} from now.",
    closed: "Shut by its listing. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919776977651" },
  places: ["Muniguda among the hills", "Muniguda town", "Along Main Road", "The shop's door"],
  sections: [
    {
      as: "sheets",
      id: "hills",
      menu: "The hills",
      title: "Wear the skyline",
      lead: "Up in Niyamgiri, Dongria Kondh women embroider a shawl called the kapdaganda.",
      chapters: [
        {
          title: "Peaks in thread",
          text: [
            "Its triangles, called kudi linga, echo the peaks of the hills. The cloth starts coarse and off white, and the hills are stitched on.",
          ],
          picture: {
            name: "hill-one",
            alt: "Terraced green fields in a valley between two steep wooded hills",
            caption: "Fields between the Niyamgiri hills",
          },
        },
        {
          title: "Green, then yellow",
          text: [
            "As one local teacher, Gobardhan Wadaka, explains it, green stands for the forest and yellow for turmeric, which grows widely up there.",
          ],
          picture: {
            name: "hill-two",
            alt: "Bright rice fields with a wooded hill rising behind them",
            caption: "Rice fields below a hill in Niyamgiri",
          },
        },
        {
          title: "No rush order",
          text: [
            "One shawl can take one to three months, fitted around farm and home. In January 2024 it was given a Geographical Indication tag.",
          ],
          picture: {
            name: "hill-four",
            alt: "A river running past green fields, with hazy hills and a pylon behind",
            caption: "A river in the Niyamgiri hills",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "today",
      menu: "Today",
      on: "deep",
      title: "Aj is a good day for it",
      lead: "In Hindi, aj means today. The map also lists the shop under Ajit Nayak, so read it as you like.",
      offers: [
        {
          name: "Clothes",
          detail: "What the shop is there for. A shawl in three months is another matter.",
        },
        {
          name: "From nine to ten",
          detail: "Listed as open every day, 9 in the morning to 10 at night.",
        },
        { name: "Ring first", detail: "97769 77651. Ask before you set out." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every way from Aj",
      lead: "Each arrow points the true way from the door. The station is the short one.",
      stops: [
        ["Muniguda", "Muniguda station"],
        "Tikarpada",
        "Niyamgiri range",
        ["Bissamcuttack", "Bissamcuttack station"],
        "Lanjigarh",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "Today, and the other six",
      lead: "R-14, Main Road, Muniguda.",
      note: "Hours are from the map listing. Ring 97769 77651 before a long trip.",
    },
  ],
  ending: { as: "roof", line: "Wear it today" },
  address: ["R-14, Main Road", "Muniguda, Odisha 765020"],
  phone: { label: "97769 77651", href: "tel:+919776977651" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/5248231621" },
    {
      label: "The Indian Tribal on the kapdaganda",
      href: "https://theindiantribal.com/2026/01/09/from-sacred-hills-to-global-shelves-can-dongria-shawl-survive-demand-for-uniformity/",
    },
    {
      label: "30 Stades on the embroiderers",
      href: "https://30stades.com/art-culture/how-dongria-kondh-women-niyamgiri-hills-are-making-kapdagandha-embroidery-chic-profitable-12537601",
    },
    { label: "Wiktionary on aj", href: "https://en.wiktionary.org/wiki/%E0%A4%86%E0%A4%9C" },
    { label: "Wikipedia on Muniguda", href: "https://en.wikipedia.org/wiki/Muniguda" },
  ],
};

export default story;
