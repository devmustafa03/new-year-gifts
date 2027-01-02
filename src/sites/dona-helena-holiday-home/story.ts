import type { Story } from "@/story/story";

const story: Story = {
  theme: "walnut",
  photos: "natural",
  opening: "panel",
  name: ["Dona Helena", "Holiday Home"],
  town: "Benaulim, Goa",
  title: "Dona Helena Holiday Home on Beach Road, Benaulim",
  description:
    "A guest house on the beach road in Benaulim, the Goan village whose old name points to an arrow.",
  intro: "A guest house on the beach road in Benaulim, South Goa.",
  action: { label: "Call Dona Helena", href: "tel:+917744054111" },
  places: ["The long coast of South Goa", "Benaulim by the sea", "The beach road", "Dona Helena"],
  sections: [
    {
      as: "sheets",
      id: "arrow",
      menu: "The arrow",
      on: "paper",
      title: "An arrow got here first",
      lead: "Benaulim was once Banawali, the village of the arrow. The road to the sea still points the way.",
      chapters: [
        {
          title: "The shot",
          text: [
            "An old telling in the Skanda Purana has Parashurama send an arrow into the sea, and ask the water to draw back to where it fell.",
          ],
          picture: {
            name: "surf-boat",
            alt: "A small boat riding the surf under a cloudy sky",
            caption: "A boat in the surf at Benaulim",
          },
        },
        {
          title: "The landing",
          text: [
            "Where the arrow came down, the story says, is this village. As addresses go, it is hard to argue with.",
          ],
          picture: {
            name: "palms",
            alt: "A row of tall palms against a grey sky, seen across wet sand",
            caption: "Palms along the beach at Benaulim",
          },
        },
        {
          title: "The carpenters",
          text: [
            "Later Benaulim earned another name, Goa's village of carpenters, for its many woodworkers.",
          ],
          picture: {
            name: "boats",
            alt: "Fishing boats drawn up on a sandy beach with palms behind",
            caption: "Boats drawn up at Benaulim",
          },
        },
      ],
    },
    {
      as: "spread",
      id: "rooms",
      menu: "The rooms",
      on: "deep",
      title: "The lady's house",
      lead: "Dona is Portuguese for a lady, and for a woman who owns the place. Helena is Helen, by way of Greek.",
      picture: {
        name: "balcao",
        alt: "A yellow house with a pillared porch, built in seats and a tiled roof",
        caption: "A porch with seats, called a balcão, on Rua de Natal in Panaji",
      },
      offers: [
        { name: "Cooled rooms", detail: "Air conditioning, for the hours when the beach wins." },
        { name: "A bathroom each", detail: "As the booking listings have it." },
        { name: "Wi-Fi", detail: "Free, for sending pictures of the sea to people at work." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "paper",
      title: "More arrows, shorter range",
      lead: "Each one points the true way from Dona Helena. Nobody has to move the sea.",
      stops: [
        "Valonias Wheels",
        "Kastache Cafe",
        "Cinnamon",
        ["Benaulim", "Benaulim village"],
        ["Lifeguard", "Lifeguard post"],
        ["Health and Happyness", "The pharmacy"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Where yours should land",
      lead: "1558/A, Vasvaddo, Benaulim Beach Road.",
      note: "Ring 77440 54111 before you set out, and settle your room and arrival time.",
    },
  ],
  ending: { as: "roof", line: "Right on the mark" },
  address: ["1558/A Benaulim Beach Road", "Vasvaddo, Benaulim, Goa 403716"],
  phone: { label: "77440 54111", href: "tel:+917744054111" },
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/13694675043" },
    { label: "A booking listing", href: "https://hotel262.hotelgoa.net/en/" },
    { label: "Wikipedia on Benaulim", href: "https://en.wikipedia.org/wiki/Benaulim" },
    { label: "Wiktionary on dona", href: "https://en.wiktionary.org/wiki/dona" },
    { label: "Wiktionary on Helena", href: "https://en.wiktionary.org/wiki/Helena" },
  ],
};

export default story;
