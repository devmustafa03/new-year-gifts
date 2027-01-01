import type { Story } from "@/story/story";

const story: Story = {
  theme: "crypt",
  photos: "natural",
  opening: "banner",
  name: ["Bambol Jampad", "& Studios"],
  town: "Janakpuri East, Delhi",
  title: "Bambol Jampad & Studios, under Janakpuri East",
  description:
    "A jam room and recording studio in a basement by metro pillar 542 in Janakpuri East, Delhi. Trains go overhead, drums go downstairs.",
  intro: "A jam room and recording studio in a basement in Janakpuri East, by metro pillar 542.",
  action: { label: "Call the studio", href: "tel:+918700741030" },
  places: [
    "Delhi and the Yamuna",
    "West Delhi along the metro",
    "Around Janakpuri East",
    "The studio's door",
  ],
  sections: [
    {
      as: "lit",
      id: "pillar",
      menu: "Pillar 542",
      on: "deep",
      title: "Trains upstairs, drums downstairs",
      text: "The Blue Line rides past on pillars, and the studio gives one of them as its address. Find number 542, then go down. Janakpuri East station, opened on the last day of 2005, is a short walk away.",
      picture: {
        name: "pier",
        alt: "Concrete metro pillars carrying the track high above a road",
        caption: "Blue Line pillars, near Karkardooma station",
      },
    },
    {
      as: "beside",
      id: "down",
      menu: "Going down",
      on: "paper",
      title: "Why a drum likes a basement",
      lead: "A drum does not know what time it is, or who lives next door.",
      chapters: [
        {
          title: "Weight wins",
          text: [
            "Short of a vacuum, mass is the only thing that stops sound. A basement wall has the ground behind it, and the ground is a lot of mass.",
          ],
          picture: {
            name: "dholaks",
            alt: "Two rope-laced wooden barrel drums lying side by side, with sticks on top",
            caption: "Two drums, ready to test any wall",
          },
        },
        {
          title: "Low notes are stubborn",
          text: [
            "Soft foam does less with low notes than with high ones. Anyone who has lived beside a bass player knows which part of the song travels.",
          ],
          picture: {
            name: "cymbal",
            alt: "A cymbal in near darkness with a chain of small metal beads lying across it",
            caption: "A cymbal, which travels rather well too",
          },
        },
        {
          title: "Thick walls elsewhere",
          text: [
            "Stuttgart has put a music practice room in an old air raid shelter. Janakpuri has a basement, which has seen rather less history.",
          ],
          picture: {
            name: "shelter-room",
            alt: "Black and white view of a small room with a drum kit, amplifiers and a flag on the wall",
            caption: "A practice room in a Stuttgart air raid shelter, 2013",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "room",
      menu: "The room",
      on: "field",
      title: "What happens below",
      offers: [
        { name: "Jam", detail: "In what the studio calls a big, spacious jampad." },
        { name: "Rehearse", detail: "The mistakes stay downstairs." },
        { name: "Record", detail: "For the take that should be kept." },
        { name: "Free wifi", detail: "Promised in the studio's own posts." },
      ],
    },
    {
      as: "lit",
      id: "woodshed",
      on: "deep",
      title: "Musicians call it woodshedding",
      text: "In music slang, to woodshed is to practise on your instrument. The word asks for a shed. Janakpuri offers a basement, and nobody has complained about the missing wood.",
      picture: {
        name: "metronome",
        alt: "An old metronome with a tall pendulum rod on a small pyramid base",
        caption: "A French metronome of about 1821",
      },
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Count the pillars",
      lead: "B1/1, basement, near metro pillar 542. The studio puts it 100 metres from the metro.",
      note: "Ring 87007 41030 before carrying a drum kit down any stairs.",
    },
  ],
  ending: { as: "roof", line: "Loud under here" },
  address: ["B1/1, Basement, near Metro Pillar 542", "Janakpuri East, New Delhi 110058"],
  phone: { label: "87007 41030", href: "tel:+918700741030" },
  sources: [
    { label: "The studio's Instagram", href: "https://www.instagram.com/bamboljampadstudios/" },
    { label: "The studio's Facebook page", href: "https://www.facebook.com/bamboljampad/" },
    { label: "The studio's map listing", href: "https://www.openstreetmap.org/node/10913631908" },
    {
      label: "Wikipedia on Janakpuri East station",
      href: "https://en.wikipedia.org/wiki/Janakpuri_East_metro_station",
    },
    { label: "Wikipedia on soundproofing", href: "https://en.wikipedia.org/wiki/Soundproofing" },
    { label: "Wiktionary on woodshed", href: "https://en.wiktionary.org/wiki/woodshed" },
  ],
};

export default story;
