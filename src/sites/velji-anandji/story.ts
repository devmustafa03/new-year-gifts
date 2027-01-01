import type { Story } from "@/story/story";

const story: Story = {
  theme: "oxblood",
  photos: "natural",
  opening: "window",
  name: ["Velji", "Anandji"],
  town: "Bhuj, Kutch",
  title: "M/s Velji Anandji, jeweller on VD High School Road in Bhuj",
  description:
    "A jeweller on VD High School Road in Bhuj. By its listing the day is two short openings with five hours between, so here is what stands nearby.",
  intro: "M/s Velji Anandji is a jeweller on VD High School Road in Bhuj.",
  light: {
    open: "Open until {until}, {left} from now, by its listing.",
    closed: "Shut just now. Opens {when} at {opens}, by its listing.",
  },
  action: { label: "Call the shop", href: "tel:+912832220126" },
  places: ["Kutch around Bhuj", "Bhuj", "Around VD High School Road", "The jeweller's door"],
  sections: [
    {
      as: "sheets",
      id: "gap",
      menu: "The long break",
      on: "deep",
      title: "Five hours open, five hours shut",
      lead: "By its listing the shop rests at half past twelve and returns at half past five. Bhuj can fill the gap.",
      chapters: [
        {
          title: "Look in a mirror, or several",
          text: [
            "Rao Lakhpatji built the Aina Mahal, the palace of mirrors, around 1750. It stands about 1.4 kilometres north of the shop.",
            "Anyone trying on earrings in there could check every angle at once.",
          ],
          picture: {
            name: "mirrors",
            alt: "A palace room lined with tall mirrors in carved gilt frames",
            caption: "Mirrors in the Aina Mahal, Bhuj",
          },
        },
        {
          title: "Inspect the legs of a bed",
          text: [
            "The palace keeps the bed of the Rao who built it, and its legs are pure gold. A jeweller's town would notice.",
            "The palace's chief designer, Ram Singh Malam, had spent eighteen years in Europe learning crafts.",
          ],
          picture: {
            name: "windows",
            alt: "A palace gallery with a tiled floor and windows of coloured glass",
            caption: "A gallery in the Aina Mahal",
          },
        },
        {
          title: "Walk to the water",
          text: [
            "Hamirsar Lake is named after Rao Hamir. Canals and tunnels were made to bring it water from three river systems.",
            "It is 785 metres from the door, which leaves most of five hours for sitting beside it.",
          ],
          picture: {
            name: "lake",
            alt: "A wide calm lake at dusk with trees along the far bank",
            caption: "Hamirsar Lake, Bhuj",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "What the shutter goes up on",
      lead: "The shop's Facebook page describes jewellery made by hand, to the customer's requirement.",
      offers: [
        { name: "Gold jewellery", detail: "Handmade, says the shop's page." },
        { name: "Diamond jewellery", detail: "Also by hand. The diamonds came ready made." },
        {
          name: "Made to order",
          detail: "Bring the idea. Bring it before half past twelve, or after half past five.",
        },
        {
          name: "A name people pass on",
          detail: "A Tripadvisor forum reply lists it among the older jewellers of Bhuj.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Nearby",
      on: "deep",
      title: "Places to lose an afternoon",
      lead: "Each arrow points the true way from the door. The Kutch Museum, founded in 1877, is the oldest in Gujarat.",
      stops: [
        "Town Hall",
        "Public Library",
        "Kutch Museum",
        ["Hamisar Lake", "Hamirsar Lake"],
        "Indrabai Park",
        ["Bhuj Bus Stand (private buses)", "Private bus stand"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "Mind the gap",
      lead: "VD High School Road, Bhuj. Sunday shows no opening at all.",
      note: "These are the hours of the map listing. Ring 02832 220126 before a long trip.",
    },
  ],
  ending: { as: "roof", line: "Back at half past five" },
  address: ["VD High School Road", "Bhuj, Gujarat 370001"],
  phone: { label: "02832 220126", href: "tel:+912832220126" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4272717801" },
    {
      label: "The shop's Facebook page",
      href: "https://www.facebook.com/people/Ms-Velji-Anandji/100064037020160/",
    },
    {
      label: "Tripadvisor forum on Bhuj jewellers",
      href: "https://www.tripadvisor.in/ShowTopic-g303878-i11398-k12870960-Jewelry_wholesale_and_silversmith-Bhuj_Kutch_District_Gujarat.html",
    },
    { label: "Wikipedia on the Aina Mahal", href: "https://en.wikipedia.org/wiki/Aina_Mahal" },
    { label: "Wikipedia on Hamirsar Lake", href: "https://en.wikipedia.org/wiki/Hamirsar_Lake" },
    { label: "Wikipedia on the Kutch Museum", href: "https://en.wikipedia.org/wiki/Kutch_Museum" },
  ],
};

export default story;
