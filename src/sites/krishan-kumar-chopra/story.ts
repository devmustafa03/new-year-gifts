import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "banner",
  name: ["Krishan Kumar", "Chopra"],
  town: "Berli Kalan, Rewari",
  title: "Krishan Kumar Chopra, hardware on Jatusana Road, Berli Kalan",
  description:
    "A hardware shop on Jatusana Road in Berli Kalan, in the district where an 1855 steam engine is still looked after.",
  intro: "A hardware shop on Jatusana Road in Berli Kalan, Rewari district.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919813462338" },
  places: [
    "The fields of Rewari district",
    "Berli Kalan and its neighbours",
    "The village",
    "The shop's door",
  ],
  sections: [
    {
      as: "years",
      id: "engine",
      menu: "The engine",
      on: "paper",
      title: "An engine that would not retire",
      lead: "Rewari looks after the Fairy Queen. She is a good argument for keeping the right part handy.",
      chapters: [
        {
          year: "1855",
          title: "Built in Leeds",
          text: [
            "Kitson, Thompson and Hewitson built her in England. Her job was pulling mail trains between Howrah and Raniganj.",
          ],
        },
        {
          year: "1909",
          title: "Put on a plinth",
          text: [
            "She went on show outside Howrah station and stayed until 1943. Standing still is easy on the parts.",
          ],
        },
        {
          year: "1997",
          title: "Steam up again",
          text: [
            "The railway works at Perambur in Chennai put her back in working order. The plate on her side calls it a resurrection, and dates it to the December before.",
          ],
          picture: {
            name: "plaque",
            alt: "Brass plate reading Fairy Queen EIR 22 on green paintwork above a large yellow 22",
            caption: "The plate on the Fairy Queen",
          },
        },
        {
          year: "2012",
          title: "No such part in stock",
          text: [
            "Some fifty parts had been found missing the year before. The works made new ones, and by December she was running.",
          ],
          picture: {
            name: "queen-waiting",
            alt: "A black and green steam engine with a gold star on its front, standing on grassy track",
            caption: "The Fairy Queen in October 2011",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "shed",
      on: "deep",
      title: "A shed that still has work",
      text: "Rewari's steam shed dates from 1893. It reopened in 2002 and is now a railway museum, 400 metres north of Rewari station. Think of a toolbox with arches.",
      picture: {
        name: "shed",
        alt: "A long grey stone shed with red-edged arches and a black steam engine in the widest one",
        caption: "The steam shed at Rewari",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "For jobs nearer than Leeds",
      lead: "Most repairs do not need a railway works. They need a hardware shop that is open.",
      offers: [
        {
          name: "Hardware",
          detail:
            "The small things a job stops without. Ask for yours by name, or bring the old one.",
        },
        {
          name: "Nine to nine",
          detail: "Every day of the week by its listing. Taps rarely drip by appointment.",
        },
        {
          name: "A call first",
          detail: "98134 62338. Ask if it is there before you set out.",
        },
        {
          name: "Jatusana Road",
          detail:
            "In Berli Kalan. Kalan means big, which is a fine thing for a village to be called.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from the counter",
      lead: "Each arrow points the true way. Rewari is the long one.",
      stops: [
        ["Berli Kalan", "Berli Kalan village"],
        ["Jatusana", "Jatusana station"],
        ["Gudiyani", "Gudiyani village"],
        ["Kosli", "Kosli station"],
        ["Rewari Junction", "Rewari Junction"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Bring the broken bit",
      lead: "Jatusana Road, Berli Kalan, Rewari district.",
      note: "Hours are from the map listing. Ring 98134 62338 if you are coming a long way.",
    },
  ],
  ending: {
    as: "picture",
    line: "Still going, with the right part",
    picture: {
      name: "fairy-queen",
      alt: "Front of a black steam engine with a red beam lettered EIR 22, under a cloudy sky",
      caption: "The Fairy Queen from the front",
    },
  },
  address: ["Jatusana Road, Berli Kalan", "Rewari, Haryana 123401"],
  phone: { label: "98134 62338", href: "tel:+919813462338" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/5829078785" },
    {
      label: "Wikipedia on the Fairy Queen",
      href: "https://en.wikipedia.org/wiki/Fairy_Queen_(locomotive)",
    },
    {
      label: "Wikipedia on the Rewari museum",
      href: "https://en.wikipedia.org/wiki/Rewari_Railway_Heritage_Museum",
    },
    {
      label: "Wiktionary on kalan",
      href: "https://en.wiktionary.org/wiki/%E0%A4%95%E0%A4%B2%E0%A4%BE%E0%A4%81",
    },
  ],
};

export default story;
