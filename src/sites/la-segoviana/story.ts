import type { Story } from "@/story/story";

const story: Story = {
  theme: "spruce",
  photos: "natural",
  opening: "window",
  name: ["La", "Segoviana"],
  town: "Beaver Dam, Wisconsin",
  title: "La Segoviana, Nicaraguan grocery in Beaver Dam",
  description:
    "A Nicaraguan grocery on Frances Lane in Beaver Dam, Wisconsin, with Nicaraguan bread, jocotes when they come in, and Amish eggs.",
  intro: "A grocery of Nicaraguan food on Frances Lane, on the north side of Beaver Dam.",
  light: {
    open: "The shop is open until {until}, {left} from now.",
    closed: "The shop is closed. It opens {when} at {opens}.",
  },
  action: { label: "Plan a visit", href: "#visit" },
  places: ["Around Beaver Dam", "The north side of town", "The highway crossing", "Frances Lane"],
  sections: [
    {
      as: "sheets",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "Segovia, more than once",
      lead: "La segoviana is Spanish for a woman from Segovia. Which Segovia is a fair question.",
      chapters: [
        {
          title: "First, a city in Spain",
          text: [
            "In 1543 a settlement in northern Nicaragua was named to flatter a governor who came from Segovia, in Spain. The name stayed.",
          ],
          picture: {
            name: "ocotal-street",
            alt: "Evening sun on the arched front of an old building on a quiet street in Ocotal",
            caption: "A street in Ocotal, capital of Nueva Segovia",
          },
        },
        {
          title: "Then, a whole north",
          text: [
            "Today Las Segovias means five departments in the north of Nicaragua. The highest point in the country, Mogotón, stands up there, on the border with Honduras.",
          ],
          picture: {
            name: "mogoton",
            alt: "Green forested mountains and valleys under cloud, with a fallen trunk in front",
            caption: "Looking toward Jalapa from the climb up Mogotón",
          },
        },
        {
          title: "Then, Wisconsin",
          text: [
            "Beaver Dam took its name from an old dam in a stream, built by the obvious party. It now also has a Segoviana.",
          ],
          picture: {
            name: "downtown",
            alt: "Brick storefronts along a wide downtown street in Beaver Dam under a blue sky",
            caption: "Downtown Beaver Dam, looking east",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "shop",
      menu: "The shop",
      on: "field",
      title: "Jocotes meet Amish eggs",
      lead: "From the shop's own posts, and from the co-op that brings the eggs.",
      picture: {
        name: "jocote-plate",
        alt: "Old botanical print of a branch with round red fruit and small leaves",
        caption: "The jocote, in an old French book on the plants of the Antilles",
      },
      offers: [
        {
          name: "Jocotes",
          detail:
            "A small tart fruit. The name comes from a Nahuatl word for tart fruit. Fair notice.",
        },
        { name: "Green mamones", detail: "Ask whether they are in. Fruit keeps its own calendar." },
        { name: "Nicaraguan bread", detail: "Homesickness usually starts with bread." },
        { name: "Fresh vegetables", detail: "For the part of the meal that isn't bread." },
        { name: "Amish eggs", detail: "From Wisconsin farms where the hens live out on pasture." },
      ],
    },
    {
      as: "then",
      id: "then",
      title: "1955, mostly elbow room",
      lead: "The surveyors found a few farmhouses and a road heading north.",
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      title: "Nine to nine",
      lead: "Every day of the week, by the shop's listing. Supper can be a late decision.",
      note: "Coming for one particular fruit? Call first and ask if it has arrived.",
    },
  ],
  ending: {
    as: "picture",
    line: "Segovia, by way of Frances Lane",
    picture: {
      name: "lake-sunset",
      alt: "The sun setting over a frozen lake under a violet sky",
    },
  },
  address: ["106 Frances Lane, Suite H", "Beaver Dam, WI 53916"],
  phone: { label: "(920) 342-0160", href: "tel:+19203420160" },
  sources: [
    {
      label: "La Segoviana on Facebook",
      href: "https://www.facebook.com/p/La-segoviana-61569305857557/",
    },
    {
      label: "TikTok",
      href: "https://www.tiktok.com/discover/tiendas-nicarag%C3%BCenses-en-madison-wisconsin",
    },
    { label: "Kingston Co-op", href: "https://www.kingstoncoop.org/eggs" },
    { label: "Wikipedia on the jocote", href: "https://en.wikipedia.org/wiki/Spondias_purpurea" },
    { label: "Wikipedia on Las Segovias", href: "https://es.wikipedia.org/wiki/Las_Segovias" },
    {
      label: "Wikipedia on Beaver Dam",
      href: "https://en.wikipedia.org/wiki/Beaver_Dam,_Wisconsin",
    },
  ],
};

export default story;
