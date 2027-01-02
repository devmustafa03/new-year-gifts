import type { Story } from "@/story/story";

const story: Story = {
  theme: "tangerine",
  photos: "natural",
  opening: "banner",
  name: ["Internet", "Banku"],
  town: "Ring Road, Cuttack",
  title: "Internet Banku, internet cafe on Ring Road in Cuttack",
  description:
    "An internet cafe on Ring Road in Cuttack, the Silver City, where people have long known what to do with a fine wire.",
  intro: "An internet cafe on Ring Road in Cuttack, a city famous for fine silver wire.",
  action: { label: "Call the cafe", href: "tel:+919337178875" },
  places: [
    "Cuttack between its rivers",
    "The city and the Mahanadi",
    "Around Ring Road",
    "The cafe's door",
  ],
  sections: [
    {
      as: "beside",
      id: "wire",
      menu: "The wire",
      on: "paper",
      title: "A city that is good with wire",
      lead: "Cuttack is called the Silver City. The reason is thinner than you might think.",
      chapters: [
        {
          title: "First, draw it fine",
          text: [
            "The craft is called tarakasi. Silver is melted, cast into a rod and pressed into a long thin wire.",
            "Then fingers twist it into shape and solder holds it there. No password needed.",
          ],
          picture: {
            name: "hairpin",
            alt: "A flower of coiled silver wire mounted on a two pronged hairpin",
            caption: "A Bela Kanta, an Odia ornament for the hair",
          },
        },
        {
          title: "Then build a ship",
          text: [
            "Enough wire, patiently bent, will make a ship with sails, flags and the head of a bird. It has not been known to lose signal.",
          ],
          picture: {
            name: "silver-ship",
            alt: "A silver filigree ship with a bird's head, sails and flags in a glass case",
            caption: "A peacock ship at the Odisha Crafts Museum",
          },
        },
        {
          title: "Now the other wire",
          text: [
            "On Ring Road, Internet Banku deals in the kind that carries things. Less ornamental, and much quicker to Delhi.",
          ],
        },
      ],
    },
    {
      as: "years",
      id: "fort",
      menu: "The fort",
      on: "deep",
      title: "The city is named for a fort",
      lead: "Cuttack comes from Kataka, the fort. The gate of one still stands across town.",
      chapters: [
        {
          year: "989",
          title: "A camp is set up",
          text: [
            "By one historian's reading of an old temple chronicle, Cuttack began as a military cantonment.",
          ],
          picture: {
            name: "fort-gate",
            alt: "A road running up to an arched stone gateway between two massive towers",
            caption: "The gate of Barabati Fort",
          },
        },
        {
          year: "1002",
          title: "A wall against water",
          text: [
            "A stone embankment went up to keep floods out of the new capital. An early and very solid kind of protection software.",
          ],
          picture: {
            name: "mahanadi",
            alt: "Two narrow boats moored on a wide still river with hazy hills behind",
            caption: "The Mahanadi at Cuttack",
          },
        },
        {
          year: "Later",
          title: "A firewall of sorts",
          text: [
            "The fort had a stone paved moat, ten metres wide on two sides and twenty on the other two. The moat and the gate are still there.",
          ],
          picture: {
            name: "fort-walls",
            alt: "A long wall of large stone blocks on grass under a cloudy blue sky",
            caption: "Stonework at Barabati Fort",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The cafe",
      on: "paper",
      title: "Log on without a moat",
      lead: "An internet cafe is for the moment your own connection, or your lack of one, lets you down.",
      offers: [
        {
          name: "Internet access",
          detail: "The one thing the listing promises, and the one in the name.",
        },
        {
          name: "A first number",
          detail: "93371 78875. Ring and ask whether the job you have in mind can be done.",
        },
        {
          name: "A second number",
          detail: "94396 82372. A good cafe keeps a backup.",
        },
        {
          name: "A desk that isn't yours",
          detail: "No hours are listed, so call before you carry your papers across town.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Ping the neighbours",
      lead: "Each arrow points the true way from the door. The nearest answers in about fifty metres.",
      stops: [
        "Indian Bank",
        "Poly Hospital",
        "Kidy Care Hospital",
        ["Raghunath Jew Degree College", "Raghunath Jew College"],
        "Bidanasi Police Station",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "The last hop is on foot",
      lead: "Ring Road, Cuttack 753001. The whole city once went by the name Bidanasi Kataka.",
      note: "No hours are listed. Ring 93371 78875 or 94396 82372 before setting out.",
    },
  ],
  ending: { as: "roof", line: "Still on the line" },
  address: ["Ring Road", "Cuttack, Odisha 753001"],
  phone: { label: "93371 78875", href: "tel:+919337178875" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13135689777" },
    { label: "Wikipedia on Cuttack", href: "https://en.wikipedia.org/wiki/Cuttack" },
    { label: "Wikipedia on Tarakasi", href: "https://en.wikipedia.org/wiki/Tarakasi" },
    { label: "Wikipedia on Barabati Fort", href: "https://en.wikipedia.org/wiki/Barabati_Fort" },
  ],
};

export default story;
