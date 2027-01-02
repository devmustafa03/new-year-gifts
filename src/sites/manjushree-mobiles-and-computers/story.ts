import type { Story } from "@/story/story";

const story: Story = {
  theme: "sky",
  photos: "natural",
  opening: "window",
  name: ["Manjushree", "Mobiles & Computers"],
  town: "Kushtagi",
  title: "Manjushree Mobiles and Computers, Vidyanagar, Kushtagi",
  description:
    "A mobile and computer shop at 6 Vidyanagar, Kushtagi, with a name that also belongs to a figure of wisdom who carries a book.",
  intro: "A mobile phone and computer shop at 6 Vidyanagar in Kushtagi.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919945665594" },
  places: ["Around Kushtagi", "Kushtagi town", "Around Vidyanagar", "The shop's door"],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "A bright name in a learned spot",
      lead: "Vidya is knowledge and nagar is a town. A fine address for a name that keeps company with wisdom.",
      chapters: [
        {
          title: "Beautiful, with glory",
          text: [
            "That is one translation of Manjushri, a Buddhist figure of wisdom. The shop's name may also simply be somebody's own.",
            "Tradition gives him a sword that cuts through ignorance, and a book. People bring puzzles to a phone counter too.",
          ],
          picture: {
            name: "manjushri",
            alt: "Painting of a crowned figure seated cross-legged on a high throne, with white elephants and clouds around",
            caption: "Manjushri, painted in China in the Ming dynasty",
          },
        },
        {
          title: "The book",
          text: [
            "The book he carries is on the Perfection of Wisdom. Books once travelled on palm leaves, like this one written in Kannada: a few lines to a leaf, and no battery.",
          ],
          picture: {
            name: "palm-leaf",
            alt: "A brown palm leaf strip with lines of scratched Kannada writing and a hole in the middle",
            caption: "A palm leaf written in Kannada",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "Two kinds of clever machine",
      lead: "The listing says it plainly: mobiles and computers.",
      offers: [
        { name: "Mobiles", detail: "The small one, which is always in a hand when it stops." },
        { name: "Computers", detail: "The larger one, which waits for a deadline to stop." },
        { name: "Friday off", detail: "By its listing, open Saturday to Thursday, ten to eight." },
        {
          name: "A number to ring",
          detail: "99456 65594. Ask before carrying the whole computer in.",
        },
      ],
    },
    {
      as: "lit",
      id: "fruit",
      on: "field",
      title: "Many small parts, neatly packed",
      text: "Kushtagi taluk grows plenty of pomegranates. Each is full of tiny pieces in close rows, and opens without a screwdriver.",
      picture: {
        name: "pomegranates",
        alt: "A wooden cart heaped with pomegranates, two of them split open to show red seeds",
        caption: "Pomegranates for sale in Hyderabad",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from Vidyanagar",
      lead: "Each one points the true way from the door. Two banks stand within a hundred metres.",
      stops: [
        "Axis Bank",
        "State Bank of India",
        "KSRTC Bus Stand",
        "Taluk court",
        ["Kushtagi Government Hospital", "Government Hospital"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Bring the puzzle here",
      lead: "6 Vidyanagar, Kushtagi. Closed on Fridays, by its listing.",
      note: "Coming from the bus stand or further? Ring 99456 65594 first.",
    },
  ],
  ending: { as: "roof", line: "Clear as day" },
  address: ["6 Vidyanagar", "Kushtagi, Karnataka 583277"],
  phone: { label: "99456 65594", href: "tel:+919945665594" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4584806589" },
    { label: "Wikipedia on Manjushri", href: "https://en.wikipedia.org/wiki/Manjushri" },
    {
      label: "Wiktionary on vidya",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B5%E0%A4%BF%E0%A4%A6%E0%A5%8D%E0%A4%AF%E0%A4%BE",
    },
    {
      label: "Wiktionary on nagar",
      href: "https://en.wiktionary.org/wiki/%E0%A4%A8%E0%A4%97%E0%A4%B0",
    },
    { label: "Wikipedia on Kushtagi", href: "https://en.wikipedia.org/wiki/Kushtagi" },
  ],
};

export default story;
