import type { Story } from "@/story/story";

const story: Story = {
  theme: "quarry",
  photos: "natural",
  opening: "sill",
  name: ["R.P. Trading", "Co"],
  town: "Jail Road, Meerut",
  title: "R.P. Trading Co, locks and safes on Jail Road, Meerut",
  description:
    "A dealer in door locks and safes on Jail Road, Meerut, and a short history of keeping things shut.",
  intro: "A dealer in door locks and safes on Jail Road in Meerut.",
  action: { label: "Call the shop", href: "tel:+919412203351" },
  places: ["Meerut and its fields", "North-east Meerut", "Around Jail Road", "The shop's door"],
  sections: [
    {
      as: "years",
      id: "locks",
      menu: "Locks",
      on: "deep",
      title: "A lock shop, on Jail Road",
      lead: "The street brings its own sense of security. The rest has taken people a while to work out.",
      chapters: [
        {
          year: "Old",
          title: "Rome and China",
          text: [
            "Among the earliest designs is the warded lock, known in ancient China and Rome. Inside are ridges, and only a key cut to miss them will turn.",
          ],
          picture: {
            name: "lock-drawing",
            alt: "Line drawing of the inside of a door lock, with its springs, bolts and key",
            caption: "A lock and its key, from a Czech encyclopaedia of 1908",
          },
        },
        {
          year: "1870",
          title: "Aligarh takes it up",
          text: [
            "This is the year of Johnson & Co, Aligarh's first English lock firm. The city is still famous for its locks.",
          ],
          picture: {
            name: "old-padlocks",
            alt: "Several old iron padlocks of different shapes hung in a museum case",
            caption: "Russian padlocks of the seventeenth century, in a museum",
          },
        },
        {
          year: "1897",
          title: "Godrej begins",
          text: [
            "Ardeshir Godrej is its founder. The firm, set up in Bombay, patented a lock that works without springs. Most of the locks this shop lists carry the name.",
          ],
        },
      ],
    },
    {
      as: "lit",
      id: "safe",
      menu: "The safe",
      on: "paper",
      title: "The pearls were fine",
      text: "After a fire in 1914, one survivor reported that the family's pearls had sat in a Godrej safe and come out still shining. As testimonials go, it is hard to beat.",
      picture: {
        name: "strongbox",
        alt: "The open iron lid of a strong box, covered inside with linked bolts and levers",
        caption: "The lid of a Russian strong box, Arkhangelsk: all of it is lock",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "What gets locked here",
      lead: "From the shop's own trade listing. Bring the door's measurements, and the door's opinion if it has one.",
      offers: [
        {
          name: "Mortise door locks",
          detail: "The kind that lives inside the door and minds its business.",
        },
        { name: "Rim locks", detail: "The kind that sits on the face of it, where all can see." },
        { name: "Digital and biometric locks", detail: "For people who have lost enough keys." },
        {
          name: "Home lockers",
          detail: "Godrej digital lockers, listed in sizes of 8, 15 and 30 litres.",
        },
      ],
      picture: {
        name: "keys",
        alt: "Three small flat keys tied on lengths of string",
        caption: "Keys, before anybody loses them",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Neighbours who also lock up",
      lead: "A police post and banks within a few minutes. Each arrow points the true way from the door.",
      stops: [
        ["Jail Chungi Police chowki", "Police chowki"],
        "Canara Bank",
        "Post Office Savings Bank",
        "Central Bank of India",
        "Indian Bank",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Here is where the keys are",
      lead: "On Jail Road, at Jail Chungi.",
      note: "Ring before setting out: 94122 03351 or 0121 406 2212.",
    },
  ],
  ending: {
    as: "picture",
    line: "Lock up behind you",
    picture: {
      name: "keyhole",
      alt: "A round iron keyhole plate screwed to a wooden door",
    },
  },
  address: ["Jail Road, Jail Chungi", "Meerut, Uttar Pradesh 250001"],
  phone: { label: "94122 03351", href: "tel:+919412203351" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13286609892" },
    {
      label: "The shop's IndiaMART page",
      href: "https://www.indiamart.com/rptradingcompany-meerut/",
    },
    { label: "Wikipedia on warded locks", href: "https://en.wikipedia.org/wiki/Warded_lock" },
    { label: "Wikipedia on Aligarh", href: "https://en.wikipedia.org/wiki/Aligarh" },
    { label: "Wikipedia on Godrej", href: "https://en.wikipedia.org/wiki/Godrej_%26_Boyce" },
  ],
};

export default story;
