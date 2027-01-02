import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "window",
  name: ["P & B's", "Bargain Bin"],
  town: "Morehead, Kentucky",
  title: "P & B's Bargain Bin on US 60 West, Morehead, Kentucky",
  description:
    "Gifts, custom apparel, pallet items and store returns on US 60 West in Morehead, a road whose number Kentucky argued for and got.",
  intro: "Custom gifts, store returns and pallet goods on US 60 West in Morehead.",
  action: { label: "Call the shop", href: "tel:+16063679221" },
  places: ["Morehead and Cave Run Lake", "West of Morehead", "Along US 60 West", "4437 US 60 West"],
  sections: [
    {
      as: "years",
      id: "sixty",
      menu: "Sixty",
      on: "deep",
      title: "A hard bargain",
      lead: "The road at the door is US 60. It nearly got a different number, and the state would not have it.",
      chapters: [
        {
          year: "1925",
          title: "A poor first offer",
          text: [
            "Planners in Washington drew the road through Kentucky as number 62. Number 60 went to a road from Chicago to Los Angeles.",
            "Governor William J. Fields objected. The plan, he said, obliterated “my idol, my dream,” the Midland Trail.",
          ],
          picture: {
            name: "fields",
            alt: "Black and white profile portrait of a man in round glasses, a suit and a tie",
            caption: "William J. Fields, pictured as a congressman",
          },
        },
        {
          year: "Jan.",
          title: "He shows them the map",
          text: [
            "In January 1926 Fields went to Washington and pointed out that Kentucky alone in the Mississippi Valley had no road number ending in zero. It worked.",
          ],
        },
        {
          year: "April",
          title: "The other side shops around",
          text: [
            "The backers of the Chicago road did not care for 62. Then 66 turned out to be unused, and they wired: “We prefer sixty six to sixty two.”",
          ],
          picture: {
            name: "route-66",
            alt: "A straight desert road with a large Route 66 shield painted on the asphalt",
            caption: "What went west instead: Route 66 at Amboy, California",
          },
        },
        {
          year: "Nov.",
          title: "Signed and sealed",
          text: [
            "Kentucky had agreed in July, and on November 11, 1926, the national system was approved. Sixty stayed.",
          ],
          picture: {
            name: "highway-map",
            alt: "An old map of the United States covered in a web of numbered highways",
            caption: "The highway system as approved on November 11, 1926",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "bin",
      menu: "The bin",
      on: "field",
      title: "Made to order, or not",
      lead: "Half of it can have your name put on it. The other half arrives by the pallet.",
      offers: [
        { name: "Laser engraved gifts", detail: "For things that should stay said." },
        { name: "Sublimation items", detail: "The picture goes into the surface." },
        { name: "Custom apparel", detail: "Wear your own idea." },
        { name: "Pallet items and store returns", detail: "Somebody else's second thoughts." },
        { name: "Case packs and wholesale", detail: "For when one is not enough." },
      ],
    },
    {
      as: "beside",
      id: "road",
      menu: "The road",
      on: "paper",
      title: "Up and down Sixty",
      lead: "US 60 is the longest road in Kentucky, 22 counties from end to end.",
      chapters: [
        {
          title: "An old inn",
          text: ["Built in 1816, and photographed beside US 60 near Simpsonville in 1940."],
          picture: {
            name: "stone-inn",
            alt: "Black and white photograph of a stone house with three dormer windows beside a road",
            caption: "The Old Stone Inn, Shelby County, 1940",
          },
        },
        {
          title: "East to Olive Hill",
          text: [
            "Eighteen miles up the road is Olive Hill, where Governor Fields had his real estate business. The trains have gone. The depot stayed.",
          ],
          picture: {
            name: "olive-hill-depot",
            alt: "A long brick station building with white doors, shrubs and a brick walk",
            caption: "The passenger depot in Olive Hill",
          },
        },
        {
          title: "Into Morehead",
          text: ["The old passenger depot on First Street now welcomes visitors."],
          picture: {
            name: "morehead-depot",
            alt: "A small brick depot with a wide roof and a Morehead visitor center sign",
            caption: "Morehead's passenger depot, now the visitor center",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Off the highway",
      lead: "Each arrow points the true way from the shop.",
      stops: [
        "Lakeview Heights",
        "Rowan County Courthouse",
        "Kentucky Folk Art Center",
        "Morehead State University",
        "Cave Run Lake",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Pull over on Sixty",
      lead: "4437 US 60 West. Saturdays, 11 to 6, by the shop's map listing.",
      note: "Weekdays are by appointment. Ring 606-367-9221 before setting out.",
    },
  ],
  ending: { as: "roof", line: "Worth the haggle" },
  address: ["4437 US 60 West", "Morehead, KY 40351"],
  phone: { label: "(606) 367-9221", href: "tel:+16063679221" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13167807474" },
    {
      label: "Federal Highway Administration on road numbers",
      href: "https://www.fhwa.dot.gov/infrastructure/numbers.cfm",
    },
    {
      label: "Wikipedia on US 60 in Kentucky",
      href: "https://en.wikipedia.org/wiki/U.S._Route_60_in_Kentucky",
    },
    {
      label: "Wikipedia on William J. Fields",
      href: "https://en.wikipedia.org/wiki/William_J._Fields",
    },
    {
      label: "Wikipedia on Olive Hill",
      href: "https://en.wikipedia.org/wiki/Olive_Hill,_Kentucky",
    },
  ],
};

export default story;
