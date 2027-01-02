import type { Story } from "@/story/story";

const story: Story = {
  theme: "quarry",
  photos: "natural",
  opening: "panel",
  name: ["Ellickal", "Agencies"],
  town: "Mullankunnu, Kozhikode",
  title: "Ellickal Agencies, stationery, studio and newspapers in Mullankunnu",
  description:
    "Digital studio, DTP, photostat, internet, fax, lamination, stationery and the Malayala Manorama agency, on one list in Mullankunnu.",
  intro: "Stationery, a digital studio and the Manorama agency in Mullankunnu.",
  action: { label: "Call the shop", href: "tel:+914962667078" },
  places: ["The hills of Kozhikode", "Around Maruthonkara", "Mullankunnu", "The shop's door"],
  sections: [
    {
      as: "ledger",
      id: "counter",
      menu: "The list",
      on: "paper",
      title: "Every age of paper",
      lead: "This is the shop's own list from the map. Few lists manage both a newspaper and the internet.",
      offers: [
        { name: "Digital studio", detail: "For faces that need to be on paper, or off it." },
        { name: "DTP and photostat", detail: "Type it once. Have it as many times as you like." },
        { name: "Internet and fax", detail: "Two ways to send a page without walking it there." },
        { name: "Lamination", detail: "Paper, now with a raincoat." },
        { name: "Stationery", detail: "Where every other line on this list begins." },
        { name: "Malayala Manorama", detail: "The agency for the newspaper." },
      ],
    },
    {
      as: "years",
      id: "ages",
      menu: "The ages",
      on: "deep",
      title: "The fax is older than the paper",
      lead: "The trades on the list did not arrive in the order you might guess.",
      chapters: [
        {
          year: "1843",
          title: "A Scotsman and the fax",
          text: [
            "Alexander Bain took out a British patent that began the story of sending pictures down a wire.",
          ],
          picture: {
            name: "fax-1960",
            alt: "An old fax machine with a drum, dials and a black telephone handset above it",
            caption: "A Muirhead fax machine of about 1960, in a Bern museum",
          },
        },
        {
          year: "1890",
          title: "Manorama comes out",
          text: [
            "Malayala Manorama appeared at Kottayam as a weekly of four pages. Manorama means delightful, which is a lot to ask of the news.",
          ],
        },
        {
          year: "1938",
          title: "The first dry copy",
          text: [
            "In a rented room in Queens, New York, Chester Carlson made the first xerographic copy. It read “10.-22.-38 ASTORIA” and said no more.",
          ],
          picture: {
            name: "first-copier",
            alt: "Black and white photograph of a black machine with a lens and a tall metal hood on a table",
            caption: "A replica of Carlson's original copier",
          },
        },
        {
          year: "1985",
          title: "The desk becomes a press",
          text: [
            "A laser printer and a program called PageMaker arrived, and desktop publishing, the DTP on the list, took off.",
          ],
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      title: "Every arrow from the counter",
      lead: "Each points the true way from the door. The post office is close, in case the fax sulks.",
      stops: [
        "Post office",
        ["Kerala Grameen Bank, Maruthomkara Branch", "Grameen Bank"],
        ["St.Mary's High School Maruthonkara", "St. Mary's High School"],
        ["Library Mullankunnu", "The library"],
        ["Akshaya Centre,Mullankunnu", "Akshaya Centre"],
        ["Mullankunnu Bridge", "The bridge"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Where the pages are",
      lead: "On SH59 in Mullankunnu, Kozhikode district.",
      note: "No hours are listed, so ring first: 0496 2667078 or 99460 29838.",
    },
  ],
  ending: {
    as: "picture",
    line: "All the news, on one counter",
    picture: {
      name: "river",
      alt: "A shallow river running white over flat rocks between green trees",
      caption: "The Kuttiyadi river in Janakikkad forest",
    },
  },
  address: ["SH59, Mullankunnu", "Kozhikode, Kerala 673528"],
  phone: { label: "0496 2667078", href: "tel:+914962667078" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4077860869" },
    {
      label: "Street directory for Mullankunnu",
      href: "https://streets.openalfa.in/streets/mullankunnu-chembanoda-road-mullankunnu-maruthomkara",
    },
    { label: "Wikipedia on fax", href: "https://en.wikipedia.org/wiki/Fax" },
    {
      label: "Wikipedia on Malayala Manorama",
      href: "https://en.wikipedia.org/wiki/Malayala_Manorama",
    },
    {
      label: "Wikipedia on Chester Carlson",
      href: "https://en.wikipedia.org/wiki/Chester_Carlson",
    },
    {
      label: "Wikipedia on desktop publishing",
      href: "https://en.wikipedia.org/wiki/Desktop_publishing",
    },
    {
      label: "Wiktionary on manorama",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AE%E0%A4%A8%E0%A5%8B%E0%A4%B0%E0%A4%AE",
    },
  ],
};

export default story;
