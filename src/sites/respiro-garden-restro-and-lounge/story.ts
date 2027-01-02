import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "sill",
  name: ["Respiro"],
  town: "Khapri, Nagpur",
  title: "Respiro Garden Restro and Lounge on Umred Road, Nagpur",
  description:
    "A garden restaurant and lounge on Umred Road at Khapri. Respiro is Italian for breath, and the Zero Mile Stone is a good way behind you.",
  intro: "A garden restaurant and lounge on Umred Road at Khapri, south-east of Nagpur.",
  action: { label: "Call Respiro", href: "tel:+919244441313" },
  places: [
    "The country south-east of Nagpur",
    "Fields and ponds at Khapri",
    "Umred Road",
    "Beside the road",
  ],
  sections: [
    {
      as: "sheets",
      id: "breath",
      menu: "The name",
      title: "Respiro means breath",
      lead: "In Italian it is a breath. In Spanish it is also a breather, which you may have earned.",
      chapters: [
        {
          title: "Leave the buzz",
          text: [
            "Respiro's own Instagram calls it a drive to “escape city Buzz”. The city will manage without you for one dinner.",
          ],
          picture: {
            name: "city-night",
            alt: "Rows of lit buildings in a city under a hazy night sky",
            caption: "Nagpur at night, seen from Sitabuldi",
          },
        },
        {
          title: "Fresh air, fresh plates",
          text: [
            "The same line promises “Fresh Air, Fresh plates, Fresher Drinks”. A garden is a sensible place to keep the first of those.",
          ],
          picture: {
            name: "field",
            alt: "A green field of young plants with large trees beyond it",
            caption: "A field in Nagpur",
          },
        },
        {
          title: "The road goes on",
          text: [
            "Further along the Umred side is the Umred Karhandla sanctuary, home to tigers, leopards and sloth bears. They do not take bookings.",
          ],
          picture: {
            name: "tiger",
            alt: "A tiger walking across a dirt track lined with trees and dry grass",
            caption: "A tiger crossing a track at Umred Karhandla",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "paper",
      title: "What to do while breathing",
      lead: "An Indian and Chinese kitchen, for vegetarians and for everyone else.",
      offers: [
        {
          name: "Tables outdoors",
          detail: "The garden in the name. The map listing counts room for 500.",
        },
        {
          name: "Tandoori chicken",
          detail: "Singled out by a dining guide, along with dal tadka and garlic naan.",
        },
        {
          name: "Veg Kolhapuri",
          detail: "Picked out by another listing, with butter naan and crispy corn.",
        },
        {
          name: "Live music",
          detail: "In the evenings, say the listings. Ring to ask what is on tonight.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      title: "Zero Mile is behind you",
      lead: "Nagpur's Zero Mile Stone of 1907 is held to mark the middle of India. Arrows point the true way.",
      stops: [
        "Jagannath Mandir",
        ["Khapri Raja", "Khapri Raja village"],
        ["Zero Mile Stone", "Zero Mile Stone"],
        ["Umred", "Umred town"],
        ["Umred Karhandla WLS", "Karhandla sanctuary"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come up for air",
      lead: "On Umred Road at Khapri. Telephone 92444 41313.",
      note: "Listings disagree on opening time, half past four or six. Ring before you set out.",
    },
  ],
  ending: {
    as: "picture",
    line: "And breathe out",
    picture: {
      name: "lake",
      alt: "A low sun over a wide still lake, with stones along the near shore",
      caption: "Ambazari Lake, Nagpur",
    },
  },
  address: ["Umred Road, Khapri", "Nagpur, Maharashtra"],
  phone: { label: "92444 41313", href: "tel:+919244441313" },
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/11463532157" },
    { label: "Respiro on Instagram", href: "https://www.instagram.com/respiro_ngp/" },
    {
      label: "Restaurant Guru",
      href: "https://restaurant-guru.in/Respiro-Garden-Restro-Lounge-Khapri-Maharashtra",
    },
    { label: "Wheree", href: "https://respiro-garden-restro-lounge.wheree.com/menu" },
    { label: "Wiktionary on respiro", href: "https://en.wiktionary.org/wiki/respiro" },
    {
      label: "Wikipedia on the Zero Mile Stone",
      href: "https://en.wikipedia.org/wiki/Zero_Mile_Stone_(Nagpur)",
    },
    {
      label: "Wikipedia on the sanctuary",
      href: "https://en.wikipedia.org/wiki/Umred_Pauni_Karhandla_Wildlife_Sanctuary",
    },
  ],
};

export default story;
