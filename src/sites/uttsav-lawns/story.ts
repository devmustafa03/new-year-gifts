import type { Story } from "@/story/story";

const story: Story = {
  theme: "orchid",
  photos: "natural",
  opening: "sill",
  name: ["Uttsav", "Lawns"],
  town: "Hirapur, Bhubaneswar",
  title: "Uttsav Lawns, an events venue at Hirapur, Bhubaneswar",
  description:
    "Lawns for events on Bainchua Road, Hirapur, about 600 metres from a ninth century temple that has the sky for a roof.",
  intro: "An events venue on Bainchua Road, Hirapur, at the edge of Bhubaneswar.",
  light: { open: "By its map listing, open at every hour." },
  action: { label: "Call the lawns", href: "tel:+917605911395" },
  places: [
    "Bhubaneswar and its rivers",
    "The river east of the city",
    "Hirapur",
    "The lawns' own spot",
  ],
  sections: [
    {
      as: "lit",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "Utsav means festival",
      text: "Odia says utsaba, and the dictionary adds pleasure and feast. It is a lot to promise on a signboard. Start with marigolds.",
      picture: {
        name: "marigold",
        alt: "Painted African marigold with large yellow and orange heads and feathery leaves",
        caption: "African marigold, from a flower book of 1897",
      },
    },
    {
      as: "sheets",
      id: "neighbour",
      menu: "Next door",
      on: "deep",
      title: "A neighbour with no roof",
      lead: "About 600 metres south-east, as the crow flies, stands the Chausathi Yogini temple of Hirapur.",
      chapters: [
        {
          title: "Open to the sky",
          text: [
            "It is usually dated to the ninth century. It is a small stone circle, about 25 feet across, and the sky does the rest.",
          ],
          picture: {
            name: "temple-garden",
            alt: "A low round stone temple behind a wide green lawn, with a palm and a grey sky",
            caption: "The Hirapur temple and its garden",
          },
        },
        {
          title: "Sixty in a ring",
          text: [
            "Chausathi means sixty-four, for the yoginis. Sixty of them stand in a ring around a small central shrine.",
          ],
          picture: {
            name: "temple-circle",
            alt: "The curved inner wall of a stone temple, lined with small carved figures in niches",
            caption: "Inside the circle at Hirapur",
          },
        },
        {
          title: "Found again",
          text: [
            "Though close to Bhubaneswar, the temple came to wider notice only in 1953. Good venues can take a while to be discovered.",
          ],
          picture: {
            name: "temple-trees",
            alt: "A round stone temple seen through leaves, with clipped shrubs and palms around it",
            caption: "The temple from its garden",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "lawns",
      menu: "The lawns",
      on: "field",
      title: "What the lawns say for themselves",
      lead: "By their own map listing, which keeps it short.",
      offers: [
        { name: "An events venue", detail: "For the days that need more room than a front room." },
        { name: "Wi-Fi", detail: "For the cousin who could not come and insists on watching." },
        { name: "Open 24/7", detail: "So the listing says. Ring about your own date and hour." },
        { name: "On Instagram", detail: "As uttsavlawns, for a look before the drive." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way is everything?",
      lead: "Every arrow points the true way from the lawns, in a straight line.",
      stops: [
        "Puri main canal",
        "Sisupalgarh",
        "Rajarani Temple",
        "Lord Lingaraj Temple",
        "Dhauli",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "This way to the festival",
      lead: "Plot no 229, Bainchua Road, Hirapur, Bhubaneswar 752100.",
      note: "Ring 76059 11395 before setting out with the guest list.",
    },
  ],
  ending: { as: "wall", line: "Let there be utsav" },
  address: ["Plot no 229, Bainchua Road", "Hirapur, Bhubaneswar 752100"],
  phone: { label: "76059 11395", href: "tel:+917605911395" },
  sources: [
    { label: "The venue's map listing", href: "https://www.openstreetmap.org/node/13955330488" },
    {
      label: "Wiktionary on utsaba",
      href: "https://en.wiktionary.org/wiki/%E0%AC%89%E0%AC%A4%E0%AD%8D%E0%AC%B8%E0%AC%AC",
    },
    {
      label: "Wikipedia on the Hirapur temple",
      href: "https://en.wikipedia.org/wiki/Chausath_Yogini_Temple,_Hirapur",
    },
    {
      label: "Wikipedia on yogini temples",
      href: "https://en.wikipedia.org/wiki/Yogini_temples",
    },
  ],
};

export default story;
