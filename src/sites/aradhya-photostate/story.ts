import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "sill",
  name: ["Aradhya", "Photostate"],
  town: "Hussepur, near Ekma",
  title: "Aradhya Photostate & Digital Studio in Hussepur, near Ekma",
  description:
    "Photostats and a digital studio on NH531 at Hussepur in Saran. The first photostats came out white on black.",
  intro: "Aradhya Photostate & Digital Studio, on NH531 at Hussepur near Ekma station.",
  action: { label: "Call the studio", href: "tel:+918873354548" },
  places: ["The plains of Saran", "Ekma and its fields", "Around Hussepur", "The studio's door"],
  sections: [
    {
      as: "sheets",
      id: "word",
      menu: "The word",
      on: "paper",
      title: "Born inside out",
      lead: "The word on your sign began as the name of a machine. Its first copies had black and white swapped.",
      chapters: [
        {
          title: "A camera as big as a cupboard",
          text: [
            "The Photostat was invented in Kansas City by Oscar T. Gregory in 1907. It photographed a document straight onto treated paper.",
            "So a typed page came out with white letters on a black ground. To get it the right way, you photographed the copy again.",
          ],
          picture: {
            name: "machine",
            alt: "A large brown copying camera with long grey bellows and a lens, on a metal stand before a yellow wall",
            caption: "A Photostat machine on display in a museum",
          },
        },
        {
          title: "House rules",
          text: [
            "The plate on the side tells the operator never to leave chemicals in the trays overnight, and to keep the apparatus clean.",
            "The brand grew so common that people used its name for copies from other machines too. Then the machine retired and the word kept working.",
          ],
          picture: {
            name: "plate",
            alt: "Two black metal plates on the machine, one headed Instructions and one headed Focusing Chart above the word Photostat",
            caption: "The instructions, riveted on",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "ground",
      title: "Nowadays, the right way round",
      lead: "What the name over the counter promises.",
      picture: {
        name: "camera",
        alt: "An old black folding camera with its bellows pulled out, on a dark cloth",
        caption: "A folding camera, grandparent of the studio",
      },
      offers: [
        {
          name: "Photostats",
          detail: "Black letters on white paper. A great advance.",
        },
        {
          name: "A digital studio",
          detail: "No trays and no chemicals to pour out at night.",
        },
        {
          name: "A stop on the internet",
          detail: "The map files the shop as an internet cafe.",
        },
        {
          name: "A telephone",
          detail: "88733 54548. Ask before you carry the whole file over.",
        },
      ],
    },
    {
      as: "lit",
      id: "fields",
      on: "deep",
      title: "Some things do not copy",
      text: "Palms, green fields and a soft hazy light, out in Saran. Bring the papers to the counter and leave the view where it is.",
      picture: {
        name: "field",
        alt: "Green fields with tall palm trees beyond a muddy pool under a pale hazy sky",
        caption: "A field in Saran district",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Originals, this way",
      lead: "Each arrow points the true way. Two banks are within two hundred metres, and banks do like a copy.",
      stops: [
        "Central Bank of India",
        "UCO Bank",
        ["Platform no. 2", "Ekma station, platform 2"],
        ["Ekma Thana", "Police station"],
        "State Bank of India",
        "St. Joseph's School",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Bring the original",
      lead: "On NH531 at Hussepur, a short walk from Ekma station.",
      note: "Opening hours are not listed, so ring 88733 54548 before you set out.",
    },
  ],
  ending: { as: "roof", line: "Take the original home" },
  address: ["NH531, Hussepur", "Saran, Bihar"],
  phone: { label: "88733 54548", href: "tel:+918873354548" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14397975825" },
    {
      label: "Wikipedia on the Photostat",
      href: "https://en.wikipedia.org/wiki/Photostat_machine",
    },
    {
      label: "Husepur in Ekma block",
      href: "https://villageinfo.in/bihar/saran/ekma/husepur.html",
    },
  ],
};

export default story;
