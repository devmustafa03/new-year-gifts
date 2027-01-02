import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  photos: "natural",
  opening: "panel",
  name: ["Nafees", "Suppliers"],
  town: "Mannurpet, Chennai",
  title: "Nafees Suppliers, hardware at Mannurpet, Chennai",
  description:
    "A hardware supplier on Swamy Street, Chennai. Nafees means fine, and in this trade fine is something you can measure.",
  intro: "A hardware supplier at 83/22B Swamy Street, Mannurpet, Chennai.",
  action: { label: "Find the door", href: "#visit" },
  places: ["West Chennai and its lakes", "Ambattur to Padi", "Around Swamy Street", "The door"],
  sections: [
    {
      as: "beside",
      id: "fine",
      menu: "Fine",
      on: "paper",
      title: "Fine, and measurably so",
      lead: "Nafees may simply be a name. It is also an Urdu word for fine, and hardware takes fine seriously.",
      chapters: [
        {
          title: "Fine, as in choice",
          text: [
            "The word came from Arabic. One Urdu dictionary gives it as “fine, nice, refined, choice”. That is a lot to live up to, next to a box of washers.",
          ],
          picture: {
            name: "pens",
            alt: "Several reed pens with cut black tips lying on a pale surface",
            caption: "Reed pens, cut for fine lettering",
          },
        },
        {
          title: "Fine, as in thread",
          text: [
            "Metric screws come coarse or fine. On an M8, coarse moves 1.25 millimetres a turn and fine moves 1 or 0.75. Mix them and neither gets far.",
          ],
          picture: {
            name: "bolts",
            alt: "A fan of dark hexagon headed bolts with different threads",
            caption: "Bolts with different kinds of thread",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "parts",
      menu: "The parts",
      on: "deep",
      title: "Small parts, exact sizes",
      lead: "From the supplier's trade catalogue. None is large, and each has one job.",
      offers: [
        { name: "Flange nuts", detail: "A nut that brings its own washer." },
        {
          name: "Machine keys",
          detail: "They stop a wheel spinning on its shaft. No lock involved.",
        },
        { name: "Dowel pins", detail: "For two parts that must meet in exactly the same place." },
        { name: "Roll pins", detail: "A pin curled from sheet metal, which grips by springing." },
        { name: "Spring plungers", detail: "A small tip on a spring, waiting for its moment." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Arrows from Swamy Street",
      lead: "Ambattur's industrial estate, set up in 1964, is near. It has over 1,500 small and medium firms.",
      stops: [
        "Ambattur Estate Bus Terminus",
        "Murugan Idli Shop",
        "SIDCO Industrial Estate",
        "Ambattur",
        "Pattaravakkam",
        "Padi",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Bring the old one along",
      lead: "83/22B Swamy Street, Mannurpet. One directory adds: near the water tank.",
      note: "A part in the hand beats a description. No hours are listed, so try the daytime.",
    },
  ],
  ending: {
    as: "picture",
    line: "Fine to the last thread",
    picture: {
      name: "thread-gauge",
      alt: "A rusty steel gauge with fans of toothed leaves for checking screw threads",
      caption: "A thread gauge, one leaf for each pitch",
    },
  },
  address: ["83/22B Swamy Street", "Mannurpet, Chennai 600050"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14323473901" },
    {
      label: "Justdial's catalogue",
      href: "https://www.justdial.com/jdmart/Chennai/Nafees-Suppliers-Near-Water-Tankopposite-Cemetry-Mannurpet/044PXX44-XX44-180316130835-S3D3_BZDET/catalogue",
    },
    { label: "Rekhta on nafis", href: "https://www.rekhta.org/urdudictionary?keyword=nafiis" },
    {
      label: "Wikipedia on metric threads",
      href: "https://en.wikipedia.org/wiki/ISO_metric_screw_thread",
    },
    {
      label: "Wikipedia on Ambattur's estate",
      href: "https://en.wikipedia.org/wiki/Ambattur_Industrial_Estate",
    },
  ],
};

export default story;
