import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "panel",
  name: ["God Sons", "Fashioners"],
  town: "Rajpura",
  title: "God Sons Fashioners, tailor at New Market in Rajpura",
  description:
    "A men's tailor at New Market, Rajpura, in a town whose township was laid out to measure, down to the width of its roads.",
  intro: "A men's tailor at New Market in Rajpura.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Closed now. Opens {when} at {opens}.",
  },
  action: { label: "Call the tailor", href: "tel:+917017495249" },
  places: ["Rajpura among its fields", "Rajpura town", "The planned streets", "Around the shop"],
  sections: [
    {
      as: "years",
      id: "town",
      menu: "The town",
      on: "paper",
      title: "Your town was cut to measure",
      lead: "A good tailor starts with numbers. So did a large part of Rajpura.",
      chapters: [
        {
          year: "1949",
          title: "A township is ordered",
          text: [
            "An ordinance set up a new township at Rajpura, to shelter people who had been displaced from the princely state of Bahawalpur.",
          ],
        },
        {
          year: "1951",
          title: "The first scheme",
          text: [
            "The township board began its first scheme, and empty measurements became addresses.",
          ],
        },
        {
          year: "1954",
          title: "Acres and widths",
          text: [
            "A board act followed. About 1,165 acres were developed to a plan, with roads of 100, 60, 40 and 30 feet.",
          ],
          picture: {
            name: "rajpura",
            alt: "Green fields seen from above with the town of Rajpura along the horizon",
            caption: "Rajpura from across its fields",
          },
        },
        {
          year: "1985",
          title: "And a tailor",
          text: [
            "This is the year Justdial gives for God Sons. Roads are measured once. A customer is a longer job.",
          ],
        },
      ],
    },
    {
      as: "sheets",
      id: "cut",
      menu: "The cut",
      on: "deep",
      title: "Tailor means one who cuts",
      lead: "The English word goes back through old French to a Latin word for a cutting.",
      chapters: [
        {
          title: "Shears first",
          text: [
            "Around 1570 Giovanni Battista Moroni painted a tailor looking up, shears in hand, as if someone had just walked in. It hangs in London.",
          ],
          picture: {
            name: "moroni",
            alt: "Painting of a young tailor in a cream doublet holding shears over dark cloth",
            caption: "The Tailor by Moroni, National Gallery, London",
          },
        },
        {
          title: "The room and the tools",
          text: [
            "A French encyclopaedia of 1763 drew the whole workshop, with sitters on the table and shears in several sizes underneath.",
          ],
          picture: {
            name: "tools",
            alt: "Engraving of a busy tailor's workshop above drawings of shears and a sewing box",
            caption: "The tailor's workshop and tools, engraved in 1763",
          },
        },
        {
          title: "A man in pieces",
          text: [
            "The same book lays a garment out flat, piece by numbered piece. It only looks like a puzzle until somebody who knows sews it up.",
          ],
          picture: {
            name: "patterns",
            alt: "Engraving of numbered pattern pieces of a garment laid out flat",
            caption: "Pattern pieces for clothing, engraved in 1763",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "Bring the man to be measured",
      lead: "God Sons is listed as a men's tailor, at New Market.",
      offers: [
        { name: "Tailoring for men", detail: "The trade the shop is listed under." },
        {
          name: "Monday to Saturday",
          detail: "10 in the morning to 8 at night. Sunday, the shears rest.",
        },
        { name: "70174 95249", detail: "Ring ahead if there is a wedding on the calendar." },
        { name: "gs.mens.fashion", detail: "The shop's name on Instagram." },
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Your fitting is at New Market",
      lead: "#5 New Market, Rajpura.",
      note: "One directory also gives an address on K.S.M Road, so ring 70174 95249 before a first visit.",
    },
  ],
  ending: { as: "roof", line: "Measure twice, visit once" },
  address: ["#5 New Market", "Rajpura, Punjab 140401"],
  phone: { label: "70174 95249", href: "tel:+917017495249" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13928787396" },
    {
      label: "Justdial's listing",
      href: "https://www.justdial.com/Patiala/GOD-Sons-Fashioner-Near-Govt-Girl-High-School-Rajpura/9999P1762-1762-100927123625-E2U2_BZDET",
    },
    {
      label: "Punjab planning report on Rajpura",
      href: "https://puda.punjab.gov.in/sites/default/files/rajpura_report.pdf",
    },
    { label: "Wiktionary on tailor", href: "https://en.wiktionary.org/wiki/tailor" },
  ],
};

export default story;
