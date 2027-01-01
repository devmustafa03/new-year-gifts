import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "window",
  name: ["Sira S. Periera", "Tiles & Timber"],
  town: "Chinchinim, Goa",
  title: "Sira S. Periera, Tiles & Timber at Second Palvem, Chinchinim",
  description:
    "Tiles and timber at 267 Second Palvem, Chinchinim. Two words that between them make a Goan roof, followed here from the top down.",
  intro: "A tile and timber business at 267 Second Palvem, Chinchinim, in South Goa.",
  light: {
    open: "Open until {until}, {left} from now, by its map listing.",
    closed: "Shut by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call about tiles", href: "tel:+918322863073" },
  places: [
    "Salcete and the sea",
    "Chinchinim and the River Sal",
    "Around Second Palvem",
    "The door at number 267",
  ],
  sections: [
    {
      as: "beside",
      id: "roof",
      menu: "The roof",
      on: "paper",
      title: "Two words make a roof",
      lead: "A traditional Goan roof is pitched, framed in wood and covered in clay. The name of this shop has both halves.",
      chapters: [
        {
          title: "Put together",
          text: [
            "Red tiles above, painted wood below, and between the wood a great many small panes that are not glass.",
          ],
          picture: {
            name: "window",
            alt: "A blue wooden window with striped shell panels under a roof of red clay tiles",
            caption: "A window in a Goan village, photographed in 2010",
          },
        },
        {
          title: "Tiles",
          text: [
            "In 1865 a Basel Mission works in Mangalore began making an interlocking tile. It needed fewer tiles to cover the same roof.",
            "Lighter roofs followed, and Mangalore tiles are now a familiar sight on Goan ones.",
          ],
          picture: {
            name: "tile",
            alt: "An old clay roof tile stamped 1868, P. Albuquerque and Sons, Tile Works",
            caption: "A Mangalore tile of 1868, from another works in the same trade",
          },
        },
        {
          title: "Timber",
          text: [
            "Before it is a beam, a frame or a wooden ceiling, it is somebody like this. Teak, looking pleased with itself.",
          ],
          picture: {
            name: "teak",
            alt: "Coloured botanical plate of teak with broad leaves and a tall head of small white flowers",
            caption: "Teak, from a 1795 book on Coromandel coast plants",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "shells",
      menu: "The shells",
      on: "deep",
      title: "Where the glass should be",
      text: "In 1616 the traveller Pyrard de Laval noted Goan windows with no glass: “very fine and straight oyster shells are used”. Cut small and slid into wooden frames, they let in soft light and keep the glare out.",
      picture: {
        name: "shell-panes",
        alt: "Daylight glowing through rows of small shell panes between dark wooden bars",
        caption: "Shell windows from Goa, seen from indoors",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The yard",
      on: "paper",
      title: "What the name says",
      lead: "The map files it under hardware. The name is more exact.",
      offers: [
        { name: "Tiles", detail: "The part of a house that meets the monsoon first." },
        { name: "Timber", detail: "The part that holds the first part up, and gets less credit." },
        {
          name: "Every day",
          detail: "8 in the morning to 6.30 in the evening, by the map listing.",
        },
        { name: "A telephone", detail: "0832 2863073. Ask for your size before you set out." },
      ],
    },
    {
      as: "lit",
      id: "name",
      on: "deep",
      title: "The tamarind theory",
      text: "One account traces Chinchinim to chinch, Konkani for tamarind, once plentiful here. Another traces it to Chinchinath, a deity of one of its old temples.",
      picture: {
        name: "tamarind",
        alt: "Coloured engraving of a striped squirrel on a flowering tamarind branch with two pods",
        caption: "Indian squirrel and tamarind, from Oriental Memoirs, 1813",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "From the door",
      lead: "Each arrow points the true way. Most of these neighbours live under a roof of some kind.",
      stops: [
        ["Dr. Subhash Nagzekar Hospital", "Dr. Nagzekar Hospital"],
        ["St. Mary's of the Angels High School", "St. Mary's High School"],
        ["Our Lady of Hope Church", "Hope Church"],
        "Post Office",
        ["Holy Cross(Sant Khuris)", "Holy Cross"],
        "CRC Grounds",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Number 267, Second Palvem",
      lead: "The same hours every day of the week, by the map listing.",
      note: "Ring 0832 2863073 before bringing anything large to carry things home in.",
    },
  ],
  ending: {
    as: "picture",
    line: "Both words, one roof",
    picture: {
      name: "church",
      alt: "A white church with two domed towers, small red awnings and a signboard over the door",
      caption: "The church at Chinchinim, a few minutes' walk away",
    },
  },
  address: ["267 Second Palvem", "Chinchinim, Goa 403715"],
  phone: { label: "0832 2863073", href: "tel:+918322863073" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4553661989" },
    { label: "Enray directory", href: "https://enray.org/in/goa/category/retail/" },
    {
      label: "Wikipedia on Mangalore tiles",
      href: "https://en.wikipedia.org/wiki/Mangalore_tiles",
    },
    {
      label: "Drapehaus on Goan houses",
      href: "https://drapehaus.in/journal/portuguese-houses-in-goa",
    },
    {
      label: "Rajan Parrikar on shell windows",
      href: "https://blog.parrikar.com/2011/03/28/windows-of-nacre/",
    },
    {
      label: "ItsGoa on Goan houses",
      href: "https://itsgoa.com/culture/goan-traditional-architecture-and-style-dive-into-the-pa",
    },
    { label: "Wikipedia on Chinchinim", href: "https://en.wikipedia.org/wiki/Chinchinim" },
  ],
};

export default story;
