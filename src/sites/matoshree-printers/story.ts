import type { Story } from "@/story/story";

const story: Story = {
  theme: "linen",
  photos: "natural",
  opening: "window",
  name: ["Matoshree", "Printers"],
  town: "Tathawade, Pune",
  title: "Matoshree Printers on Datta Mandir Road, Tathawade",
  description:
    "A print and copy shop on Datta Mandir Road in Tathawade, named with the respectful Marathi word for mother.",
  intro: "A print and copy shop on Datta Mandir Road in Tathawade.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the print shop", href: "tel:+918010976744" },
  places: [
    "Pune and Pimpri-Chinchwad",
    "Tathawade and around",
    "Around Datta Mandir Road",
    "The print shop's door",
  ],
  sections: [
    {
      as: "years",
      id: "mother",
      menu: "A mother",
      on: "deep",
      title: "A mother worth copying",
      lead: "मातोश्री is Marathi for mother, said with full respect. Here is one whose son took down her words.",
      chapters: [
        {
          year: "1880",
          title: "Bahinabai is born",
          text: [
            "Bahinabai Chaudhari was born at Asoda in Khandesh. She made poems aloud, in the short ovi measure, about farm, home and festivals.",
            "Her son Sopandev, a poet himself, wrote them down.",
          ],
        },
        {
          year: "1951",
          title: "The notebook",
          text: [
            "After she died, Sopandev showed the poems to the writer Acharya Atre. Atre's verdict was “pure gold”.",
          ],
        },
        {
          year: "1952",
          title: "Into print",
          text: [
            "Bahinabainchi Gani, her songs, came out with fifty poems and a foreword by Atre. Spoken, written down, printed: the full service.",
          ],
        },
      ],
    },
    {
      as: "sheets",
      id: "songs",
      menu: "The songs",
      on: "paper",
      title: "Songs from the grinding stone",
      lead: "Much of it was made while working. Her hands were busy, so somebody else held the pen.",
      chapters: [
        {
          title: "Before breakfast",
          text: [
            "Sopandev remembered that her “sweet rendering of couplets as she ground grains woke me up”.",
          ],
          picture: {
            name: "quern",
            alt: "A round clay hand mill with a wooden handle on a floor by a blue wall",
            caption: "A clay grindstone in Umaria district, Madhya Pradesh",
          },
        },
        {
          title: "Pola gets a poem",
          text: [
            "The farmers' festival of Pola, when bullocks are dressed up, is among the things she sang about.",
          ],
          picture: {
            name: "pola-bulls",
            alt: "Three bullocks, two with painted horns, resting and standing beside a green crop field",
            caption: "Painted horns at Pola in rural Maharashtra",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "Your words, on paper",
      lead: "Nobody needs to be a poet. A form, a ticket or a syllabus will do.",
      offers: [
        { name: "Prints", detail: "₹2 a page, as the map listing had it in April 2023." },
        { name: "Copies", detail: "It is a copy shop. The original goes home with you." },
        {
          name: "Late evenings",
          detail: "Open to 11 at night by its listing, for work remembered at 10.",
        },
        { name: "Ground floor", detail: "No stairs between a deadline and the counter." },
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "ground",
      title: "Nine till eleven",
      lead: "Datta Mandir Road, Tathawade, every day of the week by its map listing.",
      note: "Ring 80109 76744 before a long print run.",
    },
  ],
  ending: {
    as: "picture",
    line: "Copies, row upon row",
    picture: {
      name: "clay-bulls",
      alt: "Many rows of small painted bullock figures, each wrapped in clear plastic",
      caption: "Clay bullocks made for the Pola festival",
    },
  },
  address: ["Datta Mandir Road", "Tathawade, Maharashtra 411033"],
  phone: { label: "80109 76744", href: "tel:+918010976744" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/10074514808" },
    {
      label: "Wiktionary on matoshree",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AE%E0%A4%BE%E0%A4%A4%E0%A5%8B%E0%A4%B6%E0%A5%8D%E0%A4%B0%E0%A5%80",
    },
    {
      label: "Wikipedia on Bahinabai Chaudhari",
      href: "https://en.wikipedia.org/wiki/Bahinabai_Chaudhari",
    },
    {
      label: "Live History India on Bahinabai",
      href: "https://www.livehistoryindia.com/story/people/poet-bahinabai",
    },
    {
      label: "The Better India on Bahinabai",
      href: "https://thebetterindia.com/120465/bahinabai-choudhary-farmer-poet-maharashtra/",
    },
  ],
};

export default story;
