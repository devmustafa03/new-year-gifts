import type { Story } from "@/story/story";

const story: Story = {
  theme: "carmine",
  photos: "natural",
  opening: "panel",
  name: ["Ramachandi", "Electrical"],
  town: "Kosala, Angul",
  title: "Ramachandi Electrical, electronics shop in Kosala, Angul",
  description:
    "An electrical shop in Kosala, Chhendipada, open day and night by its listing, sharing its name with Kosala's goddess.",
  intro: "An electrical shop in Kosala, near Chhendipada in Angul district.",
  light: { open: "Open now, and by its listing at every other hour too." },
  action: { label: "Call the shop", href: "tel:+919853119868" },
  places: [
    "The hills of Angul",
    "Kosala and its fields",
    "The streets of Kosala",
    "The shop's door",
  ],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "deep",
      title: "A name Kosala knows well",
      lead: "The shop shares it with Goddess Ramachandi, whose temple is here at Kosala.",
      chapters: [
        {
          title: "The temple",
          text: [
            "A large new temple stands on the base of the old one, and old artwork can be seen on the temple walls. It is listed as 28 kilometres from Angul.",
          ],
        },
        {
          title: "The yatra",
          text: [
            "Once a year, on the second day of the dark fortnight of Bhadra, comes the Ramachandi Yatra, also called the Kaduali Yatra. It draws thousands.",
          ],
        },
      ],
    },
    {
      as: "lit",
      id: "light",
      on: "field",
      title: "A light at any hour",
      text: "By its map listing the shop never shuts. Fuses have never been known to wait for morning.",
      picture: {
        name: "bulb",
        alt: "A clear glass light bulb with its wire filament, against a pale background",
        caption: "A clear bulb and its filament",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "When something stops working",
      lead: "An electrical shop, listed on the map under electronics.",
      offers: [
        { name: "Electricals", detail: "It is there in the name, in capital letters on the map." },
        { name: "Day and night", detail: "Listed as open round the clock, every day of the week." },
        { name: "Ring first", detail: "98531 19868. Say what has gone dark." },
      ],
      picture: {
        name: "filament",
        alt: "Close view of a wire filament on its supports inside a glass bulb, against bright light",
        caption: "Inside a light bulb",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from Kosala",
      lead: "Each arrow points the true way from the door, with the distance from the map.",
      stops: [
        ["Jarapada", "Jarapada station"],
        ["Boinda", "Boinda station"],
        ["Angul (town)", "Angul town"],
        ["Talcher (town)", "Talcher"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Follow the wire to Kosala",
      lead: "Kosala, Chhendipada, in Angul district.",
      note: "Coming from far, or very late? Ring 98531 19868 first.",
    },
  ],
  ending: {
    as: "picture",
    line: "Lights on in Kosala",
    picture: {
      name: "barrage",
      alt: "A long barrage across wide brown water, with a stone bank in front",
      caption: "Samal Barrage, near Talcher",
    },
  },
  address: ["Kosala, Chhendipada", "Angul, Odisha 759130"],
  phone: { label: "98531 19868", href: "tel:+919853119868" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4488685591" },
    { label: "Angul forest division on the temple", href: "https://dfoangul.org/tourism.php" },
    { label: "Odisha Tour on the temple", href: "https://odishatour.in/ramachandi-devi-angul/" },
  ],
};

export default story;
