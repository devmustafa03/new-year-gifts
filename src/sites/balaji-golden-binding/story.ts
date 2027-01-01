import type { Story } from "@/story/story";

const story: Story = {
  theme: "oxblood",
  photos: "natural",
  opening: "window",
  name: ["Balaji", "Golden Binding"],
  town: "Patel Chest, Delhi",
  title: "Balaji Golden Binding on Shreya Mishra Marg, Delhi University",
  description:
    "A copy and binding shop by Delhi University. A page about the gold a thesis puts on last, and the long line of book covers before it.",
  intro: "A copy shop with golden binding in its name, on Shreya Mishra Marg, Delhi.",
  action: { label: "Call the binder", href: "tel:+919811123564" },
  places: ["Delhi and the Yamuna", "North Delhi", "By the university", "The binder's door"],
  sections: [
    {
      as: "sheets",
      id: "covers",
      menu: "Covers",
      title: "Every book wants a skin",
      lead: "The Hindi word jild means a book's binding, and also skin. It came by way of Persian, from Arabic.",
      chapters: [
        {
          title: "Gold travels west",
          text: [
            "Europe learned gold tooling from the Islamic world in the 15th century. Gold on leather is still what a fine book likes to wear.",
            "This red one was bound with a flap around a book of medicine. It would feel at home near a chest institute.",
          ],
          picture: {
            name: "red-flap",
            alt: "A dark red leather book cover with a gold medallion in the middle and gold corners",
            caption: "Cover of a medical compendium, Iran, 1484, Walters Art Museum",
          },
        },
        {
          title: "Poems, fully dressed",
          text: [
            "This cover holds a Mughal copy of a book of poems, made in 1602. The cover itself is younger, from the nineteenth century. Nobody left much of it plain.",
          ],
          picture: {
            name: "mughal-cover",
            alt: "A book cover crowded with fine gold and green flowering patterns inside gold borders",
            caption: "Cover of a Mughal book of poems, Walters Art Museum",
          },
        },
        {
          title: "Even the horses",
          text: [
            "An Ottoman book about horses got green leather and a gold vase of flowers. No horse on the front. Binders have their own ideas.",
          ],
          picture: {
            name: "green-cover",
            alt: "A dark green book cover with a gold vase of flowers inside a gold frame",
            caption: "Cover of an Ottoman book on horses, Walters Art Museum",
          },
        },
      ],
    },
    {
      as: "spread",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Your title, in gold",
      lead: "For a thesis, golden binding usually means a hard cover with the lettering stamped in gold.",
      picture: {
        name: "letter-stamps",
        alt: "A cardboard box divided into small squares, each holding a metal letter stamp",
        caption: "Brass letter stamps for lettering book covers",
      },
      offers: [
        { name: "Golden binding", detail: "It is the shop's own name, so ask for it by name." },
        {
          name: "Copies",
          detail: "The map lists a copy shop. A thesis rarely wants to be an only child.",
        },
        {
          name: "A spelling check",
          detail: "This one is yours to do. Gold is very hard to rub out.",
        },
      ],
    },
    {
      as: "lit",
      id: "last-day",
      on: "deep",
      title: "The last day of a thesis",
      text: "Delhi University's PhD guidelines of 2021 ask for one hard bound copy and one soft bound. Years of work, and it finally gets to stand up by itself.",
      picture: {
        name: "finishing-roll",
        alt: "Four tools with wooden handles and patterned metal wheels on a white cloth",
        caption: "Bookbinders' finishing rolls, for lines of pattern on a cover",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the bindery",
      lead: "Each one points the true way from the door. Readers and writers of theses, in all directions.",
      stops: [
        "Arts Library",
        "Braille Library",
        ["Vallabhbhai Patel Chest Institute", "The Chest Institute"],
        "Tagore Hall",
        "Miranda House",
        ["Shri Ram College of Commerce", "SRCC"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Bring the last page here",
      lead: "On Shreya Mishra Marg, by Delhi University.",
      note: "Hours aren't listed, so don't leave it to the final evening. Ring 98111 23564 or 99111 23564.",
    },
  ],
  ending: { as: "wall", line: "The End, in gold" },
  address: ["Shreya Mishra Marg", "Delhi 110007"],
  phone: { label: "98111 23564", href: "tel:+919811123564" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14107341439" },
    {
      label: "Delhi University's PhD guidelines",
      href: "https://www.du.ac.in/uploads/new-web/exam/10112021_Guidelines%20for%20Ph.D%20Thesis%20Submission.pdf",
    },
    {
      label: "Wiktionary on jild",
      href: "https://en.wiktionary.org/wiki/%E0%A4%9C%E0%A4%BF%E0%A4%B2%E0%A5%8D%E0%A4%A6",
    },
    { label: "Wikipedia on bookbinding", href: "https://en.wikipedia.org/wiki/Bookbinding" },
    { label: "Printster on thesis printing", href: "https://printster.in/print/thesis-print" },
  ],
};

export default story;
