import type { Story } from "@/story/story";

const story: Story = {
  theme: "oxblood",
  photos: "natural",
  opening: "banner",
  name: ["Bikaner Art", "And Textile House"],
  town: "Bikaner",
  title: "Bikaner Art And Textile House, at Choudhary Bhimsen Circle",
  description:
    "A clothes shop at Choudhary Bhimsen Circle, Bikaner, whose name promises art and textile. The city has a story for each.",
  intro: "A clothes shop at Choudhary Bhimsen Circle in Bikaner.",
  action: { label: "Call the shop", href: "tel:+919414474624" },
  places: [
    "Bikaner in the sand",
    "The city around Junagarh Fort",
    "Around Bhimsen Circle",
    "The shop's door",
  ],
  sections: [
    {
      as: "beside",
      id: "art",
      menu: "Art",
      on: "paper",
      title: "Art comes first in the name",
      lead: "Bikaner has been putting gold on things for a long while. Walls got it early.",
      chapters: [
        {
          title: "Gold on the walls",
          text: [
            "Usta artists came to Bikaner under Maharaja Rai Singh to decorate Junagarh Fort. Their work is still there, in the Anup Mahal among other rooms.",
          ],
          picture: {
            name: "anup-mahal",
            alt: "A hall covered in red and gold patterns, with scalloped arches, white columns and a red seat",
            caption: "The Anup Mahal, Junagarh Fort",
          },
        },
        {
          title: "Raised, then gilded",
          text: [
            "The raised patterns start as a paste of powdered pot clay, gum and jaggery, among other things. Gold foil goes on top. The jaggery is not for tasting.",
          ],
          picture: {
            name: "gilded-ceiling",
            alt: "A white surface painted all over with small red flowers and gold outlined diamonds",
            caption: "Ceiling detail in Junagarh Fort",
          },
        },
        {
          title: "Then onto camel hide",
          text: [
            "In British times camel leather became a favourite base for the gold work. Tanners pull the hide over a clay mould, and it takes the shape.",
          ],
          picture: {
            name: "flower-panel",
            alt: "Two painted panels of red and orange flowers, with vases and bowls of fruit on white",
            caption: "A painted wall in Junagarh Fort",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "textile",
      menu: "Textile",
      on: "deep",
      title: "Textile means woven",
      text: "The word comes from the Latin for weave. Around Bikaner the thread can start on four legs: the local Magra sheep is known for a carpet wool with a shine to it.",
      picture: {
        name: "flock",
        alt: "A flock of sheep and goats walking up a narrow road behind a herder",
        caption: "Sheep and goats on a road near Bikaner",
      },
    },
    {
      as: "ledger",
      id: "shop",
      menu: "The shop",
      on: "paper",
      title: "The house in the name",
      lead: "Art, textile and a roof over both.",
      offers: [
        {
          name: "Clothes",
          detail: "It is listed as a clothes shop. The art is welcome to come along.",
        },
        {
          name: "Cards or cash",
          detail: "By its listing, both kinds of card are taken, and notes too.",
        },
        {
          name: "Two telephone numbers",
          detail: "94144 74624 and 80055 16557. Ring before crossing town.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from the counter",
      lead: "Every arrow points the true way from the shop.",
      stops: [
        ["Dr. Karni Singh Stadium", "Karni Singh Stadium"],
        ["Choudhary Bhimsen Circle", "Bhimsen Circle"],
        "Sur Sagar",
        "Goal Park",
        ["Ganga Theater", "Ganga Theatre"],
        "Junagarh Fort",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Art this way, textile too",
      lead: "At Choudhary Bhimsen Circle, Bikaner 334001.",
      note: "Hours aren't listed, so ring first: 94144 74624.",
    },
  ],
  ending: { as: "roof", line: "Both halves under one roof" },
  address: ["Choudhary Bhimsen Circle", "Bikaner, Rajasthan 334001"],
  phone: { label: "94144 74624", href: "tel:+919414474624" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13420371133" },
    { label: "Wikipedia on Usta art", href: "https://en.wikipedia.org/wiki/Usta_art" },
    {
      label: "30 Stades on work on camel hide",
      href: "https://30stades.com/2022/06/17/usta-art-bikaner-unique-painting-on-camel-hide-verge-of-extinction-culture-handmade/",
    },
    { label: "Wikipedia on Magra sheep", href: "https://en.wikipedia.org/wiki/Magra_sheep" },
    { label: "Wiktionary on textile", href: "https://en.wiktionary.org/wiki/textile" },
  ],
};

export default story;
