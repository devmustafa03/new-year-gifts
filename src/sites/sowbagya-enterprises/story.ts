import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  photos: "natural",
  opening: "banner",
  name: ["Sowbagya", "Enterprises"],
  town: "Vijayanagar, Bengaluru",
  title: "Sowbagya Enterprises, stationery on 21st Main Road",
  description:
    "A stationery shop on 21st Main Road by Vijayanagar, Bengaluru, in a quarter named for an empire, in a state that once wrote accounts on black cloth.",
  intro: "A stationery shop on 21st Main Road, by Vijayanagar in Bengaluru.",
  action: { label: "Find the shop", href: "#visit" },
  places: ["Bengaluru", "Vijayanagar and around", "The streets nearby", "21st Main Road"],
  sections: [
    {
      as: "beside",
      id: "black",
      menu: "The black book",
      on: "deep",
      title: "Written in white on black",
      lead: "Karnataka's old black account book was called a kadata.",
      chapters: [
        {
          title: "Cloth, paste, black",
          text: [
            "Thick cloth or board was coated in tamarind seed paste and painted black. People wrote on it in chalk. Accounts went in, and so did copies of royal grants.",
          ],
        },
        {
          title: "The other old page",
          text: [
            "Palm leaf carried writing too. It asked for a steadier hand and a narrower thought.",
          ],
          picture: {
            name: "palm-leaf",
            alt: "A brown strip of palm leaf covered in rows of Kannada writing, with a hole near the middle",
            caption: "Kannada on palm leaf. This is not a kadata",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Less tamarind these days",
      lead: "Sowbagya Enterprises is listed as a stationery shop. The rest is up to the handwriting.",
      offers: [
        { name: "Something to write on", detail: "No soaking in tamarind paste required." },
        {
          name: "Something to write with",
          detail: "For grocery lists, long division and the odd grand plan.",
        },
        {
          name: "A name to start with",
          detail: "Saubhagya means good fortune, though it may simply be somebody's name.",
        },
      ],
    },
    {
      as: "sheets",
      id: "empire",
      menu: "The empire",
      title: "Named for a city of victory",
      lead: "Vijayanagar takes its name from the Vijayanagara Empire, founded in 1336.",
      chapters: [
        {
          title: "The capital was Hampi",
          text: [
            "Boulders, a river and stone as far as anyone cares to walk. It is a long way from 21st Main Road.",
          ],
          picture: {
            name: "hampi-today",
            alt: "A wide view over green fields, a river and hills of huge boulders under a cloudy sky",
            caption: "Hampi from above, in colour",
          },
        },
        {
          title: "Sat for its portrait",
          text: ["In 1856 Alexander Greenlaw photographed the ruins. Stone is a patient sitter."],
          picture: {
            name: "virupaksha-1856",
            alt: "Old sepia photograph of a tall tiered temple tower beside walls and palm trees",
            caption: "The Virupaksha temple at Hampi, 1856",
          },
        },
        {
          title: "Columns by the water",
          text: [
            "The same year, the same camera: pavilions on Hemakuta hill, and people at the water below.",
          ],
          picture: {
            name: "gateway-1856",
            alt: "Old photograph of two open pillared stone buildings above a pool, with a few people at the water",
            caption: "Gateway and pavilion on Hemakuta hill, 1856",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "The names carried on",
      lead: "Hampi Nagar, a Krishnadevaraya bazaar. Each arrow points the true way from the shop's spot on the map.",
      stops: [
        "PF Layout",
        "M C Layout Park",
        ["Vijayanagar Bus Stand", "Bus Stand"],
        ["Vijayanagar Post office", "Post Office"],
        ["Sri Krishnadevaraya Palike Bazaar", "Krishnadevaraya Bazaar"],
        "Hampi Nagar Post Office",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Put this one in writing",
      lead: "21st Main Road, Bengaluru 560040.",
      note: "No telephone number is listed, so this one is done in person. Bring the list.",
    },
  ],
  ending: { as: "roof", line: "Good fortune, written down" },
  address: ["21st Main Road", "Bengaluru 560040"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/8178689617" },
    {
      label: "Wiktionary on saubhagya",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B8%E0%A5%8C%E0%A4%AD%E0%A4%BE%E0%A4%97%E0%A5%8D%E0%A4%AF",
    },
    {
      label: "Kamat's Potpourri on kadatas",
      href: "https://kamat.com/database/books/kareducation/palmleaf_texts.htm",
    },
    {
      label: "Wikipedia on Vijayanagar",
      href: "https://en.wikipedia.org/wiki/Vijayanagar,_Bengaluru",
    },
    {
      label: "Greenlaw's 1856 photograph",
      href: "https://commons.wikimedia.org/wiki/File:Virupaksha_Temple_Complex_1856_photo.jpg",
    },
  ],
};

export default story;
