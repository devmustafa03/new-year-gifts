import type { Story } from "@/story/story";

const story: Story = {
  theme: "walnut",
  photos: "natural",
  opening: "sill",
  name: ["Zubbi", "Arts"],
  town: "Leh, Ladakh",
  title: "Zubbi Arts, clothes near the Main Bazaar in Leh",
  description:
    "A clothes shop near the Main Bazaar in Leh, a street with broad kerbs, designed with horses, donkeys and camels in mind.",
  intro: "A clothes shop by the Main Bazaar in Leh, a short walk from Leh Palace.",
  action: { label: "Find the shop", href: "#visit" },
  places: [
    "Leh and the Indus",
    "The town in its valley",
    "Around the Main Bazaar",
    "The shop's door",
  ],
  sections: [
    {
      as: "beside",
      id: "street",
      menu: "The street",
      on: "paper",
      title: "A street with room for camels",
      lead: "The Main Bazaar, with its broad kerbs, was designed to let horses, donkeys and camels get by.",
      chapters: [
        {
          title: "Mind the traffic",
          text: [
            "From the 1600s until 1949, Leh was the hub of the caravan trade between Punjab and Central Asia. A shopping street had to allow for traffic with four legs.",
          ],
          picture: {
            name: "wide-street",
            alt: "A wide street with a raised kerb, shops, a bare tree and a person walking across",
            caption: "A street in Leh, 2011",
          },
        },
        {
          title: "Nearly a month to Yarkand",
          text: [
            "It generally took that long from Leh, over the Karakoram. Anyone who calls a delivery slow today is invited to walk it.",
          ],
          picture: {
            name: "camels",
            alt: "A line of two-humped camels walking on green ground below steep bare mountains",
            caption: "Two-humped camels in the Nubra Valley, Ladakh",
          },
        },
        {
          title: "Wool on the move",
          text: [
            "Among the loads was pashm, the fine wool known elsewhere as cashmere. The original supplier has horns.",
          ],
          picture: {
            name: "goat-and-kid",
            alt: "A black goat with long horns feeding her pale kid, with a flock grazing behind",
            caption: "A pashmina goat and kid in Ladakh",
          },
        },
      ],
    },
    {
      as: "spread",
      id: "shop",
      menu: "The shop",
      on: "deep",
      title: "Clothes, and arts in the name",
      lead: "The palace has nine storeys and dates from the 1630s. The shop is a newer neighbour.",
      offers: [
        { name: "Clothes", detail: "The trade the shop is mapped under." },
        { name: "Arts", detail: "It is right there in the name, so look twice." },
        { name: "Main Bazaar", detail: "Round the corner. A street designed with loads in mind." },
      ],
      picture: {
        name: "palace",
        alt: "A tall sand-coloured palace with wooden windows on a hillside under a blue sky",
        caption: "Leh Palace",
      },
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "paper",
      title: "Where caravans put their feet up",
      lead: "The Central Asian Museum's garden was once their resting ground. It is a short walk away.",
      stops: [
        "Central Asian Museum",
        "Jama Masjid",
        "Leh Palace",
        "Soma Gompa",
        "Tibetan Refugee Market",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "No camel required",
      lead: "Close to the Main Bazaar, below the palace.",
      note: "The pin is about a minute's walk from the Main Bazaar. Look for the name Zubbi Arts.",
    },
  ],
  ending: { as: "roof", line: "End of the caravan" },
  address: ["Near the Main Bazaar", "Leh, Ladakh 194195"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4431007690" },
    { label: "Mapcarta near Leh Palace", href: "https://mapcarta.com/W167572743" },
    { label: "Incredible India on Leh", href: "https://www.incredibleindia.gov.in/en/ladakh/leh" },
    { label: "Wikipedia on Leh", href: "https://en.wikipedia.org/wiki/Leh" },
    { label: "Central Asian Museum", href: "https://centralasianmuseum.org/about" },
  ],
};

export default story;
