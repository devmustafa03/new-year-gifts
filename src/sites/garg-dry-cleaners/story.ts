import type { Story } from "@/story/story";

const story: Story = {
  theme: "linen",
  photos: "natural",
  opening: "window",
  name: ["Garg", "Dry Cleaners"],
  town: "Arjunganj, Lucknow",
  title: "Garg Dry Cleaners, dyers and darner in Arjunganj, Lucknow",
  description:
    "Dry cleaning, dyeing and darning on Green City Road in Arjunganj, Lucknow. A page about the kind of work that is best when nobody can see it.",
  intro: "A dry cleaner, dyer and darner on Green City Road in Arjunganj, Lucknow.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Closed for now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+917355091163" },
  places: ["Lucknow and the Gomti", "The south-east of the city", "Arjunganj", "Green City Road"],
  sections: [
    {
      as: "beside",
      id: "vanish",
      menu: "Vanishing",
      on: "paper",
      title: "Good work disappears",
      lead: "Lucknow has long known that some jobs are finished only when a thing has gone.",
      chapters: [
        {
          title: "The blue lines",
          text: [
            "A chikan piece starts with a pattern printed from blocks. The embroiderer sews over it. Then the piece is washed, carefully, until no trace of the print is left.",
          ],
          picture: {
            name: "chikan-front",
            alt: "White embroidered flower over a blue printed pattern, held in a pink embroidery ring",
            caption: "Chikan being worked over its printed pattern, Lucknow",
          },
        },
        {
          title: "The hole",
          text: [
            "A rafoogar, a darner, does the same trick with damage. Holes and cuts are worked until they are almost invisible. Applause is rare, because nobody can tell where to look.",
          ],
          picture: {
            name: "darning-plate",
            alt: "Engraving of a square darn, showing threads woven across a hole",
            caption: "A cashmere darn, from a needlework book of 1885",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "Three trades in one name",
      lead: "Each is there for a different kind of trouble.",
      offers: [
        {
          name: "Dry cleaning",
          detail: "For the things you would rather not argue with a bucket about.",
        },
        {
          name: "Dyeing",
          detail: "A second colour for a cloth that has had enough of its first.",
        },
        {
          name: "Darning",
          detail: "For the hole you found five minutes before leaving. Bring it earlier.",
        },
      ],
    },
    {
      as: "lit",
      id: "rafu",
      on: "paper",
      title: "Rafu has come a long way",
      text: "The Hindi word came from Persian, and Persian had it from Arabic, where it meant mending so fine it hardly shows. A good rafoogar studies the weave first, then matches it thread by thread.",
      picture: {
        name: "sampler",
        alt: "Old embroidered sampler with woven patches in green, pink and blue and small red flowers",
        caption: "A sampler of 1813 with pattern darning, now in New York",
      },
    },
    {
      as: "signpost",
      id: "way",
      menu: "The way",
      title: "Hard to miss, unlike the darns",
      lead: "Every arrow points the true way from the door.",
      stops: [
        "Omaxe Hazratganj",
        ["BRSABV Ekana Cricket Stadium", "Ekana Cricket Stadium"],
        "Janeshwar Mishra Park",
        ["La Martinière College, Lucknow", "La Martinière College"],
        ["Lucknow Charbagh", "Charbagh station"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Bring it in, holes and all",
      lead: "On Green City Road, opposite the V4U Hyundai service station.",
      note: "The listing says ten to seven, all week. A call first costs less than a wasted trip.",
    },
  ],
  ending: { as: "wall", line: "Nobody will know" },
  address: ["Green City Road, Arjunganj", "Lucknow, Uttar Pradesh 226002"],
  phone: { label: "73550 91163", href: "tel:+917355091163" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14460175614" },
    {
      label: "Enray's directory",
      href: "https://enray.org/in/uttar-pradesh/lucknow/category/retail/",
    },
    {
      label: "Wikipedia on chikan",
      href: "https://en.wikipedia.org/wiki/Chikan_(embroidery)",
    },
    { label: "Wikipedia on the rafoogar", href: "https://en.wikipedia.org/wiki/Rafoogar" },
    {
      label: "The Better India on darning",
      href: "https://thebetterindia.com/culture/rafoogari-invisible-darning-india-saree-repair-artisans-12911958",
    },
    {
      label: "Wiktionary on rafu",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B0%E0%A4%AB%E0%A4%BC%E0%A5%82",
    },
  ],
};

export default story;
