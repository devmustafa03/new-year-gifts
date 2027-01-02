import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "window",
  name: ["Raniya", "Traders"],
  town: "Kuttichira, Kollam",
  title: "Raniya Traders, hardware and paint at Kuttichira, Kollam",
  description:
    "A hardware shop on the Karikode-Kuttichira Road in Kollam, shown with the town's own paint chart: brick red, lighthouse stripes and green.",
  intro: "A hardware shop on the Karikode-Kuttichira Road in Kollam.",
  action: { label: "Find the shop", href: "#visit" },
  places: [
    "Kollam, between lake and sea",
    "East of the town",
    "Around Kuttichira",
    "The shop on the road",
  ],
  sections: [
    {
      as: "sheets",
      id: "chart",
      menu: "The colours",
      on: "paper",
      title: "Kollam mixed these first",
      lead: "A paint chart needs names. The town and the country around it can lend a few.",
      chapters: [
        {
          title: "Brick red",
          text: [
            "Laterite cuts into blocks while moist and hardens in the air. Its name comes from the Latin for brick. It was first described and named in southern India, in 1807.",
          ],
          picture: {
            name: "laterite",
            alt: "A dirt path between two tall cut walls of dark red stone, with green plants along their feet",
            caption: "A laterite quarry at Malappuram, Kerala",
          },
        },
        {
          title: "Lighthouse stripe",
          text: [
            "The Tangasseri lighthouse, finished in 1902, wears red and white bands on the slant. It stands 41 metres tall, so that is a lot of careful edges.",
          ],
          picture: {
            name: "lighthouse",
            alt: "A tall lighthouse painted in slanting red and white stripes against a blue sky, with palms below",
            caption: "Tangasseri lighthouse, Kollam",
          },
        },
        {
          title: "Cashew red",
          text: [
            "Kollam is known for cashew and has more than 600 units that process it. The nut hangs outside its fruit, as if it had been fitted last.",
          ],
          picture: {
            name: "cashew",
            alt: "Red and green cashew apples hanging in a bunch, each with its grey or green nut below",
            caption: "Cashews on the tree, photographed at Kannur",
          },
        },
        {
          title: "Pond green",
          text: [
            "At Punthalathazham there is a temple pond called Pachakulam, which means green pond. The name got to the colour first.",
          ],
          picture: {
            name: "pond",
            alt: "A still pond with stone edges, a bright green field behind it and a line of coconut palms",
            caption: "Pachakulam, the pond of Mangalathu temple, Punthalathazham",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "For people who still keep a house",
      lead: "A saying goes that whoever has seen Kollam needs no home. Everyone else may need paint.",
      offers: [{ name: "Hardware" }, { name: "Paint" }],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Which way from the paint",
      lead: "Every arrow points the true way from the door. The junction is a few steps off.",
      stops: [
        "Kuttichira Junction",
        ["auto taxi stand", "Auto stand"],
        ["Keralodayam Public Library", "Public Library"],
        ["Kuttichira Fish and Vegetables Market", "Fish market"],
        "Pournamy Auditorium",
        ["TKM College of Engineering", "TKM College"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "The lit roof is the one",
      lead: "On the Karikode-Kuttichira Road, by Kuttichira Junction.",
      note: "No opening hours are printed here, as none could be checked. A paint dealers' directory lists the shop under Asian Paints.",
    },
  ],
  ending: { as: "roof", line: "Seen Kollam. Now paint it." },
  address: ["Karikode-Kuttichira Road", "Kuttichira, Kollam, Kerala"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4440630690" },
    {
      label: "Asian Paints dealers in Kollam, a directory",
      href: "https://www.dealerservicecenter.in/list/paint/asian-paints/kerala/kollam",
    },
    { label: "Wikipedia on laterite", href: "https://en.wikipedia.org/wiki/Laterite" },
    {
      label: "Wikipedia on Tangasseri lighthouse",
      href: "https://en.wikipedia.org/wiki/Tangasseri_Lighthouse",
    },
    { label: "Wikipedia on Kollam", href: "https://en.wikipedia.org/wiki/Kollam" },
    {
      label: "Warrier's Collage on the Kollam saying",
      href: "https://www.warriersblog.com/2022/04/warriers-collage-april-11-2022.html",
    },
    {
      label: "The green pond, on Wikimedia Commons",
      href: "https://commons.wikimedia.org/wiki/File:Punthalathazham_mangalathu_pond.JPG",
    },
  ],
};

export default story;
