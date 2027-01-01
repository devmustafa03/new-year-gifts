import type { Story } from "@/story/story";

const story: Story = {
  theme: "mustard",
  photos: "natural",
  opening: "window",
  name: ["Wasim", "Stationers"],
  town: "Mandawali, Delhi",
  title: "Wasim Stationers, Gali No. 2, Mandawali, Delhi",
  description:
    "A stationer in Gali No. 2, Mandawali. Wasim means handsome, so here is the good-looking history of a sharp pencil.",
  intro: "A stationery shop at B-249, Gali No. 2, Mandawali, in East Delhi.",
  action: { label: "Call the shop", href: "tel:+917011194607" },
  places: [
    "Delhi and the Yamuna",
    "East of the river",
    "The lanes of Mandawali",
    "The stationer's door",
  ],
  sections: [
    {
      as: "lit",
      id: "name",
      menu: "The name",
      on: "deep",
      title: "Wasim means handsome",
      text: "It comes from Arabic and also means graceful. A stationer can live up to it: very little on a school desk looks better than a freshly sharpened pencil.",
      picture: {
        name: "shaving",
        alt: "A curled pencil shaving with a scalloped edge standing up out of a blue sharpener by a window",
        caption: "Good looks, coming off in one curl",
      },
    },
    {
      as: "sheets",
      id: "pencil",
      menu: "The pencil",
      title: "Born a poplar in Kashmir",
      lead: "Not every pencil, but very likely the one in your hand. Here is its family.",
      chapters: [
        {
          title: "One village does most of it",
          text: [
            "Wakhoo, in Pulwama, makes the thin slats that pencils are built from. A report in 2023 put its share at more than seventy per cent of what India uses.",
          ],
          picture: {
            name: "poplar-plate",
            alt: "Old botanical plate of a black poplar with leaves, catkins, buds and seeds",
            caption: "Black poplar, from a German plant book of 1887",
          },
        },
        {
          title: "A tree that queues up",
          text: [
            "The slats there were once cut from deodar. By the 1990s poplar had taken over. Poplars grow straight and in rows, as if already thinking about pencil boxes.",
          ],
          picture: {
            name: "poplar-field",
            alt: "Rows of slim young poplar trees standing in a field",
            caption: "Poplars planted in Saharanpur, Uttar Pradesh",
          },
        },
        {
          title: "The lead that never was",
          text: [
            "The dark core is graphite. People once took it for a kind of lead, and the name stuck. There was never any lead in it, so chew with a clear conscience, or better, don't.",
          ],
          picture: {
            name: "lead",
            alt: "Very close view of a sharpened pencil tip showing rough wood grain and the dark grey point",
            caption: "A pencil point, very close up",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Bring the list from class",
      lead: "The listing says stationer. For what is on the shelf today, the counter knows best.",
      offers: [
        { name: "Stationery", detail: "The word on the map, and the other half of the name." },
        { name: "School-day rescues", detail: "Ring and ask before the bell, not after it." },
        { name: "70111 94607", detail: "The first number, and the one behind the call button." },
        { name: "99907 75942", detail: "The second, for when the first is busy being popular." },
      ],
    },
    {
      as: "signpost",
      id: "schools",
      title: "Surrounded by homework",
      lead: "The map marks six schools and play schools within 250 metres of the door. Every arrow points the true way.",
      stops: [
        "Pratap Library",
        ["The Neev School", "Neev School"],
        "Mayur Public School",
        ["Wisteria Play Way School", "Wisteria Play Way"],
        ["Government Coeducational Senior Secondary School", "Government senior secondary"],
        ["DDA Park", "DDA Park, after school"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Sharpen up and walk in",
      lead: "B-249, Gali No. 2, Mandawali Fazalpur.",
      note: "No hours are listed, so ring first on 70111 94607 or 99907 75942.",
    },
  ],
  ending: { as: "roof", line: "Looking sharp" },
  address: ["B-249, Gali No. 2, Mandawali Fazalpur", "Delhi 110092"],
  phone: { label: "70111 94607", href: "tel:+917011194607" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12667236780" },
    { label: "The shop's directory card", href: "https://www.dibiz.com/mausinahmad91" },
    { label: "Wikipedia on the name Wasim", href: "https://en.wikipedia.org/wiki/Wasim" },
    {
      label: "Village Square on the pencil village",
      href: "https://villagesquare.in/kashmiri-popular-trees-writes-prosperous-destiny-with-pencils/",
    },
    { label: "Wikipedia on the pencil", href: "https://en.wikipedia.org/wiki/Pencil" },
  ],
};

export default story;
