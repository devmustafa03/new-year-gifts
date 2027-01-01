import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  photos: "natural",
  opening: "panel",
  name: ["Niyaz", "Fashion"],
  town: "Mandawali, Delhi",
  title: "Niyaz Fashion, women's traditional clothes in Mandawali",
  description:
    "Women's traditional clothes in Mandawali Fazalpur, Delhi. Niyaz can mean a need or a gift, and the day here comes in two sittings.",
  intro: "A shop for women's traditional clothes in Mandawali Fazalpur, Delhi.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919911016172" },
  places: ["Delhi and the Yamuna", "East of the river", "Mandawali Fazalpur", "The shop's door"],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "One name, two reasons to shop",
      lead: "In Persian it can be a need, a wish or a gift. Clothes manage to be all of them.",
      chapters: [
        {
          title: "Niyaz, the need",
          text: [
            "Something to wear is about as plain a need as there is. The mirror may have further requirements.",
          ],
          picture: {
            name: "wool-shawl",
            alt: "A deep red shawl with orange crossed bands and blocks of pale stitched patterns",
            caption: "A Punjabi bridal shawl, Honolulu Museum of Art",
          },
        },
        {
          title: "Niyaz, the gift",
          text: [
            "In Punjab, phulkari embroidery went into a bride's trousseau, with pieces given by her father, her uncles and her mother-in-law.",
            "The word means flower work. Nobody in the family could claim to have brought a dull present.",
          ],
          picture: {
            name: "bridal-shawl",
            alt: "An orange cloth covered in rows of pink, yellow and white stitched arrowheads",
            caption: "A phulkari bridal shawl, Honolulu Museum of Art",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "break",
      menu: "The break",
      on: "deep",
      title: "Two sittings a day",
      text: "Morning runs from half past ten to two. Evening runs from five to ten. What the three hours between are for is the shop's business. Sanjay Lake, to the south, would be one idea.",
      picture: {
        name: "sanjay-lake",
        alt: "Green trees leaning over the water of a lake under a pale sky",
        caption: "Sanjay Lake, Delhi",
      },
    },
    {
      as: "ledger",
      id: "shop",
      menu: "The shop",
      on: "paper",
      title: "What the name is selling",
      lead: "Need it or mean to give it, the counter is the same.",
      picture: {
        name: "phulkari-hanging",
        alt: "A tall maroon cloth stitched with rows of pale diamonds and a border of round medallions",
        caption: "Phulkari work from Punjab, Cleveland Museum of Art",
      },
      offers: [
        {
          name: "Traditional wear",
          detail: "The listing says traditional. Your wardrobe may say about time.",
        },
        { name: "For women", detail: "Also for anyone sent out to find a present for one." },
        { name: "Ground floor", detail: "At 301, Block B, on the ground floor by its listing." },
        { name: "A phone", detail: "99110 16172. Ring to ask before you set out." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "If you arrive at three",
      lead: "The evening sitting starts at five. Every arrow points the true way from the door.",
      stops: [
        ["Bank of Baroda", "Bank of Baroda"],
        "Pratap Library",
        "Urdu Study Centre",
        ["Buddh Bazar", "Buddh Bazar"],
        "DDA Park",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Before two or after five",
      lead: "The same two sittings, all seven days, by its map listing.",
      note: "301, Block B, Mandawali Fazalpur. Holidays can change things, so ring first: 99110 16172.",
    },
  ],
  ending: { as: "roof", line: "Needed or given" },
  address: ["301 Block B, Mandawali Fazalpur", "Delhi 110092"],
  phone: { label: "99110 16172", href: "tel:+919911016172" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11837682537" },
    {
      label: "Wiktionary on niyaz",
      href: "https://en.wiktionary.org/wiki/%D9%86%DB%8C%D8%A7%D8%B2",
    },
    { label: "Wikipedia on phulkari", href: "https://en.wikipedia.org/wiki/Phulkari" },
  ],
};

export default story;
