import type { Story } from "@/story/story";

const story: Story = {
  theme: "marquee",
  photos: "natural",
  opening: "window",
  name: ["Me Mobile", "Hub"],
  town: "Mullanpur Dakha",
  title: "Me Mobile Hub, new and pre-owned iPhones in Mullanpur Dakha",
  description:
    "New and pre-owned iPhones in Meena Bazar, Mullanpur Dakha. The first meena bazaars were fairs held at the New Year.",
  intro: "A shop for new and pre-owned iPhones in Meena Bazar, Mullanpur Dakha.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now. By its map listing, opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919915443000" },
  places: ["The Ludhiana countryside", "Mullanpur Dakha", "Around Meena Bazar", "The shop's roof"],
  sections: [
    {
      as: "beside",
      id: "bazaar",
      menu: "The bazaar",
      on: "paper",
      title: "A bazaar born at New Year",
      lead: "Long before anyone needed a charger, a Meena Bazaar was an event at the Mughal court.",
      chapters: [
        {
          title: "Open for a few days",
          text: [
            "The emperor Humayun held the first. The fairs came round with Nowruz, the New Year, and ran five to eight days. This one on your street keeps going all year.",
          ],
          picture: {
            name: "chhatta-painting",
            alt: "Painting of a long vaulted bazaar with shops on both sides",
            caption: "A covered bazaar in Delhi's Red Fort, painted by Ghulam Ali Khan",
          },
        },
        {
          title: "Women ran the stalls",
          text: [
            "Noblemen's wives and daughters sold costly things. Men were kept out, apart from the king and a few princes. The guest list is easier now.",
          ],
          picture: {
            name: "chhatta-today",
            alt: "People walking past shops at the mouth of a tall vaulted passage",
            caption: "The same covered bazaar, Chhatta Chowk, in recent years",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "What the stall holds now",
      lead: "iPhones, both the kind in a fresh box and the kind with a past.",
      offers: [
        { name: "New iPhones" },
        { name: "Pre-owned" },
        { name: "Exchange" },
        { name: "EMI available" },
      ],
    },
    {
      as: "lit",
      id: "exchange",
      on: "deep",
      title: "Bring the old one along",
      text: "Exchange is on the shop's own page. Whatever is in your pocket, it is probably younger than this.",
      picture: {
        name: "candlestick",
        alt: "An old upright candlestick telephone with a separate earpiece on a cord",
        caption: "A candlestick telephone made by Western Electric",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Find your signal",
      lead: "Each arrow points the true way from the shop. Ludhiana is further than any of them.",
      stops: [
        ["Ferozepur Road", "Ferozepur Road"],
        "Saini Hospital",
        "Dhir Health Care",
        "Police Station",
        ["Mullanpur", "Mullanpur station"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Ten to eight, every day",
      lead: "Meena Bazar, Mullanpur Dakha, by the map listing's hours.",
      note: "Ask before you set out which phone is in. Ring 99154 43000 or 83603 42428.",
    },
  ],
  ending: { as: "roof", line: "Happy New Year, bazaar" },
  address: ["Meena Bazar", "Mullanpur Dakha, Punjab 141101"],
  phone: { label: "99154 43000", href: "tel:+919915443000" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/way/1267936614" },
    { label: "The shop on Instagram", href: "https://www.instagram.com/memobile_hub/" },
    { label: "Wikipedia on Meena Bazaar", href: "https://en.wikipedia.org/wiki/Meena_Bazaar" },
    { label: "Wikipedia on Chhatta Chowk", href: "https://en.wikipedia.org/wiki/Chhatta_Chowk" },
  ],
};

export default story;
