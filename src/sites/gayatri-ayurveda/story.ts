import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  photos: "natural",
  opening: "window",
  name: ["Gayatri", "Ayurveda"],
  town: "Calangute, Goa",
  title: "Gayatri Ayurveda, Chapel Lane, Calangute",
  description:
    "Ayurveda and massage on Chapel Lane in Calangute. Gayatri is also a metre of three lines of eight syllables.",
  intro: "Ayurveda and massage on Chapel Lane in Calangute, Goa.",
  light: {
    open: "Open until {until} by its listing, {left} from now.",
    closed: "Shut just now. By its listing it opens {when} at {opens}.",
  },
  action: { label: "Call Gayatri Ayurveda", href: "tel:+919158952541" },
  places: ["Calangute and the coast", "The long beach", "Around Chapel Lane", "The door"],
  sections: [
    {
      as: "beside",
      id: "count",
      menu: "The name",
      on: "paper",
      title: "Three lines of eight",
      lead: "Gayatri is a girl's name, and also a measure for verse. Its count is kept on the fingers easily.",
      chapters: [
        {
          title: "A metre that sings",
          text: [
            "Three lines, eight syllables each. The word comes from a root that means to sing, and the measure runs through about a quarter of the Rigveda.",
          ],
          picture: {
            name: "palm-leaf",
            alt: "Long strips of palm leaf covered in rows of fine writing",
            caption: "A Veda on palm leaf from Kerala, 16th century",
          },
        },
        {
          title: "Its best known verse",
          text: [
            "Rigveda 3.62.10, linked with the sage Vishvamitra. Jamison and Brereton begin it “Might we make our own that desirable effulgence of god Savitar”.",
          ],
          picture: {
            name: "verse",
            alt: "The Gayatri mantra written in Devanagari in black on a white square",
            caption: "The verse in Devanagari, with its accent marks",
          },
        },
        {
          title: "Twenty-four, nearly",
          text: [
            "Count the text as it was handed down and there are twenty-three. Read one word, vareṇyaṃ, as vareṇiyaṃ and the missing syllable comes home.",
          ],
        },
      ],
    },
    {
      as: "lit",
      id: "sun",
      on: "deep",
      title: "Said to the rousing sun",
      text: "The verse is addressed to Savitr, a name that means the one who rouses. Before it rises the sun is called Savitr, and after that Surya.",
      picture: {
        name: "sunrise",
        alt: "A low orange sun under a wide cloudy sky, reflected in still water",
        caption: "Sunrise in Goa",
      },
    },
    {
      as: "ledger",
      id: "inside",
      menu: "Inside",
      on: "paper",
      title: "Life, and knowing about it",
      lead: "Ayurveda joins two Sanskrit words, ayus for life and veda for knowledge.",
      picture: {
        name: "boats",
        alt: "A sandy beach with surf on one side and fishing boats drawn up on the other",
        caption: "Boats on Calangute beach",
      },
      offers: [
        { name: "Ayurveda", detail: "The map gives the English name as Gayatri Ayurveda Clinic." },
        { name: "Massage", detail: "What the place is listed as on the map." },
        {
          name: "Every day of the week",
          detail: "Nine in the morning to nine at night, by its listing.",
        },
        { name: "A telephone", detail: "91589 52541. Ring to ask for a time." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Out of the door, into Calangute",
      lead: "Each arrow points the true way. The banyan has been given its own place on the map.",
      stops: [
        ["Banyan", "A banyan tree"],
        "Cuppa Coffee",
        "Shree Sagar",
        "St Antony Chapel",
        "Laterite Faces",
        "Art Chamber",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Twelve hours, every day",
      lead: "Chapel Lane, Calangute. Half of twenty-four, if you are still counting.",
      note: "Hours are from the map listing. Ring 91589 52541 before setting out.",
    },
  ],
  ending: { as: "roof", line: "Eight, eight and eight" },
  address: ["Chapel Lane, Ximer Vaddo", "Calangute, Goa 403516"],
  phone: { label: "91589 52541", href: "tel:+919158952541" },
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/6959436987" },
    {
      label: "Wikipedia on the Gayatri mantra",
      href: "https://en.wikipedia.org/wiki/Gayatri_Mantra",
    },
    { label: "Wikipedia on the metre", href: "https://en.wikipedia.org/wiki/Gayatri_metre" },
    {
      label: "Wiktionary on gayatri",
      href: "https://en.wiktionary.org/wiki/%E0%A4%97%E0%A4%BE%E0%A4%AF%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A5%80",
    },
    { label: "Wikipedia on Savitr", href: "https://en.wikipedia.org/wiki/Savitr" },
    { label: "Wikipedia on Ayurveda", href: "https://en.wikipedia.org/wiki/Ayurveda" },
  ],
};

export default story;
