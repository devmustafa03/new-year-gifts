import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "panel",
  name: ["Paraekulam", "Pollution Test Lab"],
  town: "Kottayam",
  title: "Paraekulam Pollution Test Lab, by the Collectorate in Kottayam",
  description:
    "A vehicle pollution testing lab by the Collectorate in Kottayam, a town that likes things in writing, exhaust included.",
  intro: "A pollution testing lab for vehicles, by the Collectorate in Kottayam.",
  action: { label: "Call the lab", href: "tel:+914812560229" },
  places: ["Kottayam and its waters", "Kottayam town", "Around the Collectorate", "The lab's door"],
  sections: [
    {
      as: "years",
      id: "writing",
      menu: "In writing",
      on: "paper",
      title: "This town likes it in writing",
      lead: "Kottayam is nicknamed the City of Letters. It has the paperwork to prove it.",
      chapters: [
        {
          year: "1821",
          title: "A press arrives",
          text: [
            "Benjamin Bailey set up the CMS Press here, the first Malayalam printing press in Kerala.",
          ],
          picture: {
            name: "bailey-statue",
            alt: "A bust of a bearded man on a dark pedestal in front of a white building",
            caption: "Benjamin Bailey, outside the CMS Press",
          },
        },
        {
          year: "1989",
          title: "Everyone can read it",
          text: [
            "Kottayam became the first town in India with full literacy. Small print has had nowhere to hide since.",
          ],
          picture: {
            name: "college-gate",
            alt: "A blue arched college gate over a road entrance, with trees behind",
            caption: "The gate of CMS College, founded in 1817",
          },
        },
        {
          year: "2024",
          title: "Letters get a museum",
          text: [
            "Aksharam, a museum of language, literature and culture, opened at Mariyappally in Kottayam.",
          ],
          picture: {
            name: "letters-museum",
            alt: "A red and grey building with a sharply slanted roof at the end of a paved drive",
            caption: "The Aksharam museum",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "test",
      menu: "The test",
      on: "deep",
      title: "Now the exhaust has its say",
      lead: "India's pollution certificate, Form 59, has boxes like these. The engine decides which apply.",
      offers: [
        {
          name: "Carbon monoxide",
          detail: "No colour and no smell, so a nose is no help. Written as a percentage.",
        },
        { name: "Hydrocarbons", detail: "Counted in parts per million. A very small headcount." },
        {
          name: "Lambda",
          detail: "The air and fuel balance, read with the engine at about 2500 rpm.",
        },
        { name: "Smoke density", detail: "How much light the smoke swallows, per metre." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from the lab",
      lead: "Each arrow points the true way. Benjamin Bailey of the press is out here too, as an artwork.",
      stops: [
        "Police Parade Ground",
        "Municipal Park",
        "Benjamin Bailey",
        ["Kottayam", "Kottayam railway station"],
        ["Mamman Mappila Town Hall", "Town Hall"],
        "CSI Ascension church",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Bring the whole vehicle",
      lead: "By the Collectorate, on NH 183, which used to be NH 220.",
      note: "Ring for the hours before driving over: 0481 2560229. The same number is listed for Jaypees Weigh Bridge.",
    },
  ],
  ending: { as: "wall", line: "Now breathe out" },
  address: ["Collectorate Junction, NH 183", "Kottayam 686002"],
  phone: { label: "0481 2560229", href: "tel:+914812560229" },
  sources: [
    { label: "The lab's map listing", href: "https://www.openstreetmap.org/node/6619203487" },
    {
      label: "OpenAlfa on the shared number",
      href: "https://streets.openalfa.in/kottayam_kottayam/shopping",
    },
    { label: "Wikipedia on Kottayam", href: "https://en.wikipedia.org/wiki/Kottayam" },
    { label: "Wikipedia on the CMS Press", href: "https://en.wikipedia.org/wiki/CMS_Press" },
    {
      label: "Kerala Kaumudi on Aksharam",
      href: "https://keralakaumudi.com/en/news/news.php?id=1431693&u=cm-pinarayi-vijayan-inaugurates-indias-first-language-literature-cultural-museum-aksharam-1431693",
    },
    {
      label: "Form 59 at Parivahan",
      href: "https://parivahan.gov.in/sites/default/files/DownloadForm/cmvr/FORM-59.pdf",
    },
    {
      label: "Wikipedia on carbon monoxide",
      href: "https://en.wikipedia.org/wiki/Carbon_monoxide",
    },
  ],
};

export default story;
