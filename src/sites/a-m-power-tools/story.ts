import type { Story } from "@/story/story";

const story: Story = {
  theme: "tangerine",
  photos: "natural",
  opening: "window",
  name: ["A M", "Power Tools"],
  town: "S P Road, Bengaluru",
  title: "A M Power Tools, hand and power tools off S P Road, Bengaluru",
  description:
    "Hand tools, power tools and welding equipment at G R Lane, off S P Road in Bengaluru. A.M. means morning, so here is the morning of the power tool.",
  intro: "Hand tools, power tools and welding equipment, just off S P Road in Bengaluru.",
  action: { label: "Call the shop", href: "tel:+919164212461" },
  places: ["Bengaluru", "The old city", "Around S P Road", "The shop's door"],
  sections: [
    {
      as: "years",
      id: "morning",
      menu: "The morning",
      on: "deep",
      title: "The morning of the power tool",
      lead: "A.M. is the hours before noon. The letters may well be someone's initials, but the hint was too good.",
      chapters: [
        {
          year: "1889",
          title: "First light, Melbourne",
          text: [
            "Arthur Arnot and William Brain patented an electric drill. It was meant for rock and coal, so nobody was putting up a shelf with it.",
          ],
        },
        {
          year: "1895",
          title: "Stuttgart picks it up",
          text: [
            "The brothers Wilhelm and Carl Fein made the first portable drill you could hold in your hands. Both hands, by the look of it.",
          ],
          picture: {
            name: "drill",
            alt: "A black and brass early electric drill with a wooden side handle, a thin bit and a short cord",
            caption: "A replica of the Fein drill of 1895, in a Mannheim museum",
          },
        },
        {
          year: "1917",
          title: "It gets a trigger",
          text: [
            "Black & Decker patented a portable drill with a pistol grip and a trigger switch. The shape has hardly needed explaining since.",
          ],
          picture: {
            name: "drill-side",
            alt: "The same kind of drill seen from its other side, with a round wooden pad at the back",
            caption: "The 1895 drill from its other side, still without a trigger",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "The afternoon shift",
      lead: "What the listings say is sold here. All of it has come on a little since Stuttgart.",
      offers: [
        {
          name: "Power tools",
          detail: "The great grandchildren of the drill above. Lighter on the wrists.",
        },
        { name: "Hand tools", detail: "No cord, no battery, no excuses." },
        {
          name: "Welding equipment",
          detail: "For two pieces of metal that ought to stay together.",
        },
        { name: "A telephone", detail: "91642 12461. Ask before you cross town." },
      ],
    },
    {
      as: "lit",
      id: "road",
      on: "deep",
      title: "Spare Parts Road, they call it",
      text: "S P stands for Sadar Patrappa, though the road also answers to Spare Parts. The shop is on G R Lane, at the S P Road cross. City Market is a short walk off.",
      picture: {
        name: "market-arch",
        alt: "Curved black steel arches over street stalls, with a long cream building and red roofed towers behind",
        caption: "K R Market, the city's big market",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Landmarks, pointed the true way",
      lead: "Each arrow starts at the door and points where the thing really is.",
      stops: [
        "Silver Jubilee Park",
        "Jamia Masjid",
        ["KR Market Bus Terminus", "K R Market buses"],
        ["Sir Puttanna Chetty Town Hall", "Town Hall"],
        "Bangalore Fort",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come before noon, or after",
      lead: "56/2B G R Lane, S P Road Cross.",
      note: "The opening hours are not listed, so ring first on 91642 12461.",
    },
  ],
  ending: {
    as: "picture",
    line: "And a good morning to you",
    picture: {
      name: "flowers",
      alt: "Seen from above, sellers among round heaps of orange, yellow, red and white flowers",
      caption: "Flowers at K R Market",
    },
  },
  address: ["56/2B G R Lane, S P Road Cross", "Bengaluru 560002"],
  phone: { label: "91642 12461", href: "tel:+919164212461" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4563051090" },
    {
      label: "Tradeindia on the shop",
      href: "https://www.tradeindia.com/a-m-power-tools-10583367/",
    },
    { label: "Wikipedia on the drill", href: "https://en.wikipedia.org/wiki/Drill" },
    {
      label: "Meghna R on S P Road",
      href: "https://meghnar.wordpress.com/2017/02/21/s-p-road-bangalore-the-dusty-alley-that-powers-indias-silicon-valley/",
    },
  ],
};

export default story;
