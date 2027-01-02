import type { Story } from "@/story/story";

const story: Story = {
  theme: "carmine",
  photos: "natural",
  opening: "window",
  name: ["Shiva Shakthi", "Industries & Rolling Mill"],
  town: "Chimasandra, Bengaluru",
  title: "Shiva Shakthi Industries And Rolling Mill, Chimasandra",
  description:
    "A rolling mill at Byappanahalli village, Chimasandra, and the long story of squeezing metal between two rollers.",
  intro: "A rolling mill at Byappanahalli village in Chimasandra, east Bengaluru.",
  light: { open: "Open now, and by its map listing at every other hour too." },
  action: { label: "Call the mill", href: "tel:+919341224286" },
  places: [
    "Bengaluru and the country east",
    "Fields and roofs near the city",
    "Around Chimasandra",
    "The mill's roof",
  ],
  sections: [
    {
      as: "years",
      id: "rolls",
      menu: "The rolls",
      on: "deep",
      title: "In short, out long",
      lead: "Metal goes between two rollers and comes out thinner and longer. Chapati makers know the idea.",
      chapters: [
        {
          year: "1480",
          title: "Leonardo sketches one",
          text: [
            "Leonardo da Vinci drew a machine to roll lead for stained glass windows. Nothing shows that anyone built it.",
          ],
        },
        {
          year: "1590",
          title: "England gets slitting",
          text: [
            "Slitting mills arrived from what is now Belgium. A flat plate of iron went between grooved rolls and left as rods.",
          ],
          picture: {
            name: "diderot",
            alt: "Engraved plate with front and side views of rollers held in heavy frames",
            caption: "Rolls and cutters, from Diderot's French Encyclopédie",
          },
        },
        {
          year: "1875",
          title: "A painter finishes one",
          text: [
            "Adolph Menzel painted a German mill that made railway rails, glowing iron and all. The picture hangs in Berlin.",
          ],
          picture: {
            name: "menzel",
            alt: "Painting of a crowded, dim workshop where workers handle glowing metal beside rollers",
            caption: "Menzel's Iron Rolling Mill",
          },
        },
      ],
    },
    {
      as: "beside",
      id: "steel",
      menu: "Steel",
      on: "paper",
      title: "Steel has a Kannada past",
      lead: "Long before the big mills, southern India was making a steel that travelled.",
      chapters: [
        {
          title: "Say ukku",
          text: [
            "Ukku is Kannada for steel. The English word wootz is probably a misreading of it.",
            "Wootz was made in crucibles, sent abroad in cakes and prized for the blades of Damascus.",
          ],
        },
        {
          title: "Rolls on a bench",
          text: [
            "The same squeeze works at table size. Goldsmiths use little mills like this one for sheet and wire.",
          ],
          picture: {
            name: "hand-mill",
            alt: "A small green bench machine with two wheels in the middle and a set of rollers at each end",
            caption: "A goldsmith's rolling mill",
          },
        },
        {
          title: "Older than the mill",
          text: [
            "Bidarahalli, just west, has an inscribed stone of 1517 that records a donation. Stone keeps its shape.",
          ],
          picture: {
            name: "stone",
            alt: "A rough pointed stone slab carved with symbols and lines of old script",
            caption: "The Bidarahalli stone, from a 3D scan",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "mill",
      menu: "The mill",
      on: "deep",
      title: "Shakti means power",
      lead: "A good word to have over the door of a rolling mill. The rest of the sign says what happens inside.",
      picture: {
        name: "rails",
        alt: "Old sepia view of a large mill with long bars running out between heavy rollers and a man standing above",
        caption: "Steel rails leaving the rolls, on an old stereo card",
      },
      offers: [
        { name: "A rolling mill", detail: "It is in the name, so nobody has to guess." },
        { name: "Industries", detail: "Also in the name. Ring to ask what is being made." },
        { name: "Round the clock", detail: "Its map listing says every day, all hours." },
        {
          name: "93412 24286",
          detail: "Ask which sizes and what quantity before sending a lorry.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from the mill",
      lead: "Every arrow points the true way from the door.",
      stops: [
        "Bidarahalli Lake",
        ["Hoskote", "Hoskote town"],
        ["Hoodi", "Hoodi railway halt"],
        ["Whitefield (Kadugodi)", "Whitefield (Kadugodi)"],
        ["Krishnarajapura", "Krishnarajapura station"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "The long way ends here",
      lead: "181, 2 Byappanahalli Village, Chimasandra.",
      note: "Ring 93412 24286 before setting out. The listing is an old one and hours can change.",
    },
  ],
  ending: { as: "roof", line: "And out it comes, longer" },
  address: ["181, 2 Byappanahalli Village", "Chimasandra, Bengaluru 560049"],
  phone: { label: "93412 24286", href: "tel:+919341224286" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/5371976438" },
    { label: "Wikipedia on rolling", href: "https://en.wikipedia.org/wiki/Rolling_(metalworking)" },
    {
      label: "National Museum of Industrial History on early rolling",
      href: "https://steelmuseum.org/206_Mill_Exhibit_2018/early_history.cfm",
    },
    { label: "Wikipedia on wootz steel", href: "https://en.wikipedia.org/wiki/Wootz_steel" },
    { label: "Wiktionary on wootz", href: "https://en.wiktionary.org/wiki/wootz" },
    {
      label: "Wiktionary on shakti",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B6%E0%A4%95%E0%A5%8D%E0%A4%A4%E0%A4%BF",
    },
    {
      label: "Wikipedia on Menzel's painting",
      href: "https://en.wikipedia.org/wiki/The_Iron_Rolling_Mill_(Modern_Cyclopes)",
    },
    {
      label: "The Bidarahalli stone on Wikimedia Commons",
      href: "https://commons.wikimedia.org/wiki/File:Digital_Image_of_the_Bidarahalli_1517CE_Donation_Inscription_01.png",
    },
  ],
};

export default story;
