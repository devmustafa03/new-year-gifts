import type { Story } from "@/story/story";

const story: Story = {
  theme: "mustard",
  opening: "banner",
  name: ["Art Smart's", "Dart Mart"],
  town: "Brady Street, Milwaukee",
  title: "Art Smart's Dart Mart & Juggling Emporium, Brady Street",
  description:
    "Darts, juggling props, kites, yo-yos and gag gifts at Brady and Humboldt in Milwaukee, since April Fool's Day, 1985.",
  intro: "Darts, juggling and whoopee cushions since April Fool's Day, 1985.",
  light: {
    open: "Open until {until}. That leaves {left} to play.",
    closed: "Nobody is throwing anything right now. Open again {when} at {opens}.",
  },
  action: { label: "Find the shop", href: "#visit" },
  places: [
    "Milwaukee, on Lake Michigan",
    "The Lower East Side",
    "Brady Street",
    "Humboldt Avenue at Brady",
  ],
  sections: [
    {
      as: "lit",
      id: "name",
      title: "There is no Art Smart",
      text: "Jim Boland opened in 1985 with a friend's stock of darts and a name from a night at Wolski's Tavern. It belongs to nobody. Somehow it stuck.",
      picture: {
        name: "brady-street",
        alt: "Flags and painted wooden storefronts along East Brady Street",
        caption: "East Brady Street",
      },
    },
    {
      as: "poster",
      id: "shelves",
      menu: "On the shelves",
      title: "Everything a grown-up needs",
      lead: "The sign only has room for two of them.",
      offers: [
        { name: "Darts", detail: "The first stock the shop ever had, and still half the sign." },
        { name: "Juggling props", detail: "The other half. Nobody is born knowing how." },
        {
          name: "Kites & boomerangs",
          detail: "One needs wind. The other needs room, and some nerve.",
        },
        { name: "Yo-yos", detail: "Golf discs too, for people who would rather aim." },
        { name: "Whoopee cushions", detail: "With fake vomit and chattering teeth, for the set." },
      ],
    },
    {
      as: "strip",
      id: "street",
      menu: "Brady Street",
      title: "A walk down Brady Street",
      lead: "Everything here is close enough to juggle on the way.",
      chapters: [
        {
          title: "Start at the far end",
          text: ["Brick, bay windows and a steeple at the far end to steer by."],
          picture: {
            name: "brady-corner",
            alt: "A red and cream brick corner building on East Brady Street, with a steeple behind it",
          },
        },
        {
          title: "Bread first",
          text: ["Peter Sciortino Bakery is at Brady and Humboldt. Darts go better after a roll."],
          picture: {
            name: "corner-bakery",
            alt: "A mosaic of bread loaves on the wall of Peter Sciortino Bakery",
          },
        },
        {
          title: "Look for the steeple",
          text: [
            "St. Hedwig's stands at the same crossing. If you can see it, you are nearly here.",
          ],
          picture: {
            name: "saint-hedwig",
            alt: "The cream brick tower of St. Hedwig's Roman Catholic Church",
          },
        },
        {
          title: "Then the river",
          text: ["The Riverwalk is a quarter of a mile off. Please don't throw anything in."],
          picture: {
            name: "riverwalk-dusk",
            alt: "Lamps lit along the Milwaukee Riverwalk at dusk",
          },
        },
      ],
    },
    {
      as: "then",
      id: "then",
      title: "Same streets, 1892",
      lead: "The crossing was already there. The darts came 93 years later.",
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      title: "Open all seven days",
      lead: "On Humboldt Avenue, just off Brady Street.",
    },
  ],
  ending: { as: "wall", line: "Enjoy life and it will enjoy you" },
  address: ["1695 N Humboldt Avenue", "Milwaukee, WI 53202"],
  phone: { label: "(414) 273-3278", href: "tel:+14142733278" },
  sources: [
    {
      label: "Milwaukee Magazine",
      href: "https://www.milwaukeemag.com/why-you-should-check-out-this-quirky-east-side-shop/",
    },
    { label: "OnMilwaukee", href: "https://onmilwaukee.com/articles/artsmarts" },
    {
      label: "CBS 58",
      href: "https://www.cbs58.com/news/juggling-priorities-inside-brady-streets-quirky-home-for-magic-and-fun",
    },
  ],
};

export default story;
