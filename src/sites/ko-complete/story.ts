import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "sill",
  name: ["K.O.", "Complete"],
  town: "Jayanagar, Bengaluru",
  title: "K.O. Complete, a computer shop on 26th Main Road",
  description:
    "A computer shop on 26th Main Road, Bengaluru, with a name from the boxing ring. Count to ten, and if the screen is still down, ring.",
  intro: "A computer shop on 26th Main Road in Jayanagar, Bengaluru.",
  action: { label: "Call the shop", href: "tel:+919242725005" },
  places: ["Bengaluru", "Jayanagar and around", "The streets nearby", "26th Main Road"],
  sections: [
    {
      as: "years",
      id: "count",
      menu: "The count",
      on: "paper",
      title: "Ten seconds on the floor",
      lead: "K.O. is boxing shorthand for knockout. Computers know the position well.",
      chapters: [
        {
          year: "1867",
          title: "The rule is written down",
          text: [
            "The Queensberry rules gave a fallen boxer 10 seconds to get up without help. A frozen screen usually gets more patience than that.",
          ],
          picture: {
            name: "counted-out",
            alt: "Black and white print of a referee with arm raised over a boxer lying curled on the canvas",
            caption: "Counted Out, a George Bellows print of 1921",
          },
        },
        {
          year: "1923",
          title: "Out of the ring, not out",
          text: [
            "Firpo knocked Dempsey clean out of the ring. Dempsey got back in and won. It is the sort of comeback one hopes for from a laptop.",
          ],
          picture: {
            name: "through-the-ropes",
            alt: "Painting of a boxer falling backwards through the ropes into the crowd, the other standing over him",
            caption: "Dempsey and Firpo, painted by George Bellows",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "corner",
      menu: "The corner",
      on: "deep",
      title: "Your machine's corner",
      lead: "The map lists a computer shop. Ring and say what happened in the last round.",
      offers: [
        { name: "The frozen screen", detail: "Count to ten. Still staring? Worth a call." },
        { name: "The slow starter", detail: "Takes the whole of round one to find the desktop." },
        { name: "The silent one", detail: "No lights, no fan, no comment." },
      ],
      picture: {
        name: "introductions",
        alt: "Print of a man with one arm raised, shouting beside a boxer in a lit ring above a crowd",
        caption: "Introductions, a George Bellows print of 1921",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Around the ringside",
      lead: "Each arrow points the true way from the shop's spot on the map.",
      stops: [
        ["Sri Ganpathi Old Paper Mart", "Old Paper Mart"],
        "Adukale",
        "Jayanagar Water Tank",
        ["Jayanagar 9th Block market", "9th Block market"],
        "Vishnuvardhan Park",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Your next round is here",
      lead: "26th Main Road, in Jayanagar, a name that reads as Victory Town.",
      note: "Ring 92427 25005 before carrying the computer over, and ask when to come.",
    },
  ],
  ending: { as: "roof", line: "Up before the count" },
  address: ["26th Main Road", "Jayanagar, Bengaluru 560041"],
  phone: { label: "92427 25005", href: "tel:+919242725005" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14377290401" },
    { label: "Wikipedia on the knockout", href: "https://en.wikipedia.org/wiki/Knockout" },
    {
      label: "Wikipedia on the Queensberry rules",
      href: "https://en.wikipedia.org/wiki/Marquess_of_Queensberry_Rules",
    },
    {
      label: "Wikipedia on Dempsey and Firpo",
      href: "https://en.wikipedia.org/wiki/Dempsey_and_Firpo",
    },
    { label: "Wikipedia on Jayanagar", href: "https://en.wikipedia.org/wiki/Jayanagar,_Bengaluru" },
  ],
};

export default story;
