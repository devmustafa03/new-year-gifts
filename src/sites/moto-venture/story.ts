import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "banner",
  name: ["Moto", "Venture"],
  town: "Jail Road, Mangaluru",
  title: "Moto Venture, motorcycle shop on Jail Road in Mangaluru",
  description:
    "Motorcycle accessories, custom work and servicing on Jail Road in Mangaluru. Venture is adventure cut short, and the ghat roads are inland.",
  intro: "Motorcycle accessories, custom work and servicing on Jail Road in Mangaluru.",
  action: { label: "Call the shop", href: "tel:+918088297321" },
  places: [
    "Mangaluru between river and sea",
    "The city by the water",
    "Around Jail Road",
    "The shop's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "word",
      on: "deep",
      menu: "The name",
      title: "Adventure, less two",
      lead: "Venture is adventure with the front clipped off. The rest of the word can be found inland.",
      chapters: [
        {
          title: "Twelve hairpins",
          text: [
            "Charmadi Ghat climbs from the coastal side into Chikkamagaluru by twelve hairpin bends. The road is very narrow, so nobody takes them two at a time.",
          ],
          picture: {
            name: "bend",
            alt: "A narrow road curving round a steep rocky hillside under a blue sky",
            caption: "A bend on Charmadi Ghat",
          },
        },
        {
          title: "Then the rain",
          text: [
            "The monsoon brings Charmadi more than 7,000 millimetres. It starts 153 metres above the sea and ends at 970, mostly damp.",
          ],
          picture: {
            name: "curve",
            alt: "A road bending between green trees and bushes with a large hill beyond",
            caption: "The road on Charmadi Ghat",
          },
        },
        {
          title: "Or Agumbe",
          text: [
            "About 98 kilometres from Mangaluru, Agumbe averages some 7,620 millimetres of rain a year. On a clear evening its sunset point looks all the way to the Arabian Sea.",
          ],
          picture: {
            name: "agumbe-road",
            alt: "A pale road running between trees and an electricity pole under a blue sky",
            caption: "A road at Agumbe",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "work",
      menu: "The work",
      on: "field",
      title: "What a motorcycle gets here",
      lead: "The five jobs the shop names on its own Instagram page.",
      offers: [
        { name: "Accessories" },
        { name: "Bike modification" },
        { name: "Custom jobs" },
        { name: "Paint jobs" },
        { name: "Service & repairs" },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "paper",
      title: "Before the hills, Jail Road",
      lead: "Each arrow points the true way from the door. The jail is on the map too, should anyone doubt the road.",
      stops: [
        "Canara College",
        "Mangalore Jail",
        ["Besant Women's College", "Besant College"],
        "Karangalpady Market",
        "Suchitra Talkies",
        "Tagore Park",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      title: "Shop B3, Jail Road",
      lead: "On Jail Road, opposite Canara College.",
      note: "Listings disagree about closing time, so ring or WhatsApp 80882 97321 first. The map has Sunday off.",
    },
  ],
  ending: {
    as: "picture",
    line: "The rest is up the road",
    picture: {
      name: "hills",
      alt: "Dark wooded slopes falling into a valley with a pointed peak far off",
      caption: "Looking out from Charmadi Ghat",
    },
  },
  address: ["Shop B3, Jail Road, Kodialbail", "Mangaluru, Karnataka 575003"],
  phone: { label: "80882 97321", href: "tel:+918088297321" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/7809794207" },
    { label: "The shop on Instagram", href: "https://www.instagram.com/motoventuremangalore/" },
    { label: "Guardian Gears dealer list", href: "https://guardiangears.in/pages/find-a-store" },
    { label: "Wiktionary on venture", href: "https://en.wiktionary.org/wiki/venture" },
    { label: "Wikipedia on Charmadi Ghat", href: "https://en.wikipedia.org/wiki/Charmadi_Ghat" },
    { label: "Wikipedia on Agumbe", href: "https://en.wikipedia.org/wiki/Agumbe" },
  ],
};

export default story;
