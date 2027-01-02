import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  photos: "natural",
  opening: "banner",
  name: ["Ram Shyam", "Hardware"],
  town: "Wakad, Pune",
  title: "Ram Shyam Hardware on Shivaji Maharaj Road",
  description:
    "A hardware shop on Shri Chatrapati Shivaji Maharaj Road near Wakad, with two names in one and a trade full of pairs.",
  intro: "A hardware shop on Shivaji Maharaj Road, Wakad side.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the hardware shop", href: "tel:+918805838880" },
  places: [
    "Pune and Pimpri-Chinchwad",
    "Wakad and around",
    "Around Shivaji Maharaj Road",
    "The hardware shop's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "pairs",
      menu: "Pairs",
      on: "paper",
      title: "Two names, and it shows",
      lead: "Ram Shyam is two names in one. Hardware is like that too: half of it is no use alone.",
      chapters: [
        {
          title: "Nut and bolt",
          text: [
            "Early ones were made by hand as matched pairs. Lose the nut and the bolt was no use to anyone. Standard threads came later, with Joseph Whitworth proposing one in 1841.",
          ],
          picture: {
            name: "nut-on-screw",
            alt: "A steel nut threaded on a screw, lying beside a ruler",
            caption: "A screw and its nut, 4 mm across the thread",
          },
        },
        {
          title: "Lock and key",
          text: [
            "The most faithful pair in the trade. One stays on the door, the other goes missing in a coat pocket.",
          ],
          picture: {
            name: "lock-and-key",
            alt: "A brass padlock lying on its side with its key in it",
            caption: "A padlock with its key",
          },
        },
        {
          title: "Latch and hasp",
          text: [
            "A door wants several things at once: something to swing on, something to slide shut and something to hang the lock from.",
          ],
          picture: {
            name: "old-door",
            alt: "An old pink wooden door with a rusty sliding bolt and a padlock",
            caption: "A locked door, photographed in India",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "film",
      on: "deep",
      title: "The famous Ram and Shyam",
      text: "In the 1967 film Ram Aur Shyam, Dilip Kumar played both twins. A hardware counter does the same job daily: two things that look alike, and only one fits.",
      picture: {
        name: "fasteners",
        alt: "Several bolts, nuts and washers of different shapes laid out on a grey surface",
        caption: "Bolts, nuts and washers",
      },
    },
    {
      as: "ledger",
      id: "bring",
      menu: "Bring along",
      on: "paper",
      title: "Bring the other half",
      lead: "A hardware shop matches things. These make the matching quicker.",
      offers: [
        {
          name: "The old nut",
          detail: "Threads look alike from across a counter. In the hand they don't.",
        },
        {
          name: "The old hinge",
          detail: "Two leaves and a pin. Bring all three if they are still on speaking terms.",
        },
        {
          name: "A measurement",
          detail: "Written down. “About this big” has caused many second trips.",
        },
        { name: "Two phone numbers", detail: "88058 38880 and 97677 17216. A pair, naturally." },
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Half past eight to ten",
      lead: "Every day of the week, by its map listing. Ground floor, on Shivaji Maharaj Road.",
      note: "Ring before a special trip: 88058 38880 or 97677 17216.",
    },
  ],
  ending: { as: "wall", line: "Made for each other" },
  address: ["Shri Chatrapati Shivaji Maharaj Road", "Kaverinagar, Pune"],
  phone: { label: "88058 38880", href: "tel:+918805838880" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11368893618" },
    {
      label: "Enray directory",
      href: "https://enray.org/in/maharashtra/category/hardware-stores/",
    },
    { label: "Wikipedia on Ram Aur Shyam", href: "https://en.wikipedia.org/wiki/Ram_Aur_Shyam" },
    { label: "Wikipedia on the nut", href: "https://en.wikipedia.org/wiki/Nut_(hardware)" },
    { label: "Wikipedia on the hinge", href: "https://en.wikipedia.org/wiki/Hinge" },
  ],
};

export default story;
