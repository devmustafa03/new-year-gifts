import type { Story } from "@/story/story";

const story: Story = {
  theme: "mustard",
  photos: "natural",
  opening: "sill",
  name: ["SolarX Future", "Renewables"],
  town: "Kesar Nagar, Jaipur",
  title: "SolarX Future Renewables at Kesar Circle, Jaipur",
  description:
    "A solar energy shop on Muhana Mandi Road in Jaipur, a city whose founder built nineteen instruments to read the sky.",
  intro: "A solar energy shop at Kesar Circle, on Muhana Mandi Road in Jaipur.",
  action: { label: "Call the shop", href: "tel:+919680694433" },
  places: [
    "Jaipur and the country around it",
    "The south of the city",
    "Around Kesar Nagar",
    "Kesar Circle",
  ],
  sections: [
    {
      as: "sheets",
      id: "sky",
      menu: "The old kit",
      title: "Jaipur put up sun equipment early",
      lead: "Jaipur's founder also filled a yard with nineteen instruments to read the sky.",
      chapters: [
        {
          title: "One dial, two faces",
          text: [
            "The Nadi Valaya is a sundial with a face for each half of the sky, north and south. When the sun changes sides, so does the shift.",
          ],
          picture: {
            name: "nadivalaya",
            alt: "A large round red and white dial set at a slant between flights of stone steps, with visitors to one side",
            caption: "The Nadi Valaya at the Jantar Mantar, Jaipur",
          },
        },
        {
          title: "A shadow you can watch",
          text: [
            "The biggest sundial there, the Samrat Yantra, stands 27 metres high. Its shadow moves about a hand's breadth every minute. No batteries have been reported.",
          ],
          picture: {
            name: "dial",
            alt: "Close view of a round red dial with a white marble centre carrying fine lines, writing and a thin pin",
            caption: "A sun dial at the Jantar Mantar",
          },
        },
        {
          title: "Bowls, rings and a dark room",
          text: [
            "The yard also has paired bowls that map the sky, a metal ring for measuring height above the horizon, and an arc in a dark chamber that waits for noon.",
          ],
          picture: {
            name: "curved-stone",
            alt: "Curved stone structures in low sunlight, with deep shadow between them and arches behind",
            caption: "Stone and shadow at the Jantar Mantar",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "roofs",
      on: "deep",
      title: "Then the roofs joined in",
      text: "The old instruments only watched the sun. A panel puts it to work. Far out west in Rajasthan, Bhadla Solar Park does it on 2,245 megawatts' worth of ground. A roof can start smaller.",
      picture: {
        name: "station-roof",
        alt: "Rows of flat solar panels on a long blue and white railway platform roof beside a train",
        caption: "Panels on the roof of Rajkot railway station, in Gujarat",
      },
    },
    {
      as: "ledger",
      id: "ask",
      menu: "Before you call",
      on: "paper",
      title: "Before the panels go up",
      lead: "Four things worth having ready when asking about solar.",
      offers: [
        {
          name: "Last month's electricity bill",
          detail: "It says how much current you use. Memory tends to round down.",
        },
        {
          name: "The size of the roof",
          detail: "And what already lives on it: water tank, washing line, cricket ball.",
        },
        {
          name: "Where the shade falls",
          detail: "The Jantar Mantar runs on shadows. A panel would rather not.",
        },
        {
          name: "A question about net metering",
          detail: "Ask how units you send back to the grid are counted.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Arrows from Kesar Circle",
      lead: "Each one points the true way from the shop. The last long one ends among the sundials.",
      stops: [
        "Jindal Hospital",
        "Kesar Cricket Ground",
        ["Hyatt Regency Jaipur", "Hyatt Regency"],
        ["Sanganer", "Sanganer station"],
        "Neota Dam",
        "Jantar Mantar",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Shop number six, Kesar Circle",
      lead: "In Kesar Nagar, on Muhana Mandi Road.",
      note: "Ring before setting out. The number is 96806 94433.",
    },
  ],
  ending: { as: "roof", line: "Put this one to work" },
  address: ["Shop No. 6, Kesar Circle", "Kesar Nagar, Muhana Mandi Road", "Jaipur 302029"],
  phone: { label: "96806 94433", href: "tel:+919680694433" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/7294151847" },
    {
      label: "Wikipedia on the Jantar Mantar",
      href: "https://en.wikipedia.org/wiki/Jantar_Mantar,_Jaipur",
    },
    {
      label: "Wikipedia on Bhadla Solar Park",
      href: "https://en.wikipedia.org/wiki/Bhadla_Solar_Park",
    },
  ],
};

export default story;
