import type { Story } from "@/story/story";

const story: Story = {
  theme: "slate",
  photos: "natural",
  opening: "sill",
  name: ["Crown", "Photostat"],
  town: "Kingsway Camp, Delhi",
  title: "Crown Photostat, typewriter repair and copies on Mall Road, Delhi",
  description:
    "A photocopy shop on Mall Road by GTB Nagar that also repairs typewriters and teaches typing. A page about keys, and the camp they sit on.",
  intro: "Photocopies, typing and typewriter repair at 130 Mall Road, by GTB Nagar metro.",
  action: { label: "Call the shop", href: "tel:+917827827830" },
  places: ["Delhi and the Yamuna", "North Delhi", "Kingsway Camp", "The shop's door"],
  sections: [
    {
      as: "beside",
      id: "keys",
      menu: "The keys",
      title: "Typewriters still get fixed here",
      lead: "Look at the top row of any keyboard. QWERTYUIOP. There is a story in there, and a repair job.",
      chapters: [
        {
          title: "An editor's puzzle",
          text: [
            "Christopher Latham Sholes, a newspaper editor and printer in Wisconsin, worked out the QWERTY order in the early 1870s. His machine had come a long way from the first patent model.",
          ],
          picture: {
            name: "sholes",
            alt: "A line drawing of a boxy machine with piano-like keys beside a photograph of an early typewriter with hanging weights",
            caption: "The patent model of 1868, and the one shown to Remington",
          },
        },
        {
          title: "Not built to slow you",
          text: [
            "The popular tale says the letters were scattered to slow typists down. Historians doubt it. The layout was meant to help people type faster.",
            "Try typing TYPEWRITER. Every letter is on the top row.",
          ],
          picture: {
            name: "keys",
            alt: "Round typewriter keys in QWERTY order with a long space bar below",
            caption: "Keys of an old typewriter at the Hallwyl Museum, Stockholm",
          },
        },
        {
          title: "When two arms meet",
          text: [
            "Every key swings its own little arm to the paper. Arms, springs and ribbon all need looking after, and this counter repairs and services them.",
          ],
          picture: {
            name: "type-bars",
            alt: "Sepia view into an open typewriter, its type bars fanned out above the keys",
            caption: "Inside a Remington of 1951",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Copy it, type it, mend the machine",
      lead: "From the shop's own listing. Listings date the business to 1995.",
      picture: {
        name: "remington",
        alt: "An old black typewriter with a typed sheet of paper rolled into it",
        caption: "A Remington of 1907, in a museum",
      },
      offers: [
        {
          name: "Photocopies",
          detail: "The name on the door. Scanning, printing, fax and lamination too.",
        },
        {
          name: "Typewriter repair",
          detail:
            "Remington, Godrej, Brother, Facit, Olympia and more. The listing says all makes.",
        },
        {
          name: "Used typewriters",
          detail: "Desk and portable machines, for anyone who likes to hear their work.",
        },
        {
          name: "Typing classes",
          detail: "English typing, under the name Smriti Typing College, at the same address.",
        },
        {
          name: "Letters and applications",
          detail: "Typing, Hindi and English translation, and drafting, RTI applications included.",
        },
      ],
    },
    {
      as: "beside",
      id: "camp",
      menu: "The camp",
      on: "deep",
      title: "A Crown in the right place",
      lead: "Kingsway Camp was the official name here until 1970, when it became Guru Tegh Bahadur Nagar.",
      chapters: [
        {
          title: "Three durbars up the road",
          text: [
            "About two kilometres north is Coronation Park, where durbars were held in 1877, 1903 and 1911. Whole towns of tents went up for the last one.",
          ],
          picture: {
            name: "camp-road",
            alt: "Old printed photograph of a broad road with carriages, railings and rows of tents",
            caption: "A roadway in the durbar camp, from a book of 1914",
          },
        },
        {
          title: "News for Delhi",
          text: [
            "On 12 December 1911 it was announced there that the capital would move from Calcutta to Delhi. Somebody, no doubt, wanted that in writing.",
          ],
          picture: {
            name: "obelisk",
            alt: "A tall stone obelisk on a stepped mound under a grey sky, with a lamp post",
            caption: "The obelisk in Coronation Park",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from number 130",
      lead: "Each one points the true way from the door. The metro is the short walk.",
      stops: [
        ["GTB Nagar Metro Gate No. 1", "Metro gate 1"],
        ["Fire Brigade Station", "Fire station"],
        "Wadhwa Market",
        "Ankur Park",
        "ICICI Bank",
        "Hans Charitable Hospital",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Bring the paper, or the machine",
      lead: "Shop 130, Mall Road, near GTB Nagar metro.",
      note: "Justdial lists 9 to 8, Monday to Saturday. Ring 78278 27830 first: a typewriter is heavy to carry twice.",
    },
  ],
  ending: { as: "roof", line: "Ting. End of line" },
  address: ["Shop No. 130, Mall Road, Kingsway Camp", "Delhi 110009"],
  phone: { label: "78278 27830", href: "tel:+917827827830" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12495421569" },
    {
      label: "The shop's IndiaMART profile",
      href: "https://www.indiamart.com/crown-photostat-delhi/",
    },
    {
      label: "The shop on Justdial",
      href: "https://www.justdial.com/Delhi/Crown-Photostat-Opposite-Dtc-Bus-Stand-Near-Gtb-Nagar-Metro-Station-Gtb-Nagar/011PXX11-XX11-130521180900-X3Q4_BZDET",
    },
    { label: "Wikipedia on QWERTY", href: "https://en.wikipedia.org/wiki/QWERTY" },
    { label: "Wikipedia on Kingsway Camp", href: "https://en.wikipedia.org/wiki/Kingsway_Camp" },
    {
      label: "Wikipedia on Coronation Park",
      href: "https://en.wikipedia.org/wiki/Coronation_Park,_Delhi",
    },
  ],
};

export default story;
