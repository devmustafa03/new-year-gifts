import type { Story } from "@/story/story";

const story: Story = {
  theme: "sky",
  photos: "natural",
  opening: "sill",
  name: ["Raha", "You"],
  town: "Jayanagar, Bengaluru",
  title: "Raha You, smoothie bowls and toast in Jayanagar",
  description:
    "A cafe on 15th Main Road, Jayanagar. Raha is rest in Arabic and money in Finnish, and the cafe takes Mondays off.",
  intro: "A cafe for smoothie bowls, juice and toast on 15th Main Road, Jayanagar.",
  action: { label: "Call the cafe", href: "tel:+916364461575" },
  places: [
    "Bengaluru from above",
    "Jayanagar's grid among the trees",
    "The blocks around 15th Main",
    "The corner with the cafe",
  ],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "Raha means rest. Mostly.",
      lead: "One short word has done a lot of travelling. Two of its stops suit a cafe rather well.",
      chapters: [
        {
          title: "In Arabic, ease",
          text: [
            "Rāḥa is rest, leisure and comfort. It is also the palm of the hand, handy for holding a bowl.",
            "Swahili borrowed it and made it happiness.",
          ],
          picture: {
            name: "siesta",
            alt: "Painting of two farm workers asleep against a haystack, shoes off, with a cart behind",
            caption: "The Siesta, by Van Gogh, after Millet",
          },
        },
        {
          title: "In Finnish, money",
          text: [
            "In Finland raha is what you pay with. It once meant animal hide, when pelts did that job.",
            "So the visit works both ways: bring a little of the Finnish, take away some of the Arabic.",
          ],
          picture: {
            name: "penni",
            alt: "A dark copper coin stamped 1 PENNI 1909",
            caption: "A Finnish penny of 1909",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "card",
      menu: "The card",
      on: "deep",
      title: "Things to eat sitting down",
      lead: "Straight from the cafe's Instagram page, and its map listing agrees.",
      picture: {
        name: "papaya",
        alt: "Coloured etching of a papaya stem with leaves, flowers, two beetles and a cut fruit full of seeds",
        caption: "Papaya, an etching of about 1800",
      },
      offers: [
        { name: "Smoothie bowls", detail: "A drink that gave up and asked for a spoon." },
        { name: "Cold pressed juices", detail: "Pressed cold, which is more than April can say." },
        { name: "Toasts", detail: "Bread, given a second chance." },
      ],
    },
    {
      as: "lit",
      id: "monday",
      on: "paper",
      title: "Even Rest takes a Monday",
      text: "The cafe opens Tuesday to Sunday. On Mondays it does what its name says. The fruit will wait.",
      picture: {
        name: "pomegranate",
        alt: "Watercolour of a pomegranate below a sprig with two orange flowers and green leaves",
        caption: "Pomegranate, painted in Japan by Ishizaki Yūshi",
      },
    },
    {
      as: "signpost",
      id: "around",
      menu: "Nearby",
      title: "More places to take it easy",
      lead: "A park, a reading room and a gallery are all within a stroll. Each arrow points the true way.",
      stops: [
        ["Nandanvan Childrens play Park", "Nandanvan Park"],
        "Reading Room",
        ["Bengaluru Art Gallery", "Art Gallery"],
        "Shalini Ground",
        ["Jayanagar 4th Block Post Office", "Post Office"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come and do nothing much",
      lead: "On 15th Main Road. Zomato puts it at Shop 4, at 35th A Cross.",
      note: "Open Tuesday to Sunday. Listings differ on the times, so ring first: 63644 61575.",
    },
  ],
  ending: { as: "roof", line: "Rest assured" },
  address: ["15th Main Road, 4th T Block", "Jayanagar, Bengaluru 560041"],
  phone: { label: "63644 61575", href: "tel:+916364461575" },
  sources: [
    { label: "Raha You on Instagram", href: "https://www.instagram.com/rahayou.blr/" },
    {
      label: "Zomato's listing",
      href: "https://www.zomato.com/bangalore/raha-you-jayanagar-bangalore/reviews",
    },
    { label: "Wiktionary on raha", href: "https://en.wiktionary.org/wiki/raha" },
    {
      label: "Wiktionary on rāḥa",
      href: "https://en.wiktionary.org/wiki/%D8%B1%D8%A7%D8%AD%D8%A9",
    },
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13609012402" },
  ],
};

export default story;
