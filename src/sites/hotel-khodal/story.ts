import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "window",
  name: ["Hotel", "Khodal"],
  town: "Jetpur, Gujarat",
  title: "Hotel Khodal, Junagadh Road at Tin Batti Chowk, Jetpur",
  description:
    "A hotel on Junagadh Road in Jetpur, the town that prints khanga for Africa. The cloth travels. The hotel stays at Tin Batti Chowk.",
  intro: "A hotel on Junagadh Road at Tin Batti Chowk, Jetpur, opposite the police line.",
  light: { open: "By its map listing, the door is open at every hour." },
  action: { label: "Call the hotel", href: "tel:+912823227373" },
  places: [
    "Jetpur and the Bhadar",
    "The printing town",
    "Around Junagadh Road",
    "The hotel's roof",
  ],
  sections: [
    {
      as: "sheets",
      id: "cloth",
      menu: "The cloth",
      on: "paper",
      title: "Cloth that travels",
      lead: "Jetpur is famous for printing khanga and kitenge, cloth worn in Africa.",
      chapters: [
        {
          title: "Border, middle, name",
          text: [
            "A khanga has a wide border, a field in the middle and a strip of words, usually Swahili. The strip is called the jina, which means name.",
          ],
          picture: {
            name: "khanga",
            alt: "Yellow printed cloth with a green palm tree, a leafy brown border and a line of Swahili",
            caption: "A khanga photographed in Tanzania",
          },
        },
        {
          title: "Most of it leaves",
          text: [
            "A Textile Commissioner's profile of Jetpur puts about 70 percent of its goods down for export. The sarees mostly go to Kolkata and Tamil Nadu.",
          ],
          picture: {
            name: "khanga-rail",
            alt: "Rows of brightly printed cloths hung over rails",
            caption: "Kanga and kitenge cloth on sale",
          },
        },
        {
          title: "A river town",
          text: [
            "Jetpur stands on the Bhadar. Dyeing cotton began here in 1950, block printing followed in 1955 and screens from 1968. Water has since run short.",
          ],
          picture: {
            name: "drying",
            alt: "Lengths of blue tie-dyed cloth hanging side by side",
            caption: "Tie-dyed cloth drying in Jaipur",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "stay",
      menu: "The stay",
      on: "deep",
      title: "This one stays put",
      lead: "Raj Nandani Complex, on Junagadh Road. A directory dates the hotel to 2012.",
      offers: [
        {
          name: "Eighteen AC rooms",
          detail: "So says the hotel's Wikimapia entry, which also promises very clean ones.",
        },
        {
          name: "Families",
          detail: "The same entry speaks of a family environment.",
        },
        {
          name: "Any hour",
          detail: "The map lists it as open day and night. Ring ahead for a late arrival.",
        },
        {
          name: "Three lamps",
          detail: "Tin batti reads as three lamps. A fine corner to be looking for a bed.",
        },
      ],
    },
    {
      as: "lit",
      id: "door",
      on: "paper",
      title: "Something for a doorway",
      text: "In western India a toran is hung over a door for good fortune. The hotel's name is a respected one too: Khodal is another name for the goddess Khodiyar, who rides a crocodile.",
      picture: {
        name: "toran",
        alt: "An embroidered door hanging with flowers, small mirrors and five pointed tabs",
        caption: "A toran from Saurashtra, 20th century",
      },
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Look for three lamps",
      lead: "Tin Batti Chowk, Junagadh Road, opposite the police line.",
      note: "Ring 02823 227373 for a room before setting out.",
    },
  ],
  ending: { as: "roof", line: "The light is on for you" },
  address: ["Raj Nandani Complex, Junagadh Road", "Tin Batti Chowk, Jetpur, Gujarat 360370"],
  phone: { label: "02823 227373", href: "tel:+912823227373" },
  sources: [
    { label: "The hotel's map listing", href: "https://www.openstreetmap.org/node/5259189322" },
    {
      label: "Bhomyo's listing",
      href: "https://www.bhomyo.com/business-details/Jetpur/o7dte6ETqD/rajnandni-complex-junagadh-road-tom-batti-chok",
    },
    {
      label: "The hotel on Wikimapia",
      href: "https://wikimapia.org/27829548/HOTEL-KHODAL-02823-227373",
    },
    {
      label: "Textile Commissioner on Jetpur",
      href: "https://www.txcindia.gov.in/html/F_Jetpur.pdf",
    },
    {
      label: "Wikipedia on the kanga",
      href: "https://en.wikipedia.org/wiki/Kanga_(garment)",
    },
    { label: "Wikipedia on Jetpur", href: "https://en.wikipedia.org/wiki/Jetpur,_Navagadh" },
    { label: "Wikipedia on Khodiyar", href: "https://en.wikipedia.org/wiki/Khodiyar" },
    { label: "Wikipedia on Khodaldham", href: "https://en.wikipedia.org/wiki/Khodaldham" },
    { label: "Wikipedia on torana", href: "https://en.wikipedia.org/wiki/Torana" },
    {
      label: "Wiktionary on batti",
      href: "https://en.wiktionary.org/wiki/%E0%AA%AC%E0%AA%A4%E0%AB%8D%E0%AA%A4%E0%AB%80",
    },
  ],
};

export default story;
