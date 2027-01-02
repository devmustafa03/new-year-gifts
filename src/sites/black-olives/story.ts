import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  photos: "natural",
  opening: "banner",
  name: ["Black", "Olives"],
  town: "Cherpu, Thrissur",
  title: "Black Olives, a clothes shop in Cherpu, Thrissur",
  description:
    "A clothes shop on the Thriprayar to Cherpu road, and how an olive gets dressed in black.",
  intro: "A clothes shop on the Thriprayar to Cherpu road, in Cherpu, Thrissur.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919188844999" },
  places: [
    "Cherpu and the fields around it",
    "The neighbourhood",
    "The Thriprayar road",
    "The shop's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "olives",
      menu: "The name",
      title: "No olive is born in black",
      lead: "It is the same fruit all along. It just changes, and takes its time about it.",
      chapters: [
        {
          title: "First, green",
          text: [
            "A green olive is a full-sized one picked before it is ripe. Bitter, and sure of itself.",
          ],
          picture: {
            name: "green",
            alt: "Green olives among narrow leaves on the tree",
            caption: "Olives on the tree",
          },
        },
        {
          title: "Then it can't decide",
          text: [
            "Green goes to red and red goes to brown, and only the skin has changed so far. Everyone who has stood in front of a mirror with two shirts knows this stage.",
          ],
          picture: {
            name: "turning",
            alt: "A glass jar full of olives, most of them green and a few turning brown",
            caption: "Olives in a jar at a fair in Madrid, 2018",
          },
        },
        {
          title: "Then, black",
          text: [
            "Left until it is fully ripe, an olive comes out purple, brown or black. That is the one this shop is named for.",
          ],
          picture: {
            name: "black",
            alt: "A heap of shiny, wrinkled black olives on a white ground",
            caption: "Black olives of the Empeltre kind, from Teruel in Spain",
          },
        },
      ],
    },
    {
      as: "years",
      id: "colour",
      on: "paper",
      title: "An olive you can wear",
      lead: "The fruit went into cooking. Its colour went into clothes.",
      chapters: [
        {
          year: "1500s",
          title: "Drab, and proud of it",
          text: [
            "Drab was the light brown of cloth woven from undyed wool. The word comes from drap, old French for cloth. It was a clothes word before it was an insult.",
          ],
        },
        {
          year: "1892",
          title: "Olive joins in",
          text: [
            "Olive drab is first written down as the name of a colour. Armies took to it, and India's is among those that have worn it plain.",
          ],
        },
      ],
    },
    {
      as: "ledger",
      id: "shop",
      menu: "The shop",
      on: "field",
      title: "Now, something for you",
      lead: "Come in green, undecided or fully ripe.",
      offers: [
        { name: "Clothes", detail: "The shop's trade, by every listing it has." },
        {
          name: "Something in black",
          detail: "With this name over the door, it is only fair to ask.",
        },
        {
          name: "Something in olive",
          detail: "The same goes for this one. Ring first if your heart is set on it.",
        },
        {
          name: "Monday to Saturday",
          detail: "9 in the morning to 8 at night, by its map listing.",
        },
      ],
    },
    {
      as: "beside",
      id: "cherpu",
      menu: "Cherpu",
      on: "paper",
      title: "Kerala has an olive too",
      lead: "Well, nearly. The Ceylon olive is no relation, but it grows here and the real one mostly does not.",
      chapters: [
        {
          title: "Kaarakka",
          text: [
            "That is its name in Malayalam. The tree has white flowers with fringed edges, as if somebody had been at them with scissors, and the fruit is often eaten.",
          ],
          picture: {
            name: "ceylon",
            alt: "Small white flowers with fringed petals hanging from a twig",
            caption: "Flowers of the Ceylon olive",
          },
        },
        {
          title: "And this is Cherpu",
          text: [
            "The name is traced to a word for a joining place, where rocky ground met watery ground. The Shiva temple at Peruvanam stands on seven walled acres, and its pooram brings out seven elephants.",
          ],
          picture: {
            name: "temple",
            alt: "A temple with a tiered tiled roof behind a long wall, across a wide bare ground",
            caption: "Peruvanam temple, Cherpu",
          },
        },
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come and get dressed",
      lead: "39/ABC Thriprayar-Cherpu Road, Cherpu, PIN 680561.",
      note: "Hours are from the shop's map listing. Ring 91888 44999 before a long trip.",
    },
  ],
  ending: { as: "roof", line: "Ripe when you are" },
  address: ["39/ABC Thriprayar to Cherpu Road", "Cherpu, Kerala 680561"],
  phone: { label: "91888 44999", href: "tel:+919188844999" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/5827301892" },
    { label: "LocalsIndia's list of shops", href: "https://www.localsindia.com/thrissur/fashion" },
    { label: "Wikipedia on the olive", href: "https://en.wikipedia.org/wiki/Olive" },
    {
      label: "Wikipedia on the colour olive",
      href: "https://en.wikipedia.org/wiki/Olive_(color)",
    },
    {
      label: "Wikipedia on the Ceylon olive",
      href: "https://en.wikipedia.org/wiki/Elaeocarpus_serratus",
    },
    { label: "Wikipedia on Cherpu", href: "https://en.wikipedia.org/wiki/Cherpu" },
    {
      label: "Wikipedia on Peruvanam temple",
      href: "https://en.wikipedia.org/wiki/Peruvanam_Mahadeva_Temple",
    },
  ],
};

export default story;
