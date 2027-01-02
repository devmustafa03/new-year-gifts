import type { Story } from "@/story/story";

const story: Story = {
  theme: "sky",
  photos: "natural",
  opening: "sill",
  name: ["NS Citizen", "Point"],
  town: "Maniyankuzhi, Kanniyakumari",
  title: "NS Citizen Point, computers at Pallimukku Junction, Maniyankuzhi",
  description:
    "A computer shop at Pallimukku Junction, Maniyankuzhi, near the Pechiparai dam, which has been saving water since 1906.",
  intro: "A computer shop at Pallimukku Junction, Maniyankuzhi, near Pechiparai Dam.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the counter", href: "tel:+917339216316" },
  places: [
    "The hills of Kanniyakumari",
    "Maniyankuzhi and the lake",
    "Around Pallimukku Junction",
    "The shop's door",
  ],
  sections: [
    {
      as: "years",
      id: "saved",
      menu: "The lake",
      on: "paper",
      title: "Saving things since 1906",
      lead: "About 800 metres from the counter stands a dam, built to keep water until somebody needs it.",
      chapters: [
        {
          year: "1897",
          title: "A long job starts",
          text: [
            "Work began on a dam across the Kodayar river for Travancore's ruler, Moolam Thirunal. The engineer was a Mr. Minchin.",
          ],
        },
        {
          year: "1906",
          title: "Saved",
          text: [
            "The Pechiparai Dam was finished. The water behind it serves farms and homes in Kanniyakumari and Tirunelveli.",
          ],
          picture: {
            name: "dam-front",
            alt: "The long stone wall of a dam with white water rushing below it",
            caption: "The front of the Pechiparai Dam",
          },
        },
        {
          year: "1956",
          title: "New letterhead",
          text: [
            "On 1 November the district moved to Madras State, and the addresses changed with it. The lake stayed exactly where it was.",
          ],
          picture: {
            name: "reservoir",
            alt: "A wide blue lake with wooded banks, hazy mountains and an overhanging tree",
            caption: "The Pechiparai reservoir",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "rubber",
      on: "deep",
      title: "Collected drop by drop",
      text: "Rubber grows in this district, and it fills a cup one drop at a time. Nobody has found a faster download.",
      picture: {
        name: "plantation",
        alt: "Rows of slender rubber trees on low stone terraces over a floor of fallen leaves",
        caption: "A rubber plantation near Pechiparai",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "On file at the Point",
      lead: "The map lists a computer shop here. These are its particulars, worth saving.",
      offers: [
        {
          name: "Computers",
          detail: "The trade on its listing. Ring about yours, especially if it is sulking.",
        },
        {
          name: "Late evenings",
          detail: "Listed until half past nine, Monday to Saturday.",
        },
        {
          name: "Sundays too",
          detail: "From noon until half past eight, for the weekend emergencies.",
        },
        {
          name: "Two numbers",
          detail: "73392 16316 and 75501 16316. Always keep a backup.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way to the water",
      lead: "Every arrow points the true way from the door. Several of them end up wet.",
      stops: [
        ["Pechiparai", "Pechiparai village"],
        "Pechiparai Dam",
        "Pechiparai Reservoir",
        ["Kodayar Left Bank Channel", "Left Bank Channel"],
        ["Kodayar", "Kodayar river"],
        "Thirparappu",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "A short pause at half past one",
      lead: "01 Pallimukku Junction, Maniyankuzhi.",
      note: "Listed hours pause from 1.30 to 2, Monday to Saturday. Coming far? Ring first.",
    },
  ],
  ending: { as: "roof", line: "Now save the number" },
  address: ["01 Pallimukku Junction", "Maniyankuzhi, Tamil Nadu 629161"],
  phone: { label: "73392 16316", href: "tel:+917339216316" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13944998401" },
    {
      label: "Wikipedia on the Pechiparai reservoir",
      href: "https://en.wikipedia.org/wiki/Pechiparai_Reservoir",
    },
    {
      label: "DT Next on the dam",
      href: "https://www.dtnext.in/news/tamilnadu/public-moot-for-pechiparai-royal-visionarys-memorial-in-kanniyakumari-806425",
    },
    {
      label: "Wikipedia on Kanniyakumari district",
      href: "https://en.wikipedia.org/wiki/Kanyakumari_district",
    },
  ],
};

export default story;
