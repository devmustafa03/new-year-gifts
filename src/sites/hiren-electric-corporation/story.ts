import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "sill",
  name: ["Hiren Electric", "Corporation"],
  town: "Chamarajpet, Bengaluru",
  title: "Hiren Electric Corporation, 3rd Main Road, Chamarajpet",
  description:
    "An electrical shop on 3rd Main Road, Chamarajpet, about a kilometre from the market where Bengaluru's electric street lights were inaugurated in 1905.",
  intro: "An electrical shop on 3rd Main Road in Chamarajpet, Bengaluru.",
  action: { label: "Call the shop", href: "tel:+919844023866" },
  places: ["Bengaluru", "The old city", "Around 3rd Main Road", "The shop's door"],
  sections: [
    {
      as: "years",
      id: "lights",
      menu: "The lights",
      on: "deep",
      title: "The lights came on down the road",
      lead: "Bengaluru switched on its electric street lamps at the City Market, about a kilometre east of this counter.",
      chapters: [
        {
          year: "1902",
          title: "Water goes to work",
          text: [
            "A power station opened at the Shivanasamudra falls on the Kaveri. It was built with the Kolar gold mines in mind. The city got its turn later.",
          ],
          picture: {
            name: "falls",
            alt: "White streams of water falling down a rocky, wooded hillside",
            caption: "The falls at Shivanasamudra",
          },
        },
        {
          year: "1904",
          title: "Permission to plug in",
          text: [
            "The Maharaja approved the plan in May. The streets still ran on kerosene, with three men appointed to clean, fill and light the lamps.",
            "The lines to the city, about 92 kilometres of them, went up in nine months.",
          ],
          picture: {
            name: "pylons",
            alt: "A tall steel pole structure carrying power lines against a blue evening sky",
            caption: "Power lines between Bengaluru and Kanakapura, in 2015",
          },
        },
        {
          year: "1905",
          title: "5 August, lamps on",
          text: [
            "Over a hundred street lamps were lit, with the ceremony at K R Market. By the next June there were 861, and 1,639 homes wired up.",
          ],
          picture: {
            name: "bulbs",
            alt: "Two clear pear shaped light bulbs with thin filaments, the left one glowing orange",
            caption: "Old carbon filament lamps, one of them switched on",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Your end of the wire",
      lead: "A power station is all very well. Sooner or later somebody at home needs something electrical.",
      offers: [
        {
          name: "Electricals",
          detail: "The map files the shop under electrical. No gold mine required.",
        },
        {
          name: "A counter on 3rd Main",
          detail: "Bring the old part along. It explains itself better than anyone can.",
        },
        {
          name: "A telephone",
          detail: "98440 23866. Ask whether it is in stock before crossing town.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from 3rd Main Road",
      lead: "Each one starts at the shop and points where the place really is. No wiring needed.",
      stops: [
        "Spandana Heart Centre",
        "Canara Bank",
        "Vinayaka Talkies",
        ["Shankara Rotary Children's Library", "Children's Library"],
        ["Bengaluru North Fire Station", "Fire station"],
        "Minto Eye Hospital",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Plug in at 3rd Main Road",
      lead: "3rd Main Road, Chamarajpet, Bengaluru 560018.",
      note: "The opening hours are not listed, so ring first on 98440 23866.",
    },
  ],
  ending: { as: "roof", line: "Last one out, switch it off" },
  address: ["3rd Main Road, Chamarajpet", "Bengaluru 560018"],
  phone: { label: "98440 23866", href: "tel:+919844023866" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11178124711" },
    {
      label: "B.PAC on the first electric lights",
      href: "https://bpac.in/belagithu-bengaluru-a-brief-history-of-bengalurus-illuminated-past/",
    },
    {
      label: "Wikipedia on Shivanasamudra",
      href: "https://en.wikipedia.org/wiki/Shivanasamudra_Falls",
    },
  ],
};

export default story;
