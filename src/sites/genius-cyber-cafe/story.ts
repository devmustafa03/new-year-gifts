import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "window",
  name: ["Genius", "Cyber Cafe"],
  town: "Mahendra Park, Delhi",
  title: "Genius Cyber Cafe, Mahendra Park, Delhi",
  description:
    "An internet cafe in Mahendra Park, Delhi, with a very old name. To the Romans a genius was the guardian that arrived with you.",
  intro: "An internet cafe at M1/2 in Mahendra Park, Delhi.",
  light: {
    open: "By its map listing, open until {until}, {left} from now.",
    closed: "Shut just now, by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call the cafe", href: "tel:+919650076850" },
  places: ["North Delhi and the Yamuna", "Around Jahangirpuri", "Mahendra Park", "The cafe's door"],
  sections: [
    {
      as: "sheets",
      id: "genius",
      menu: "The name",
      title: "A cafe with a guardian",
      lead: "Before a genius was a clever person, it was a Roman idea, and a kindly one.",
      chapters: [
        {
          title: "It arrived when you did",
          text: [
            "Each person had a genius, a guardian that stayed from the hour of birth to the last day. On birthdays it was offered cakes and wine.",
          ],
          picture: {
            name: "lararium",
            alt: "Roman wall painting of a veiled figure with a horn of plenty at an altar between two dancers, with snakes below",
            caption: "A household shrine painting from Pompeii, now in Naples",
          },
        },
        {
          title: "Places had one too",
          text: [
            "A street or a house could have its own, the genius loci. Romans wrote short dedications to the genius of this place. Mahendra Park may borrow the idea.",
          ],
          picture: {
            name: "household-altar",
            alt: "Faded Roman wall painting of figures around an altar, with a snake winding up towards it",
            caption: "The house shrine of Julius Polybius, Pompeii",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "errands",
      menu: "Errands",
      on: "paper",
      title: "Errands welcome",
      lead: "These are the usual jobs for an internet cafe. Ring first to check that yours is done here.",
      offers: [
        { name: "Getting online", detail: "A computer and a connection, for a fee." },
        { name: "Printing", detail: "For the things that still insist on being paper." },
        {
          name: "Forms",
          detail: "Bring the details with you. Guardian spirits do not recall them.",
        },
        { name: "Tickets", detail: "Check the date twice before anything is printed." },
        { name: "Results", detail: "Bring your roll number and a steady hand." },
      ],
    },
    {
      as: "lit",
      id: "sarai",
      menu: "Nearby",
      on: "deep",
      title: "The old stop for travellers",
      text: "Badli ki Sarai was a travellers' inn on the Grand Trunk Road. Its rooms are gone and the gateways remain, about 550 metres from the cafe.",
      picture: {
        name: "sarai-gate",
        alt: "An old brick gateway with a pointed arch and a crenellated top, standing on a lawn",
        caption: "A gateway of Badli ki Sarai",
      },
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "Nine to nine",
      lead: "M1/2, Mahendra Park, Delhi. The hours are from its map listing.",
      note: "Another entry says weekdays only, so ring 96500 76850 before a weekend visit.",
    },
  ],
  ending: { as: "roof", line: "Genius of the place" },
  address: ["M1/2, Mahendra Park", "Delhi 110033"],
  phone: { label: "96500 76850", href: "tel:+919650076850" },
  sources: [
    { label: "The cafe's map listing", href: "https://www.openstreetmap.org/node/10756205705" },
    {
      label: "OpenAlfa on Mahendra Park",
      href: "https://streets.openalfa.in/streets/gali-16-mahendra-park-national-capital-region",
    },
    { label: "Wikipedia on the genius", href: "https://en.wikipedia.org/wiki/Genius_(mythology)" },
    {
      label: "Commons on Badli ki Sarai",
      href: "https://commons.wikimedia.org/wiki/File:Badli_ki_Sarai_Gateways.JPG",
    },
    {
      label: "Wikipedia on internet cafes",
      href: "https://en.wikipedia.org/wiki/Internet_caf%C3%A9",
    },
  ],
};

export default story;
