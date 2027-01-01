import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  photos: "natural",
  opening: "window",
  name: ["Modern", "Aaji"],
  town: "Seven Bungalows, Andheri West",
  title: "Modern Aaji, Maharashtrian and Malwani food at Seven Bungalows",
  description:
    "A kitchen at Seven Bungalows, Andheri West, named for a grandmother of the up to date kind.",
  intro: "Maharashtrian and Malwani food from Seven Bungalows, Andheri West, Mumbai.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Resting just now by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call Aaji", href: "tel:+918605171819" },
  places: ["Mumbai and its creeks", "Versova by the sea", "Seven Bungalows", "The kitchen's door"],
  sections: [
    {
      as: "beside",
      id: "aaji",
      menu: "The name",
      on: "paper",
      title: "Aaji has moved with the times",
      lead: "Aaji is Marathi for grandmother. This one is modern.",
      chapters: [
        {
          title: "She sends it over",
          text: [
            "Zomato lists the kitchen as delivery only. The old rule was that you visit your grandmother. Here the food does the visiting.",
          ],
        },
        {
          title: "And stays up late",
          text: [
            "By the map listing she serves from half past ten to half past three, then from half past seven until midnight. Some grandmothers are asleep by then.",
          ],
          picture: {
            name: "beach",
            alt: "Versova beach in Mumbai",
            caption: "Versova beach, Mumbai",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "thali",
      menu: "The thalis",
      on: "deep",
      title: "What Aaji packs",
      lead: "Thalis named on the kitchen's Zomato menu. The day's list is the one to trust.",
      offers: [
        { name: "Veg thali", detail: "For the one at the table who said no fish." },
        { name: "Egg thali", detail: "The middle path." },
        { name: "Chicken sagoti", detail: "A thali built round the chicken dish of that name." },
        { name: "Pomfret and surmai", detail: "Each has a thali of its own." },
        { name: "Bangda and jawla", detail: "Mackerel, and the very small prawns." },
      ],
    },
    {
      as: "sheets",
      id: "coast",
      menu: "The coast",
      title: "The Konkan, in a box",
      lead: "Malwani cooking comes from the southern Konkan, and it likes three things in particular.",
      chapters: [
        {
          title: "Fish first",
          text: [
            "Fish leads the Malwani table. Bangda, the mackerel, is a regular, and it has never once arrived late for the pan.",
          ],
          picture: {
            name: "mackerel",
            alt: "A shoal of Indian mackerel swimming in blue water",
            caption: "Indian mackerel, photographed in the Maldives",
          },
        },
        {
          title: "Then kokum and coconut",
          text: [
            "Coconut goes in generously. Kokum brings the sourness, and together with coconut milk it makes the pink drink called sol kadhi.",
          ],
          picture: {
            name: "kokum",
            alt: "Kokum branches with glossy leaves and round red and green fruit",
            caption: "Kokum, fruit and leaves",
          },
        },
      ],
    },
    {
      as: "beside",
      id: "seven",
      on: "paper",
      title: "Seven bungalows, and one left",
      lead: "The quarter is said to be named for seven houses that belonged to prominent people.",
      chapters: [
        {
          title: "Who had them",
          text: [
            "The maharajas of Gwalior and Kutch are on the list, and so is Dadabhai Naoroji. Only the Chinai family's house, from the 1930s, survives as built.",
          ],
        },
        {
          title: "Before any bungalow",
          text: [
            "Versova began as a small Koli fishing settlement. Fish was on the menu here long before anyone printed one.",
          ],
          picture: {
            name: "chart",
            alt: "An old sea chart of the river mouth at Versova, with a drawing of the coast below",
            caption: "Versova, surveyed in 1777",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Out from Aaji's door",
      lead: "Each arrow points the true way. The sea is under five hundred metres off.",
      stops: [
        ["Dadabhai Naoroji Udyan", "Dadabhai Naoroji garden"],
        ["Central Fisheries Institute", "Fisheries Institute"],
        ["Rangshila Theatre and Acting School", "Rangshila Theatre"],
        "Someshwar Temple",
        "Versova Beach",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find her",
      on: "deep",
      title: "Where Aaji is to be found",
      lead: "A4 Vashveen CHSL, Seven Bungalows, Andheri West.",
      note: "Listings differ on hours and numbers. Ring 86051 71819 before setting your heart on a thali.",
    },
  ],
  ending: { as: "roof", line: "Aaji says eat" },
  address: ["A4 Vashveen CHSL, Seven Bungalows", "Andheri West, Mumbai 400061"],
  phone: { label: "86051 71819", href: "tel:+918605171819" },
  sources: [
    { label: "The kitchen's map listing", href: "https://www.openstreetmap.org/node/11341347607" },
    { label: "Zomato listing", href: "https://www.zomato.com/mumbai/modern-aaji-7-bungalows" },
    {
      label: "Wiktionary on aaji",
      href: "https://en.wiktionary.org/wiki/%E0%A4%86%E0%A4%9C%E0%A5%80",
    },
    {
      label: "Wikipedia on Seven Bungalows",
      href: "https://en.wikipedia.org/wiki/Seven_Bungalows",
    },
    { label: "Wikipedia on Versova", href: "https://en.wikipedia.org/wiki/Versova,_Mumbai" },
    {
      label: "Wikipedia on Malvani cuisine",
      href: "https://en.wikipedia.org/wiki/Malvani_cuisine",
    },
  ],
};

export default story;
