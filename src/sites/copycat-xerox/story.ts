import type { Story } from "@/story/story";

const story: Story = {
  theme: "carmine",
  photos: "natural",
  opening: "panel",
  name: ["Copycat", "Xerox"],
  town: "Tathawade, Pune",
  title: "Copycat Xerox, copies and prints at Tathawade, Pune",
  description:
    "A copy shop on Ashok Nagar Road, Tathawade, named with a schoolyard insult that turns out to be a fine job title.",
  intro: "A copy and print shop on Ashok Nagar Road in Tathawade, Pune.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the copy shop", href: "tel:+919595967387" },
  places: ["Pune and around", "Tathawade", "Ashok Nagar Road", "Copycat's door"],
  sections: [
    {
      as: "years",
      id: "again",
      menu: "The word",
      on: "paper",
      title: "Copycat was not a compliment",
      lead: "The word began as a taunt. Then copying got quicker, cleaner and entirely respectable.",
      chapters: [
        {
          year: "1887",
          title: "An insult",
          text: [
            "The writer Constance Cary Harrison put “you are a copy cat” into a book, as a taunt from some boys. Over this shop it reads more like a promise.",
          ],
          picture: {
            name: "cat-mirror",
            alt: "Japanese print of a white cat peering at its own reflection in a black box",
            caption: "A cat and its copy, Japanese print of the 1820s",
          },
        },
        {
          year: "1938",
          title: "The first one",
          text: [
            "In Astoria, New York, Chester Carlson and Otto Kornei copied one line: “10.-22.-38 ASTORIA”. The date and the place. Nobody said it was gripping.",
            "The method was later named xerography, Greek for dry writing.",
          ],
        },
        {
          year: "1959",
          title: "One button",
          text: [
            "The Xerox 914 was shown to the world, making copies on plain paper at the press of a button. One of its two demonstration machines caught fire. The next copy went better.",
          ],
          picture: {
            name: "xerox-914",
            alt: "Buttons and a counting dial on an old brown copying machine",
            caption: "A Xerox 914 in a museum in Delaware",
          },
        },
        {
          year: "Today",
          title: "A trade of its own",
          text: [
            "Most Indians still say xerox for a photocopy, whoever made the machine. This shop put both in its name: the cat and the xerox.",
          ],
          picture: {
            name: "model-d",
            alt: "Black and white photograph of an early copying machine in several boxes on a bench",
            caption: "An early Xerox Model D, photographed in Ohio",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "What gets copied here",
      lead: "Send a file ahead and collect it at the counter. The paper does the rest.",
      offers: [
        { name: "Black and white", detail: "The original recipe." },
        { name: "Colour", detail: "For charts that insist on being pie." },
        { name: "One side or two", detail: "Your choice, and so is the paper size." },
        { name: "Send it ahead", detail: "Upload and pay on PrintAnywhere, then collect." },
        {
          name: "Your order number",
          detail: "Say it at the counter. No copying your neighbour's.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "paper",
      title: "Originals, all within a walk",
      lead: "Each arrow points the true way from the door. There is a college near enough for deadlines.",
      stops: [
        "JSPM RSCOE",
        "Rudraksh Mess",
        "Aura Cafe",
        "Rangabhumi Hall",
        ["Katraj - Dehu Road Bypass", "Katraj to Dehu bypass"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Six days, then no copies",
      lead: "Ashok Nagar Road, Tathawade, near JSPM College.",
      note: "One listing shuts an hour earlier, at 9. Late with a deadline? Ring 95959 67387.",
    },
  ],
  ending: { as: "roof", line: "Often imitated. Happily" },
  address: ["Ashok Nagar Road, near JSPM College", "Tathawade, Pune 411033"],
  phone: { label: "95959 67387", href: "tel:+919595967387" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13968353894" },
    {
      label: "The shop on PrintAnywhere",
      href: "https://printanywhere.in/print-shops/pune/copycat-copiers",
    },
    {
      label: "Harry Seitz on copycat",
      href: "https://harryseitz.substack.com/p/the-etymology-of-copycat",
    },
    { label: "Wiktionary on copycat", href: "https://en.wiktionary.org/wiki/copycat" },
    {
      label: "Wikipedia on Chester Carlson",
      href: "https://en.wikipedia.org/wiki/Chester_Carlson",
    },
    { label: "Wikipedia on xerography", href: "https://en.wikipedia.org/wiki/Xerography" },
    { label: "Wikipedia on Xerox", href: "https://en.wikipedia.org/wiki/Xerox" },
  ],
};

export default story;
