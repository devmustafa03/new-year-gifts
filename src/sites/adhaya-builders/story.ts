import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "sill",
  name: ["Adhaya", "Builders"],
  town: "Dhupguri, Dooars",
  title: "Adhaya Builders, building materials on BDO Road, Dhupguri",
  description:
    "Cement, TMT bars, roofing sheets and hardware on BDO Road, Dhupguri, in the Dooars, a name that means doors.",
  intro: "Building materials and hardware on BDO Road, Ward 10, Dhupguri.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call about materials", href: "tel:+917908704260" },
  places: [
    "Dhupguri and the braided river",
    "The town and its railway",
    "The roads around the shop",
    "By the door on BDO Road",
  ],
  sections: [
    {
      as: "beside",
      id: "doors",
      menu: "The doors",
      on: "paper",
      title: "Building in the land of doors",
      lead: "Dhupguri lies in the Dooars. The word means doors, so a builder here has a lot to live up to.",
      chapters: [
        {
          title: "Two boards, one shop",
          text: [
            "A yellow one above for the cement, a blue one below for the name. Nobody can say they walked past by mistake.",
          ],
          picture: {
            name: "signs",
            alt: "A shopfront with glass doors under a yellow Ambuja Cement board and a blue Adhaya Builders board",
            caption: "Adhaya Builders on BDO Road",
          },
        },
        {
          title: "Eighteen ways in",
          text: [
            "The Dooars are named for doors, and count eighteen passes between the hills of Bhutan and the plains.",
            "This town has one name, written three ways on its station board.",
          ],
          picture: {
            name: "station",
            alt: "Yellow station board reading Dhupguri in Hindi, Bengali and English beside railway tracks",
            caption: "The board at Dhupguri station",
          },
        },
        {
          title: "Stones, on the move",
          text: [
            "The Jaldhaka flows past the west of town. It starts up in Sikkim, passes through Bhutan and comes down into the plains.",
            "Rivers shift their stones about for free. Anyone building a wall has to be more organised.",
          ],
          picture: {
            name: "stones",
            alt: "White water running between boulders and a bank of pebbles, with leaves hanging in front",
            caption: "The Jaldhaka river in West Bengal",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "materials",
      menu: "Materials",
      on: "deep",
      title: "Start at the bottom",
      lead: "The counter on BDO Road covers the job in roughly the order a builder needs it.",
      offers: [
        {
          name: "Cement",
          detail: "Ambuja. The shop is an authorised retailer, by the yellow board upstairs.",
        },
        { name: "TMT bars", detail: "The steel that goes inside the concrete and gets no credit." },
        { name: "Roofing sheets", detail: "For the part of the house that meets the rain first." },
        { name: "Construction chemicals", detail: "The quiet helpers of a building job." },
        { name: "Hardware", detail: "The small things that send people back for a second trip." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way now?",
      lead: "Arrows from BDO Road, each pointing the true way.",
      stops: [
        ["HIMALAYAN PUBLIC SCHOOL", "Himalayan Public School"],
        "Dakshinayan Club",
        ["Dhupguri Marriage Hall", "Marriage Hall"],
        "Thana Road Stand",
        ["Dhupguri Police Station", "Police Station"],
        "Komlai River",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "Six days of building",
      lead: "BDO Road, Ward No. 10, Dhupguri. Monday to Saturday, by its map listing.",
      note: "Carrying a long list? Ring 79087 04260 first and save yourself a walk.",
    },
  ],
  ending: { as: "roof", line: "Doors come later" },
  address: ["BDO Road, Ward No. 10", "Dhupguri, West Bengal 735210"],
  phone: { label: "79087 04260", href: "tel:+917908704260" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/way/1550357992" },
    {
      label: "The shop's photograph and its description",
      href: "https://commons.wikimedia.org/wiki/File:ADHAYA_BUILDERS.jpg",
    },
    { label: "Wikipedia on the Dooars", href: "https://en.wikipedia.org/wiki/Dooars" },
    { label: "Wikipedia on Dhupguri", href: "https://en.wikipedia.org/wiki/Dhupguri" },
    {
      label: "Wikipedia on the Jaldhaka",
      href: "https://en.wikipedia.org/wiki/Jaldhaka_River",
    },
  ],
};

export default story;
