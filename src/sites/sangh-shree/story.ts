import type { Story } from "@/story/story";

const story: Story = {
  theme: "sky",
  photos: "natural",
  opening: "window",
  name: ["Sangh", "Shree"],
  town: "Bodh Gaya",
  title: "Sangh Shree, a guest house in Bodh Gaya",
  description:
    "A guest house in Bodh Gaya. Sangh means a community, and this is a town where one gathers under the Bodhi tree.",
  intro: "A guest house in Siddharth Nagar, Bodh Gaya.",
  action: { label: "Call the guest house", href: "tel:+918084444056" },
  places: [
    "Bodh Gaya and its river",
    "The town",
    "The streets around Siddharth Nagar",
    "The guest house's roof",
  ],
  sections: [
    {
      as: "sheets",
      id: "name",
      menu: "The name",
      title: "Company, by name",
      lead: "Sangh is a Hindi word for a league or an association. In Buddhism it is the sangha.",
      chapters: [
        {
          title: "The third of three",
          text: [
            "Buddhists take refuge in the Buddha, the teaching and the sangha, in that order. The third one is people, which is where a guest house comes in.",
          ],
          picture: {
            name: "assembly",
            alt: "Hundreds of monks in red robes seated outdoors below a tall stone temple tower",
            caption: "Mahabodhi Temple during the Kagyu Monlam, 2009",
          },
        },
        {
          title: "Lamps by the hundred",
          text: [
            "Nobody here seems to light just one. Bodh Gaya is a town that does things in good company.",
          ],
          picture: {
            name: "butter-lamps",
            alt: "Rows and rows of small lit lamps glowing in the dark",
            caption: "A butter lamp house in Bodh Gaya",
          },
        },
        {
          title: "January fills up",
          text: [
            "The Nyingma Monlam, a prayer gathering, was first held here in 1989. The 38th was set for ten days in January 2027. Since 2009 more than ten thousand have taken part.",
          ],
          picture: {
            name: "lake-flags",
            alt: "Strings of coloured prayer flags across a pond with a seated statue in the middle",
            caption: "Prayer flags on Mucalinda Lake, 2015",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "stay",
      menu: "The stay",
      on: "paper",
      title: "Room for one more",
      lead: "A guest house is a small sangha of its own: strangers, one roof, and somebody who has the keys.",
      offers: [
        { name: "A bed", detail: "A guest house in Bodh Gaya, by its map listing." },
        {
          name: "Breakfast",
          detail: "Ask when you ring whether it comes with the room.",
        },
        {
          name: "Siddharth Nagar",
          detail: "The quarter shares the name the Buddha was born with.",
        },
        { name: "A telephone", detail: "80844 44056. Useful in a crowded January." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      title: "Which way to the gathering",
      lead: "Each arrow points the true way from the door.",
      stops: [
        ["Vien-Giak Vietnamese Temple", "Vietnamese Temple"],
        ["Shechen Tibetan Temple", "Shechen Temple"],
        "Bodhgaya Bus Stand",
        "Kalachakra Ground",
        "Namgyal Monastery",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Find your people",
      lead: "Siddharth Nagar, Miya Bigha, Bodh Gaya.",
      note: "Coming in January? Ring first. A lot of other people have had the same idea.",
    },
  ],
  ending: { as: "roof", line: "In good company" },
  address: ["Siddharth Nagar, Miya Bigha", "Bodh Gaya, Bihar 824231"],
  phone: { label: "80844 44056", href: "tel:+918084444056" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/3999496857" },
    {
      label: "Kagyu Monlam travel page",
      href: "https://kagyumonlam.org/index.php?Itemid=119&id=137&lang=en&option=com_content&view=article",
    },
    { label: "Wikipedia on the Buddha", href: "https://en.wikipedia.org/wiki/The_Buddha" },
    {
      label: "Wiktionary on sangh",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B8%E0%A4%82%E0%A4%98",
    },
    { label: "Wikipedia on the sangha", href: "https://en.wikipedia.org/wiki/Sangha" },
    {
      label: "Nyingma Foundation on the Monlam",
      href: "https://www.nyingmafoundation.org/nyingma-monlam-chenmo",
    },
    {
      label: "Punpun Trails on 2027",
      href: "https://www.punpuntrails.com/event/bodh-gaya/nyingma-monlam-chenmo-international/",
    },
  ],
};

export default story;
