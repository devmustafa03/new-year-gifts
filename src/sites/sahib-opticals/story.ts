import type { Story } from "@/story/story";

const story: Story = {
  theme: "marquee",
  photos: "natural",
  opening: "window",
  name: ["Sahib", "Opticals"],
  town: "BRS Nagar, Ludhiana",
  title: "Sahib Opticals, optician on J Block Road in BRS Nagar, Ludhiana",
  description:
    "An optician on J Block Road in BRS Nagar, Ludhiana, and the story of the Indian spectacles that had an emerald for glass.",
  intro: "An optician on J Block Road in BRS Nagar, Ludhiana.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Closed now. Opens {when} at {opens}.",
  },
  action: { label: "Call the optician", href: "tel:+917818830007" },
  places: [
    "Ludhiana and the fields around it",
    "The west of the city",
    "BRS Nagar",
    "The optician's door",
  ],
  sections: [
    {
      as: "beside",
      id: "stones",
      menu: "Gem lenses",
      on: "deep",
      title: "Lenses cut from an emerald",
      lead: "Coloured lenses are an old idea here. In 17th century Mughal India they came out of the jewel box.",
      chapters: [
        {
          title: "Green, for a start",
          text: [
            "One pair had two slices of a single Colombian emerald for lenses. It was made for a prince, and which prince nobody now knows.",
            "Emeralds were believed to heal and to ward off evil. The two lenses weigh about 27 carats, so do not sit on them.",
          ],
          picture: {
            name: "emerald",
            alt: "Pale green emerald crystals standing on rock against black",
            caption: "Emerald crystals from Muzo in Colombia, uncut",
          },
        },
        {
          title: "Or clear as diamond",
          text: [
            "A second pair has diamond lenses, split from one stone believed to come from the Golconda mines. Sotheby's offered both pairs in London in 2021.",
          ],
          picture: {
            name: "diamond-map",
            alt: "Old printed map of India marking its diamond fields",
            caption: "The diamond fields of India, mapped in a book of 1904",
          },
        },
      ],
    },
    {
      as: "sheets",
      id: "glass",
      menu: "Plain glass",
      on: "paper",
      title: "The rest made do with glass",
      lead: "No spectacles are known in India before the 16th century. Contact with the Portuguese brought them in.",
      chapters: [
        {
          title: "A painter puts his on",
          text: [
            "Between 1565 and 1570 Mir Sayyid Ali painted his father, the artist Mir Musavvir, reading a long scroll through riveted spectacles, low on his nose.",
            "The scroll is the old man's request to the emperor Humayun for work. A job letter deserves a second look. The portrait is in the Musée Guimet in Paris.",
          ],
          picture: {
            name: "grinding",
            alt: "Coloured engraving of women grinding lenses while two men try on spectacles",
            caption: "Lenses ground and spectacles tried on, in a German engraving",
          },
        },
        {
          title: "Somebody grinds the lens",
          text: [
            "A lens has to be shaped before it helps anyone. This French plate shows the bench, and below it every curve from nearly flat to very round.",
          ],
          picture: {
            name: "workshop",
            alt: "Engraving of a spectacle maker's workshop above diagrams of lens shapes and tools",
            caption: "The spectacle maker's workshop and lenses, a French engraving",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "Your colour, no quarry needed",
      lead: "The shop's own posts have offered coloured contact lenses. No prince required.",
      offers: [
        {
          name: "Coloured contact lenses",
          detail: "Seen in the shop's own posts. Ask which colours are in today.",
        },
        { name: "Spectacles", detail: "An optician's daily work, and no carats to count." },
        {
          name: "Every day of the week",
          detail: "10 in the morning to 9 at night, Sunday included.",
        },
        { name: "A call before you come", detail: "78188 30007. Easy to read, with or without." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Now look around J Block",
      lead: "A distance test from the optician's door. The far ones are a fair walk.",
      stops: [
        ["Shri Guru Harkrishan Ji Park", "Guru Harkrishan Park"],
        "Chirayu Hospital",
        ["BRS Nagar Community Centre", "Community Centre"],
        "NG Hospital",
        "Wave Cinemas",
        "Ferozepur Road Flyover",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "See you on J Block Road",
      lead: "212/100 J Block Road, BRS Nagar.",
      note: "Open daily from 10 to 9. The number is 78188 30007.",
    },
  ],
  ending: { as: "roof", line: "Clear as day, no emerald" },
  address: ["212/100 J Block Road, BRS Nagar", "Ludhiana, Punjab 141012"],
  phone: { label: "78188 30007", href: "tel:+917818830007" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/10976256049" },
    { label: "The shop on Facebook", href: "https://www.facebook.com/sahibopticalsldh/" },
    {
      label: "National Jeweler on the gem spectacles",
      href: "https://nationaljeweler.com/articles/10239-through-emerald-colored-glasses-see-the-gem-spectacles-going-to-auction",
    },
    {
      label: "Sotheby's on the sale",
      href: "https://www.sothebys.com/en/press/precious-spectacles-with-diamond-emerald-lenses-from-mughal-india-to-be-offered-at-auction-with-estimate-of-over-4-million",
    },
    {
      label: "IDSK paper on painted spectacles",
      href: "https://idsk.edu.in/wp-content/uploads/2015/07/OP-38.pdf",
    },
  ],
};

export default story;
