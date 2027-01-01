import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "sill",
  name: ["Joshi Fax,", "Photostat & Email"],
  town: "Hajipur, Hoshiarpur",
  title: "Joshi Fax, Photostat & Email in Hajipur, near Punjab National Bank",
  description:
    "Fax, photostat and email near Punjab National Bank in Hajipur, and why the oldest word on the sign is older than the telephone.",
  intro: "A fax, photostat and email shop near Punjab National Bank in Hajipur.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Closed now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919464317200" },
  places: ["The Beas and the hills", "Hajipur and its canal", "Hajipur", "Near the bank"],
  sections: [
    {
      as: "years",
      id: "fax",
      menu: "The fax",
      on: "paper",
      title: "Your first word beat the telephone",
      lead: "Fax sounds like an office from last week. It is a good deal older than that.",
      chapters: [
        {
          year: "1843",
          title: "A clockmaker's patent",
          text: [
            "Alexander Bain, who had trained as a clockmaker, received a British patent for an electric printing telegraph. The fax starts there.",
          ],
        },
        {
          year: "1861",
          title: "Paris writes to Amiens",
          text: [
            "Giovanni Caselli's machine sent handwriting down a telegraph wire, signature and flourish included.",
          ],
          picture: {
            name: "letter",
            alt: "A handwritten French message shown twice, as written and as received",
            caption: "A message sent from Paris to Amiens in 1861",
          },
        },
        {
          year: "1865",
          title: "Open for business",
          text: [
            "A commercial fax service ran between Paris and Lyon. Banks liked it for checking signatures.",
          ],
          picture: {
            name: "engraving",
            alt: "Engraving of a tall iron machine with a long pendulum, beside a wall clock",
            caption: "Caselli's machine, drawn for a book of 1882",
          },
        },
        {
          year: "1876",
          title: "Then the telephone",
          text: [
            "Bell got his telephone patent. By then paper had been travelling by wire for years.",
          ],
        },
      ],
    },
    {
      as: "beside",
      id: "butterfly",
      on: "deep",
      title: "Butterflies, sent by wire",
      chapters: [
        {
          title: "One drawing, and its copy",
          text: [
            "Caselli's machine could send a drawing too. The copy came out paler, as copies sometimes do.",
          ],
          picture: {
            name: "drawing-sent",
            alt: "A drawing of a butterfly beside its fainter copy",
            caption: "A drawing and its pantelegraph copy, printed in 1882",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "Three ways to send a paper",
      lead: "Joshi can mean an astrologer, though it may simply be a family name. Nobody needs a forecast to send a fax.",
      offers: [
        { name: "Fax", detail: "The elder of the three, and still on the sign." },
        {
          name: "Photostat",
          detail: "Once a trademark for a copying camera of 1907. Now simply the word.",
        },
        { name: "Email", detail: "For papers that would rather not be paper." },
        {
          name: "7 in the morning to 10 at night",
          detail: "Fifteen hours, every day of the week.",
        },
        { name: "94643 17200", detail: "Ring first if the paper is urgent." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "For what will not fit in a fax",
      lead: "Which way to go from the shop's door, if you have to deliver yourself.",
      stops: [
        ["S.R.K Multispeciality Hospital & Eye Care", "S.R.K Hospital"],
        "Civil Hospital",
        "Talwara",
        "Mukerian",
        "Pong Dam",
        "Dasuya",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Look for the bank",
      lead: "Near Punjab National Bank, Hajipur.",
      note: "Open daily from 7 in the morning to 10 at night. The number is 94643 17200.",
    },
  ],
  ending: { as: "roof", line: "Message received" },
  address: ["Near Punjab National Bank", "Hajipur, Punjab 144221"],
  phone: { label: "94643 17200", href: "tel:+919464317200" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11228445105" },
    { label: "Wikipedia on the fax", href: "https://en.wikipedia.org/wiki/Fax" },
    {
      label: "Wikipedia on Alexander Bain",
      href: "https://en.wikipedia.org/wiki/Alexander_Bain_(inventor)",
    },
    { label: "Wikipedia on the pantelegraph", href: "https://en.wikipedia.org/wiki/Pantelegraph" },
    { label: "Wikipedia on the telephone", href: "https://en.wikipedia.org/wiki/Telephone" },
    {
      label: "Wikipedia on the Photostat",
      href: "https://en.wikipedia.org/wiki/Photostat_machine",
    },
    {
      label: "Wiktionary on joshi",
      href: "https://en.wiktionary.org/wiki/%E0%A4%9C%E0%A5%8B%E0%A4%B6%E0%A5%80",
    },
  ],
};

export default story;
