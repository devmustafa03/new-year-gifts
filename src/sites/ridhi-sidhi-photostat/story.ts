import type { Story } from "@/story/story";

const story: Story = {
  theme: "linen",
  photos: "natural",
  opening: "sill",
  name: ["Ridhi Sidhi", "Photostat"],
  town: "Laxmi Nagar, Delhi",
  title: "Ridhi Sidhi Photostat, a copy shop in Laxmi Nagar, Delhi",
  description:
    "A photostat shop in Laxmi Nagar, the quarter that coaches accountants, where double entry and a second copy feel like cousins.",
  intro: "A photostat and copying shop at 562, Laxmi Nagar, in East Delhi.",
  action: { label: "Call the shop", href: "tel:+919955074137" },
  places: ["Delhi and the Yamuna", "Across the river", "Laxmi Nagar", "The copy shop's door"],
  sections: [
    {
      as: "sheets",
      id: "entry",
      menu: "Two entries",
      title: "Every entry, twice",
      lead: "Laxmi Nagar coaches accountants. They write things down twice. A photostat shop can only approve.",
      chapters: [
        {
          title: "Two sides that agree",
          text: [
            "In double entry each deal goes in as a debit and again as a credit. The two totals must match. When they don't, somebody has a long evening.",
          ],
          picture: {
            name: "genoa",
            alt: "A pale ledger page with a few lines of slanting brown handwriting",
            caption: "A register of state loans, Genoa, 1485",
          },
        },
        {
          title: "Venice puts it in print",
          text: [
            "In 1494 Luca Pacioli's Summa came off a press in Venice, with the bookkeeping set out at length. Merchants had the habit already. He wrote it down.",
          ],
          picture: {
            name: "summa",
            alt: "A printed page with four columns of hands, fingers bent to show numbers from one to nine thousand",
            caption: "Counting on the fingers, a page of Pacioli's Summa",
          },
        },
        {
          title: "Then came the manuals",
          text: [
            "By 1554 Domenico Manzoni had a book called Quaderno Doppio, the double ledger. Students in Laxmi Nagar may feel it has been double ever since.",
          ],
          picture: {
            name: "quaderno",
            alt: "Engraved title page reading Quaderno Doppio, framed by carved figures and two cherubs",
            caption: "Manzoni's double ledger, Venice, 1554",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "copy",
      menu: "The copy",
      on: "deep",
      title: "The second one, please",
      text: "Before the copier there was carbon paper: write once, receive two. The photostat shop improved on it. Write nothing at all, and receive as many as you ask for.",
      picture: {
        name: "carbon",
        alt: "A hand folding back a sheet of blue carbon paper between two sheets with the same handwriting",
        caption: "Carbon paper, caught in the act",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Debit original, credit copy",
      lead: "Even the name, Ridhi Sidhi, arrives as a pair.",
      offers: [
        { name: "Photostats", detail: "It is the shop's own surname. Your page, once more." },
        { name: "The original back", detail: "Count it before you go. Any accountant would." },
        { name: "99550 74137", detail: "Ring before you carry a thick file across Laxmi Nagar." },
        { name: "98104 89368", detail: "A second number. Of course there is." },
      ],
    },
    {
      as: "signpost",
      id: "banks",
      title: "Paper country",
      lead: "The map marks fourteen banks within four hundred metres. Every arrow points the true way from the door.",
      stops: [
        "Canara Bank",
        "ICICI Bank",
        "State Bank of India",
        ["Laxmi Nagar", "Laxmi Nagar metro"],
        "Central Public School",
        "Prudent Library",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Bring it in, take two",
      lead: "562, Laxmi Nagar, Delhi 110092.",
      note: "No hours are listed, so ring first on 99550 74137 or 98104 89368.",
    },
  ],
  ending: { as: "roof", line: "The copies agree" },
  address: ["562 Laxmi Nagar", "Delhi 110092"],
  phone: { label: "99550 74137", href: "tel:+919955074137" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12564286601" },
    {
      label: "Wikipedia on Laxmi Nagar",
      href: "https://en.wikipedia.org/wiki/Laxmi_Nagar_(Delhi)",
    },
    {
      label: "Wikipedia on double entry",
      href: "https://en.wikipedia.org/wiki/Double-entry_bookkeeping",
    },
    {
      label: "Wikipedia on Pacioli's Summa",
      href: "https://en.wikipedia.org/wiki/Summa_de_arithmetica",
    },
  ],
};

export default story;
