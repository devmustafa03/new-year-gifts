import type { Story } from "@/story/story";

const story: Story = {
  theme: "walnut",
  photos: "natural",
  opening: "sill",
  name: ["Amrit", "Book Company"],
  town: "Connaught Place, New Delhi",
  title: "Amrit Book Company, a bookshop in Connaught Place",
  description:
    "A family bookshop at N-21 Connaught Place since 1936, with a name that means deathless. In 1948 it published The Untouchables by B. R. Ambedkar.",
  intro: "A family bookshop at N-21 Connaught Place, New Delhi, since 1936.",
  action: { label: "Call the bookshop", href: "tel:+911123317331" },
  places: ["Delhi and the Yamuna", "New Delhi's circle", "Connaught Place", "The bookshop's roof"],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "The name means deathless",
      lead: "The shop opened in 1936 and is still open, which is the name doing its work.",
      chapters: [
        {
          title: "A cousin of ambrosia",
          text: [
            "Amrit is the drink of immortality, and the Sanskrit word means not dead. English ambrosia is a distant relative, which makes this a good address for food for thought.",
          ],
          picture: {
            name: "novels",
            alt: "Painting of many yellow and green books heaped on a pink tablecloth",
            caption: "Piles of French Novels, by Vincent van Gogh",
          },
        },
        {
          title: "Three generations in",
          text: [
            "The portrait behind the counter is of the founder, a Mr Nullay from Punjab. His son took over after him, and his grandsons mostly run the shop now. Restaurateurs have offered generous rent for the place over the years. “We like books”, the grandsons told The Delhi Walla.",
          ],
          picture: {
            name: "old-books",
            alt: "Painting of worn books and loose pages on a wooden table with a lute leaning on the wall",
            caption: "Old books, painted by Jan Davidsz. de Heem around 1628",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "ambedkar",
      on: "deep",
      menu: "The publisher",
      title: "It published Ambedkar",
      text: "In 1948 this shop brought out The Untouchables, B. R. Ambedkar's book on how untouchability began. He was India's law minister then, and one of the shop's early customers.",
      picture: {
        name: "ambedkar",
        alt: "Black and white photograph of B. R. Ambedkar in round glasses at a desk, holding a pen over large sheets of paper",
        caption: "B. R. Ambedkar in 1950",
      },
    },
    {
      as: "poster",
      id: "shelves",
      menu: "The shelves",
      on: "paper",
      title: "Some of what is on the shelves",
      lead: "A wide choice in Hindi, says a visit in 2026. For a particular title, ring and ask.",
      offers: [
        { name: "Hindi novels", detail: "Rag Darbari and Ret Samadhi among them." },
        { name: "World classics", detail: "Jane Austen and García Márquez, in Hindi." },
        { name: "Philosophy" },
        { name: "Yoga" },
        { name: "Guidebooks" },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "ground",
      title: "Most arrows lead to lunch",
      lead: "The map is thick with places to eat around N-21. The bookshop feeds the other appetite.",
      stops: [
        "DS Dosa Factory",
        "Starbucks",
        "McDonald's",
        "United Coffee House",
        ["Rajiv Chowk Metro Gate No 5", "Metro, gate 5"],
        ["Barakhambha Road", "Barakhamba Road metro"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Turn the page at N-21",
      lead: "N-21 Outer Circle, opposite Scindia House.",
      note: "Listings say it opens at 11 and disagree about closing time, so ring 011 2331 7331 first.",
    },
  ],
  ending: {
    as: "picture",
    line: "To be continued",
    picture: {
      name: "librarian",
      alt: "Painting of a figure made entirely of books, with an open book for hair, beside a curtain",
      caption: "The Librarian, by Giuseppe Arcimboldo",
    },
  },
  address: ["N-21 Outer Circle, Connaught Place", "New Delhi 110001"],
  phone: { label: "011 2331 7331", href: "tel:+911123317331" },
  sources: [
    {
      label: "The Delhi Walla on the shop, 2026",
      href: "https://thedelhiwalla.blog/2026/01/21/city-landmark-amrit-book-company-connaught-place-2/",
    },
    {
      label: "The Delhi Walla on the shop, 2017",
      href: "https://thedelhiwalla.blog/2017/11/29/city-hangout-amrit-book-company-connaught-place/",
    },
    {
      label: "The 1948 book at Open Library",
      href: "https://openlibrary.org/works/OL63229W/The_untouchables",
    },
    { label: "LBB on the shop", href: "https://lbb.in/delhi/amrit-book-company-6b23db/" },
    {
      label: "DforDelhi on the shop",
      href: "https://dfordelhi.in/lets-go-back-time-81-years-old-bookstore-town/",
    },
    {
      label: "Wiktionary on amrit",
      href: "https://en.wiktionary.org/wiki/%E0%A4%85%E0%A4%AE%E0%A5%83%E0%A4%A4",
    },
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/6404118986" },
  ],
};

export default story;
