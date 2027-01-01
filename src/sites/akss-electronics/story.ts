import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "panel",
  name: ["AKSS", "Electronics"],
  town: "Old Delhi",
  title: "AKSS Electronics, parts in Old Lajpat Rai Market, Delhi",
  description:
    "Battery boards, WiFi modules and timers from AKSS Electronics in Old Lajpat Rai Market, across from the Red Fort.",
  intro: "An electronic parts seller in Old Lajpat Rai Market, across from the Red Fort in Delhi.",
  action: { label: "Call the shop", href: "tel:+919910185274" },
  places: [
    "Delhi and the Yamuna",
    "Old Delhi and the Red Fort",
    "Around Lajpat Rai Market",
    "The shop's corner of the market",
  ],
  sections: [
    {
      as: "sheets",
      id: "count",
      menu: "The count",
      on: "ground",
      title: "Every cell gets counted",
      lead: "AKSS lists battery boards: small clerks that watch the cells in a pack. The clerks have ancestors.",
      chapters: [
        {
          title: "1800: a stack of discs",
          text: [
            "Alessandro Volta piled up metal discs with salty wet card between them, and described the result in a letter to London.",
            "Nothing watched over it. Counting the discs was the owner's job.",
          ],
          picture: {
            name: "pile",
            alt: "A tall column of stacked metal discs held between glass rods on a round wooden base",
            caption: "A voltaic pile of the nineteenth century, Wellcome Collection",
          },
        },
        {
          title: "1895: a bell, no wire",
          text: [
            "At Calcutta's Town Hall, Jagadish Chandra Bose sent waves through two walls. At the far end a bell rang and some gunpowder went off.",
            "A WiFi module is quieter about it.",
          ],
          picture: {
            name: "microwave",
            alt: "A wooden box with a brass tube, a black round table and a dial meter on a display shelf",
            caption: "Bose's microwave apparatus at the Bose Institute museum, Kolkata",
          },
        },
        {
          title: "The man with the bell",
          text: ["Bose signed off “Yours sincerely”. The bell had already made the point."],
          picture: {
            name: "bose",
            alt: "Black and white portrait of a man in round spectacles, signed Yours Sincerely J. C. Bose",
            caption: "J. C. Bose, from a book of 1920",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "market",
      on: "paper",
      title: "First came the radios",
      text: "Punjabi refugees built this market after 1947, facing the Red Fort. It became the place in Delhi to buy a radio. Few radios are left on sale; the spare parts stayed.",
      picture: {
        name: "lahori-gate",
        alt: "The red sandstone gate of a fort with two domed towers and a flag, and a crowd on the open ground before it",
        caption: "The Lahori Gate of the Red Fort",
      },
    },
    {
      as: "ledger",
      id: "parts",
      menu: "The parts",
      on: "deep",
      title: "Small parts, exact numbers",
      lead: "From the shop's IndiaMART list. Ring to ask what is in stock today.",
      offers: [
        {
          name: "BMS boards",
          detail: "3S and 4S, for three or four cells in a row. No cell gets to slip past.",
        },
        {
          name: "Charging modules",
          detail: "TP4056 and TP5100. Names only a soldering iron could love.",
        },
        {
          name: "WiFi modules",
          detail: "ESP32 and NodeMCU, for things that would like to be heard from.",
        },
        {
          name: "Voltage converters",
          detail: "LM2596S step-down boards. More volts in than out.",
        },
        {
          name: "Timers and meters",
          detail:
            "Digital timers, and a meter for temperature and damp. Something else that counts.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Count your steps from here",
      lead: "Every arrow points the true way from the shop's pin on the map.",
      stops: [
        ["Pracheen Shree Durga Mandir", "Durga Mandir"],
        ["Lal Quila Metro Station", "Lal Quila metro"],
        "Lahori Gate",
        "Gurdwara Sis Ganj Sahib",
        ["Sri Digambar Lal Jain Temple", "Lal Jain Temple"],
        "Delhi GPO",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Find the right counter",
      lead: "Old Lajpat Rai Market, opposite Durga Mandir.",
      note: "A market has many counters and listings give more than one shop number. Ring first: 99101 85274 or 99101 75274.",
    },
  ],
  ending: { as: "roof", line: "All present and counted" },
  address: ["Old Lajpat Rai Market, Chandni Chowk", "Delhi 110006"],
  phone: { label: "99101 85274", href: "tel:+919910185274" },
  sources: [
    {
      label: "The shop's IndiaMART page",
      href: "https://www.indiamart.com/aksselectronicsnewdelhi/",
    },
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12741761055" },
    {
      label: "The Patriot on Lajpat Rai Market",
      href: "https://thepatriot.in/heritage/world-radio-day-how-radios-disappeared-from-lajpat-rai-market-45529",
    },
    {
      label: "Wikipedia on battery management",
      href: "https://en.wikipedia.org/wiki/Battery_management_system",
    },
    { label: "Wikipedia on the voltaic pile", href: "https://en.wikipedia.org/wiki/Voltaic_pile" },
    {
      label: "Wikipedia on J. C. Bose",
      href: "https://en.wikipedia.org/wiki/Jagadish_Chandra_Bose",
    },
  ],
};

export default story;
