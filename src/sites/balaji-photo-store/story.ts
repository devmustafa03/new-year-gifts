import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "window",
  name: ["Balaji Photo", "Store"],
  town: "Khammam",
  title: "Balaji Photo Store on Old Club Road, Khammam",
  description:
    "A photo shop on Old Club Road in Khammam, near a hill fort whose stone doorways frame the city like pictures.",
  intro: "A photo shop on Old Club Road in Khammam, about half a kilometre from the fort.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919441748105" },
  places: ["Khammam and its river", "Khammam town", "Around Old Club Road", "The shop's door"],
  sections: [
    {
      as: "sheets",
      id: "frames",
      menu: "The frames",
      on: "paper",
      title: "Framed by the fort",
      lead: "Up the granite hill from Old Club Road, the old stones keep composing pictures.",
      chapters: [
        {
          title: "Portrait",
          text: [
            "A stone doorway stands upright around a patch of sky. The fort's foundation is dated to 950, so the frame has had time to settle.",
          ],
          picture: {
            name: "fort-doorway",
            alt: "Stone steps rising to a tall square doorway between walls of large granite blocks",
            caption: "A doorway in Khammam Fort",
          },
        },
        {
          title: "Landscape",
          text: [
            "Two walls step aside and the whole city fits between them. Khammam, nicely centred, and nobody had to ask it to hold still.",
          ],
          picture: {
            name: "city-in-gap",
            alt: "White city buildings seen between two rough stone walls, with a railing below",
            caption: "Khammam from the fort, between two walls",
          },
        },
        {
          title: "With a roof on",
          text: [
            "Further up, slim posts and a roof do the same job in thinner lines. The view is the city again, with bare trees at the sides.",
          ],
          picture: {
            name: "pavilion",
            alt: "A metal roofed shelter on bare rock, framing a distant city and leafless trees",
            caption: "A shelter on Khammam Fort, looking over the city",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "climb",
      on: "deep",
      title: "The long way to a good view",
      text: "Steps lead from the street up to walls that are 40 to 80 feet high. The hill is called Stambhadri, one of the older names of Khammam itself.",
      picture: {
        name: "fort-top",
        alt: "Stone steps between broken pillars, with a leafless tree on the rock behind",
        caption: "At the top of Khammam Fort",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "For pictures of your own",
      lead: "The map lists a photo shop at 9-3-104. Ring before you come for something in particular.",
      offers: [
        {
          name: "Photo goods",
          detail: "The trade of the house. The scenery up the hill is free.",
        },
        {
          name: "Canon cameras",
          detail:
            "Justdial lists a Canon dealer at this door, as Balaji Electronics and Photo Goods.",
        },
        {
          name: "A name before Canon",
          detail:
            "Canon's 1934 trial camera was the Kwanon, named for the Buddhist goddess of mercy.",
        },
        {
          name: "One telephone",
          detail: "94417 48105. Quicker than the climb.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "What is just out of shot",
      lead: "Each arrow points the true way from the door. The bus station is the nearer of the two rides.",
      stops: [
        ["Indira Gandhi statue", "Indira Gandhi statue"],
        ["TSRTC City Bus Station , Khammam", "City bus station"],
        "Sreenivasa Theatre",
        ["Khammam", "Khammam station"],
        ["Khammam Muncipality", "Municipality"],
        ["Kaman Bazaar", "Kaman Bazaar"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Twelve hours, six days",
      lead: "9-3-104 Old Club Road. Monday to Saturday, ten in the morning to ten at night, by the map.",
      note: "Ring 94417 48105 before a long trip, and before any Sunday one.",
    },
  ],
  ending: {
    as: "picture",
    line: "Now, about your picture",
    picture: {
      name: "city-from-fort",
      alt: "A wide view over the flat roofs and trees of a city under a hazy blue sky",
      caption: "Khammam seen from the fort",
    },
  },
  address: ["9-3-104 Old Club Road", "Khammam, Telangana 507001"],
  phone: { label: "94417 48105", href: "tel:+919441748105" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4223993892" },
    {
      label: "Justdial listing at the same address",
      href: "https://www.justdial.com/Khammam/Balaji-Electronics-and-Photo-Goods-Bus-Stand-Back-Side-Khammam-Ho/9999P8742-8742-100623193018-T6E7_BZDET",
    },
    { label: "Wikipedia on Khammam Fort", href: "https://en.wikipedia.org/wiki/Khammam_Fort" },
    { label: "Wikipedia on Khammam", href: "https://en.wikipedia.org/wiki/Khammam" },
    { label: "Canon on its logo", href: "https://global.canon/en/corporate/logo/" },
  ],
};

export default story;
