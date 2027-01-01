import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  photos: "natural",
  opening: "window",
  name: ["Ram Book", "Depot"],
  town: "Sangaria",
  title: "Ram Book Depot, books and notebooks on Bhagat Singh Chowk, Sangaria",
  description:
    "A bookshop on Bhagat Singh Chowk in Sangaria, opposite the State School. The square is named for a man who filled a notebook, and the shop sells them.",
  intro: "A bookshop on Bhagat Singh Chowk in Sangaria, opposite the State School.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Closed now. Opens {when} at {opens}, by its map listing.",
  },
  action: { label: "Call the book depot", href: "tel:+917240519505" },
  places: ["The fields around Sangaria", "Sangaria", "Around Bhagat Singh Chowk", "The book depot"],
  sections: [
    {
      as: "beside",
      id: "notebook",
      menu: "The notebook",
      title: "The chowk of the full notebook",
      lead: "Bhagat Singh, whose name the square carries, was a great reader. A notebook is very much a bookshop matter.",
      chapters: [
        {
          title: "Four hundred and four pages",
          text: [
            "His notebook in jail ran to 404 pages. Into it went notes, poems, and passages copied from what he was reading.",
          ],
          picture: {
            name: "in-jail",
            alt: "Black and white photograph of Bhagat Singh sitting on a cot in a jail yard",
            caption: "Bhagat Singh in jail, 1927",
          },
        },
        {
          title: "Read, then write it down",
          text: [
            "He wrote in it from September 1929 to March 1931. Afterwards it went to his family, and readers can still follow what held his attention.",
          ],
          picture: {
            name: "old-notebook",
            alt: "A worn old notebook, a yellow cloth and a folding penknife on a pale table",
            caption: "Not his: an old notebook and penknife from another drawer",
          },
        },
        {
          title: "Blank ones face the school",
          text: [
            "The State School is opposite, and the depot sells school notebooks. What goes into them is the buyer's business. Sums, mostly, one imagines.",
          ],
          picture: {
            name: "reed-pen",
            alt: "A feather quill and a pen cut from a reed lying side by side",
            caption: "A quill and a reed pen, the older way of filling a page",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "shelves",
      menu: "The shelves",
      on: "paper",
      title: "Things to fill, things to read",
      lead: "What the shop itself says it sells.",
      offers: [
        { name: "School notebooks", detail: "Page one is always the neatest." },
        {
          name: "Competition books",
          detail: "For the exam that somebody in the house is preparing for.",
        },
        { name: "NCERT and college books", detail: "From the school across the road onwards." },
        { name: "Stationery", detail: "The pen you lend and never see again starts here." },
        {
          name: "Home delivery",
          detail: "Anywhere in India, by the shop's own posts. Ring and ask.",
        },
      ],
    },
    {
      as: "beside",
      id: "town",
      menu: "The town",
      on: "deep",
      title: "Sangaria kept its school open",
      lead: "A bookshop needs readers. This town has had somebody looking after that for a long while.",
      chapters: [
        {
          title: "1932",
          text: [
            "The Jat School in Sangaria was close to shutting for want of money. Swami Keshwanand took charge, raised funds in the villages and saved it. In 1948 it became Gramothan Vidyapith.",
          ],
          picture: {
            name: "inkwells",
            alt: "Quill pens standing in a brown glass ink bottle",
            caption: "Quills and ink in a pioneer schoolhouse near Ottawa, Canada",
          },
        },
        {
          title: "And then books",
          text: [
            "He built a museum on the school grounds for rare papers and paintings. About a hundred books he either wrote or had put into Hindi.",
          ],
        },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Bring the booklist here",
      lead: "Bhagat Singh Chowk, opposite the State School. Sangaria station is about two hundred metres off.",
      note: "Ring first about a title or the hour: 72405 19505 or 89638 99054.",
    },
  ],
  ending: { as: "roof", line: "A fresh page" },
  address: ["Bhagat Singh Chowk, opposite State School", "Sangaria, Rajasthan 335063"],
  phone: { label: "72405 19505", href: "tel:+917240519505" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/10129794963" },
    {
      label: "The shop's Facebook page",
      href: "https://www.facebook.com/people/Ram-book-depot/61557410625937/",
    },
    { label: "The shop on IndiaMART", href: "https://www.indiamart.com/ram-book-depot-sangaria/" },
    {
      label: "The Better India on the jail notebook",
      href: "https://thebetterindia.com/69647/bhagat-singh-jail-diary/",
    },
    { label: "Wikipedia on Bhagat Singh", href: "https://en.wikipedia.org/wiki/Bhagat_Singh" },
    {
      label: "Wikipedia on Swami Keshwanand",
      href: "https://en.wikipedia.org/wiki/Swami_Keshwanand",
    },
  ],
};

export default story;
