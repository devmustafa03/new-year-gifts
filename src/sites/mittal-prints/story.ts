import type { Story } from "@/story/story";

const story: Story = {
  theme: "oxblood",
  photos: "natural",
  opening: "window",
  name: ["Mittal", "Prints"],
  town: "Kidwai Nagar East, New Delhi",
  title: "Mittal Prints, copy shop by the Barapullah flyover",
  description:
    "A copy shop in Kidwai Nagar East, New Delhi, by a flyover whose name is a small lesson in counting.",
  intro: "A copy shop by the Barapullah flyover in Kidwai Nagar East, New Delhi.",
  action: { label: "Call the copy shop", href: "tel:+919818431445" },
  places: ["Delhi and the Yamuna", "South Delhi", "Kidwai Nagar East", "The copy shop's door"],
  sections: [
    {
      as: "lit",
      id: "bridge",
      menu: "The bridge",
      on: "deep",
      title: "Count the arches",
      text: "The flyover by the shop shares its name with an old bridge. Bara Pulah is believed to mean its twelve piers. It has eleven arches.",
      picture: {
        name: "bridge",
        alt: "An old stone bridge with pointed arches and a row of round turrets above a muddy channel",
        caption: "The Bara Pulah bridge near Nizamuddin, 2009",
      },
    },
    {
      as: "beside",
      id: "count",
      menu: "The count",
      on: "paper",
      title: "Twelve of one, eleven of the other",
      lead: "About 3.7 kilometres east of the shop stands a very patient exercise in keeping count.",
      chapters: [
        {
          title: "Printed in stone",
          text: [
            "The bridge went up in 1621 and 1622, in the reign of Jahangir, and is credited to Mihr Banu Agha. It runs about two hundred metres.",
            "Each pier carries a small tower two metres tall. The same shape, again and again, with no toner.",
          ],
          picture: {
            name: "arch",
            alt: "A pointed arch in a rough stone wall, with green leaves hanging in front",
            caption: "One of the eleven",
          },
        },
        {
          title: "Check the set",
          text: [
            "Anyone who has collected a stack of copies knows the drill. Count the pages, then count them again, because eleven looks very like twelve.",
          ],
        },
      ],
    },
    {
      as: "ledger",
      id: "copies",
      menu: "Copies",
      on: "deep",
      title: "One original, several of you",
      lead: "The map lists Mittal Prints as a copy shop. The rest of this list is friendly advice.",
      offers: [
        { name: "Copies", detail: "One page in, as many out as the form demands." },
        {
          name: "Bring the original",
          detail: "Even the best copy shop cannot copy a page left at home.",
        },
        { name: "Say how many", detail: "Then add one. Some counter somewhere will want it." },
        { name: "Ring ahead", detail: "98184 31445. Ask about paper, colour and time." },
      ],
    },
    {
      as: "lit",
      id: "schools",
      on: "paper",
      title: "Four schools, one counting lesson",
      text: "The map marks four schools within two hundred metres. Farther out stands Bade Khan's tomb, which has never once asked for a duplicate.",
      picture: {
        name: "bade-khan",
        alt: "A tall square tomb of red and grey stone with a dome, behind a lawn and railing",
        caption: "Bade Khan's tomb, Kotla Mubarakpur",
      },
    },
    {
      as: "signpost",
      id: "around",
      on: "deep",
      title: "Arrows, counted and checked",
      lead: "Each one points the true way from the shop.",
      stops: [
        ["Dariya Khan Lohani's Tomb", "Darya Khan's tomb"],
        ["Bade Khan ka Gumbad", "Bade Khan's tomb"],
        "Thyagaraj Stadium",
        ["South Extension", "South Extension metro"],
        "INA Market",
        "Lodhi Colony",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "One door, no duplicates",
      lead: "By the Barapullah Road flyover, Kidwai Nagar East, New Delhi.",
      note: "Opening hours are not listed, so ring 98184 31445 before you set out.",
    },
  ],
  ending: { as: "roof", line: "Counted, and all there" },
  address: ["Barapullah Road Flyover", "Kidwai Nagar East, New Delhi 110023"],
  phone: { label: "98184 31445", href: "tel:+919818431445" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13982741947" },
    {
      label: "Wikipedia on the Bara Pulah bridge",
      href: "https://en.wikipedia.org/wiki/Bara_Pulah_Bridge",
    },
    {
      label: "South Asia Journal on the bridge",
      href: "https://southasiajournal.net/mughal-era-engineering-emerges-as-two-arches-of-barapullah-drain-bridge-cleared-of-garbage",
    },
  ],
};

export default story;
