import type { Story } from "@/story/story";

const story: Story = {
  theme: "spruce",
  photos: "natural",
  opening: "window",
  name: ["Shukla Glass", "House"],
  town: "Seoni",
  title: "Shukla Glass House, an optician in Seoni",
  description:
    "An optician in Seoni, the town of the Jungle Book's Seeonee hills, where the wolves were told to look well.",
  intro: "An optician on SH42 in Seoni, Madhya Pradesh.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Closed now. Opens {when} at {opens}.",
  },
  action: { label: "Call the optician", href: "tel:+917307272730" },
  places: [
    "Seoni and the country around",
    "Seoni town",
    "The streets by the water",
    "The optician's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "wolves",
      menu: "The wolves",
      on: "deep",
      title: "Look well, said the wolf",
      lead: "The first Mowgli story opens in the Seeonee hills. Seeonee is the old spelling of Seoni.",
      chapters: [
        {
          title: "An evening in the hills",
          text: [
            "Kipling's wolves live here. A jackal comes calling at their cave, and soon there is a man's cub in the family.",
          ],
          picture: {
            name: "good-luck",
            alt: "Drawing of a jackal bowing at the mouth of a wolves' cave",
            caption: "A jackal at the wolves’ cave, drawn by W. H. Drake",
          },
        },
        {
          title: "The meeting",
          text: [
            "The pack inspects its new cubs at the Council Rock, a hilltop where a hundred wolves could hide. The old leader, Akela, calls from above: “Look well, O Wolves!”",
            "It is still sound advice. These days it does not need a rock.",
          ],
          picture: {
            name: "council-rock",
            alt: "Drawing of wolves gathered around a great rock",
            caption: "The meeting at the Council Rock, by W. H. Drake",
          },
        },
        {
          title: "One who watched",
          text: [
            "Mowgli learns the jungle from good teachers. Bagheera the panther would lie along a branch and call him over.",
          ],
          picture: {
            name: "bagheera",
            alt: "Drawing of a black panther lying along the branch of a tree",
            caption: "Bagheera on a branch, by W. H. Drake",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Looking well, in town",
      lead: "Shukla is a family name. As a word it means bright, which is a fair thing to hang over an optician's door.",
      offers: [
        { name: "Spectacles", detail: "For reading shop signs, bus numbers and the small print." },
        {
          name: "Your prescription",
          detail: "Bring the paper along, and the old pair if there is one.",
        },
        {
          name: "A second look",
          detail: "Try a frame, turn your head, look again. Akela would approve.",
        },
        {
          name: "All seven days",
          detail: "Eleven in the morning to eight at night, by the map listing.",
        },
      ],
    },
    {
      as: "beside",
      id: "never",
      menu: "The town",
      on: "ground",
      title: "The author never had a look",
      lead: "Kipling never came to these forests. He wrote about them in Vermont. The book came out in 1894.",
      chapters: [
        {
          title: "Spot the neighbour",
          text: [
            "Wolves in a book are one thing. There is a real one in this picture, an Indian wolf. Look well.",
          ],
          picture: {
            name: "wolf",
            alt: "The ears and eyes of an Indian wolf showing over stony ground",
            caption: "An Indian wolf, mostly out of sight",
          },
        },
        {
          title: "The jungle itself",
          text: [
            "Pench Tiger Reserve lies partly in Seoni district. The district's own name is traced to a tree, the seona, common in these parts.",
          ],
          picture: {
            name: "pench",
            alt: "Tall dry grass and a dark tree under a clear sky",
            caption: "Landscape in Pench Tiger Reserve",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "field",
      title: "Which way from the door",
      lead: "Each arrow points the true way. No jungle law required.",
      stops: [
        "Mission Hospital",
        ["Mission School ground", "Mission School ground"],
        ["Officer's Club", "Officers' Club"],
        "Eye Hospital",
        ["Seoni", "Seoni town"],
        ["Pench", "The Pench river"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come and be looked after",
      lead: "On SH42 in Seoni, every day from eleven to eight.",
      note: "No rock to climb. No password either.",
    },
  ],
  ending: {
    as: "picture",
    line: "Look well",
    picture: {
      name: "moon-plain",
      alt: "Drawing of a boy and two wolves crossing a plain under a rising moon",
      caption: "Mowgli and two wolves under the moon, by W. H. Drake",
    },
  },
  address: ["SH42", "Seoni, Madhya Pradesh 480600"],
  phone: { label: "73072 72730", href: "tel:+917307272730" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12065774478" },
    { label: "The Jungle Book at Project Gutenberg", href: "https://www.gutenberg.org/ebooks/236" },
    {
      label: "Wikipedia on The Jungle Book",
      href: "https://en.wikipedia.org/wiki/The_Jungle_Book",
    },
    { label: "Wikipedia on Seoni", href: "https://en.wikipedia.org/wiki/Seoni,_Madhya_Pradesh" },
    { label: "Wikipedia on Seoni district", href: "https://en.wikipedia.org/wiki/Seoni_district" },
    {
      label: "Wiktionary on shukla",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B6%E0%A5%81%E0%A4%95%E0%A5%8D%E0%A4%B2",
    },
  ],
};

export default story;
