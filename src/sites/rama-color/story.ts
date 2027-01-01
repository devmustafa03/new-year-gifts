import type { Story } from "@/story/story";

const story: Story = {
  theme: "tangerine",
  photos: "natural",
  opening: "panel",
  name: ["Rama Color", "Photo Processors"],
  town: "Greater Kailash, New Delhi",
  title: "Rama Color Photo Processors, M Block Market, Greater Kailash",
  description:
    "A photo shop in M Block Market, Greater Kailash, with Color in its name. The story runs from three layers of film to an emerald on the village next door.",
  intro: "A photo shop and studio in M Block Market, Greater Kailash, New Delhi.",
  action: { label: "Call the studio", href: "tel:+911141634244" },
  places: ["Delhi and the Yamuna", "South Delhi", "Around M Block Market", "The studio's roof"],
  sections: [
    {
      as: "beside",
      id: "colour",
      menu: "Colour",
      on: "paper",
      title: "Color is in the name",
      lead: "One word of the name has been keeping scientists busy for centuries.",
      chapters: [
        {
          title: "White light comes apart",
          text: [
            "In 1672 Isaac Newton told the Royal Society what a prism does: it spreads white light into colours, each bent by its own amount. He counted seven.",
          ],
          picture: {
            name: "spectrum",
            alt: "Line diagram of rays passing through a triangular prism and a lens between a card and a column of small circles",
            caption: "A diagram of light through a prism",
          },
        },
        {
          title: "Three are enough",
          text: [
            "In 1861 James Clerk Maxwell showed a ribbon in colour by combining pictures taken through red, green and blue filters.",
          ],
          picture: {
            name: "ribbon",
            alt: "Early colour photograph of a tartan ribbon tied in a bow against a dark green ground",
            caption: "Maxwell's tartan ribbon, 1861",
          },
        },
        {
          title: "Three layers, one film",
          text: [
            "Colour film stacks three layers. The one that sees blue makes a yellow dye, green makes magenta and red makes cyan. Each answers in its opposite.",
          ],
          picture: {
            name: "lab",
            alt: "A yellow and red Kodak postal pouch printed with the addresses of processing laboratories",
            caption: "A Kodak pouch for posting film to a laboratory",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "emerald",
      on: "deep",
      title: "Next door to an emerald",
      text: "Greater Kailash I went up on the fields of Zamrudpur and Devli Gaon. Zamrud is a word for emerald, though the village is said to be named for a noble, Zamarud Khan.",
      picture: {
        name: "emerald",
        alt: "A green six sided crystal standing in pale rock against black",
        caption: "An emerald in its rock, from Muzo in Colombia",
      },
    },
    {
      as: "poster",
      id: "work",
      menu: "The work",
      on: "field",
      title: "Weddings, in every colour going",
      lead: "What the studio's Weddingwire listing offers. It dates the firm to 1995.",
      offers: [
        { name: "Weddings", detail: "Photographs and video, traditional and candid." },
        { name: "Pre wedding shoots", detail: "The rehearsal, with better light." },
        { name: "Albums", detail: "Where the colours go to stay." },
        { name: "Photo booth", detail: "For guests who have been waiting to pose." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way is the emerald village",
      lead: "Each arrow points the true way from the door. The Zamrudpur tomb is the one to look for.",
      stops: [
        "Zamrudpur Tomb",
        "Minar Restaurant",
        ["SCI International Hospital", "SCI Hospital"],
        "Eco Park",
        "Shree Atal Park",
        "N Block Market",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Shop 60, M Block Market",
      lead: "M-60, Greater Kailash I. Bring your best colours.",
      note: "Opening hours are not on the map. Ring 011 4163 4244 before setting out.",
    },
  ],
  ending: { as: "roof", line: "Color, as the name says" },
  address: ["M-60, M Block Market", "Greater Kailash I, New Delhi 110048"],
  phone: { label: "011 4163 4244", href: "tel:+911141634244" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11101285430" },
    {
      label: "The studio on Weddingwire",
      href: "https://www.weddingwire.in/wedding-photographers/rama-color-photo-processors--e235213",
    },
    {
      label: "Wikipedia on Greater Kailash",
      href: "https://en.wikipedia.org/wiki/Greater_Kailash",
    },
    { label: "Rana Safvi on Zamrudpur", href: "https://ranasafvi.com/trampled-graves/" },
    {
      label: "Wiktionary on zamarrud",
      href: "https://en.wiktionary.org/wiki/%D8%B2%D9%85%D8%B1%D8%AF",
    },
    {
      label: "Wikipedia on colour photography",
      href: "https://en.wikipedia.org/wiki/Color_photography",
    },
    { label: "Wikipedia on Newton's Opticks", href: "https://en.wikipedia.org/wiki/Opticks" },
  ],
};

export default story;
