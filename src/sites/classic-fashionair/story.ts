import type { Story } from "@/story/story";

const story: Story = {
  theme: "walnut",
  opening: "window",
  name: ["Classic", "Fashionair"],
  town: "Rampur, Uttar Pradesh",
  title: "Classic Fashionair, women's clothes on Rah-e-Raza Road, Rampur",
  description:
    "A women's clothes shop opposite the Collectorate on Rah-e-Raza Road in Rampur. Rah is a way and raza can be a glad yes, which suits a fitting.",
  intro: "Women's clothes, opposite the Collectorate on Rah-e-Raza Road in Rampur.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+918077418218" },
  places: ["Rampur and the Kosi", "The town", "Around Rah-e-Raza Road", "The shop's door"],
  sections: [
    {
      as: "beside",
      id: "road",
      menu: "The road",
      on: "paper",
      title: "An address that could say yes",
      lead: "Rah is a way. Raza can mean approval, though the road may simply carry a Nawab's name.",
      chapters: [
        {
          title: "The way",
          text: [
            "Rah came into Urdu from Persian and means a path or a route. Rampur built handsome things to walk through.",
          ],
          picture: {
            name: "gateway",
            alt: "Old black and white photograph of a tall pointed gateway with carved arches and small minarets",
            caption: "The Artillery Lines gate in Rampur, about 1911",
          },
        },
        {
          title: "The other Raza",
          text: [
            "Rampur also gives the name to its library. Nawab Faizullah Khan began the collection in 1774, and it holds more than 12,000 rare manuscripts.",
          ],
          picture: {
            name: "library",
            alt: "A large salmon and white building with domes and towers behind a green lawn and palm trees",
            caption: "The Raza Library, Rampur",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "cloth",
      on: "deep",
      title: "Every outfit needs a raza",
      text: "It starts as a boll on a cotton bush, or as something newer from a mill. It ends in front of a mirror, waiting for approval.",
      picture: {
        name: "cotton",
        alt: "Black and white engraving of a leafy cotton plant with flowers, and an open boll beside it",
        caption: "The cotton plant, from a French book of 1873",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The shop",
      on: "paper",
      title: "What gets a yes here",
      lead: "Classic Fashionair, A-208, New Avas Vikas, across from the Collectorate.",
      offers: [
        {
          name: "Women's clothes",
          detail: "The shop's line, by its map listing. The mirror has the casting vote.",
        },
        {
          name: "Cash or debit card",
          detail: "Both are listed. Compliments are not accepted as payment.",
        },
        {
          name: "Tuesday to Sunday",
          detail: "10:30 in the morning to 8:30 at night. Mondays are for wearing it.",
        },
        {
          name: "A telephone",
          detail: "80774 18218. Ask before you cross town.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      title: "Other ways from the door",
      lead: "Each arrow points the true way from the shop.",
      stops: [
        ["St. Josephs Hospital, Rampur", "St. Joseph's Hospital"],
        "Shivi Cinema",
        "Hotel Lords",
        "Ambedkar Park",
        "RamLila Ground",
        ["Civil Lines Police Station, Rampur", "Civil Lines Police"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Monday says no",
      lead: "A-208, New Avas Vikas, Opposite Collectorate, Rah-e-Raza Road.",
      note: "Hours are from the map listing. On a festival day, ring 80774 18218 first.",
    },
  ],
  ending: { as: "wall", line: "Go home with a yes" },
  address: ["A-208, New Avas Vikas, Opposite Collectorate", "Rah-e-Raza Road, Rampur 244901"],
  phone: { label: "80774 18218", href: "tel:+918077418218" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/10783618645" },
    {
      label: "Wiktionary on raza",
      href: "https://en.wiktionary.org/wiki/%D8%B1%D8%B6%D8%A7",
    },
    {
      label: "Wiktionary on rah",
      href: "https://en.wiktionary.org/wiki/%D8%B1%D8%A7%DB%81",
    },
    {
      label: "Wikipedia on Rampur",
      href: "https://en.wikipedia.org/wiki/Rampur,_Uttar_Pradesh",
    },
    { label: "Wikipedia on the Raza Library", href: "https://en.wikipedia.org/wiki/Raza_Library" },
  ],
};

export default story;
