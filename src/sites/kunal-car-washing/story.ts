import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "panel",
  name: ["Kunal", "Car Washing"],
  town: "Dungarpur",
  title: "Kunal Car Washing in Dungarpur",
  description:
    "A car wash by the government school in Dungarpur, in a district that won a national award for looking after its water.",
  intro: "A car wash near the government school in Dungarpur.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Find the wash", href: "#visit" },
  places: [
    "The hills around Dungarpur",
    "The town and its lake",
    "Along the highway",
    "Near the government school",
  ],
  sections: [
    {
      as: "sheets",
      id: "water",
      menu: "The water",
      on: "paper",
      title: "This town keeps an eye on water",
      lead: "Dungarpur is dry country. A car wash here works among people who know what a bucket is worth.",
      chapters: [
        {
          title: "A lake made on purpose",
          text: [
            "Gaib Sagar was built in 1428 by Maharawal Gopinath, who also put a palace on it. The town has had it in view ever since.",
          ],
          picture: {
            name: "lake-hill",
            alt: "A wide lake under a grey sky, with white spires and buildings below a wooded hill on the far bank",
            caption: "Gaib Sagar, Dungarpur",
          },
        },
        {
          title: "Washing water, washed",
          text: [
            "A plant built with the municipal council cleans more than 60,000 litres of used household water a day before it goes into the lake. Even the water gets a wash.",
          ],
          picture: {
            name: "lake-boat",
            alt: "Stone steps, white spires and their reflections across the water, seen from under the red roof of a boat",
            caption: "Gaib Sagar from a boat",
          },
        },
        {
          title: "9,712 places to put rain",
          text: [
            "The district reported that many works to store water or send it back into the ground, and received a National Water Award in November 2025.",
          ],
          picture: {
            name: "lake-shore",
            alt: "A bare sandy shore curving into a still lake, with low green hills behind",
            caption: "The shore of Gaib Sagar",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "wash",
      menu: "The wash",
      on: "ground",
      title: "The part where water is spent",
      lead: "And spent on a good cause: a car that looks like its own colour again.",
      offers: [
        {
          name: "Car washing",
          detail: "It is in the name, right after Kunal.",
        },
        {
          name: "Nine to nine",
          detail: "Every day of the week, by the map listing.",
        },
        {
          name: "Near the government school",
          detail: "The school does the lessons. This side does the rinsing.",
        },
        {
          name: "On the highway",
          detail: "NH927A runs past, bringing dust from both directions.",
        },
      ],
    },
    {
      as: "lit",
      id: "museum",
      on: "deep",
      title: "Old wheels, well kept",
      text: "Under two kilometres from the wash, Dungarpur has a museum of vintage cars. They are a fair standard to aim for, though nobody expects that from a hatchback after the rains.",
      picture: {
        name: "museum",
        alt: "An old black motorcycle on a ledge beside a metal chest, under a Benz sign and a photograph of an open car",
        caption: "Inside the Dungarpur Mews Vintage Car Museum",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Where to drive it, once clean",
      lead: "Each arrow points the true way from the wash.",
      stops: [
        ["Gaib Sagar LAke", "Gaib Sagar"],
        ["Dungarpur Mews Vintage Car Museum", "Vintage Car Museum"],
        ["Udai Bilas Palace", "Udai Bilas Palace"],
        "Badal Palace",
        "Juna Mahal",
        ["Dungarpur (station)", "Dungarpur station"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Bring the dust with you",
      lead: "Near the government school, Dungarpur. The hours are from the map listing.",
    },
  ],
  ending: {
    as: "picture",
    line: "Every drop counted",
    picture: {
      name: "town",
      alt: "A dense town of white and blue houses seen from a height, with a lake and hills beyond",
      caption: "Dungarpur from above",
    },
  },
  address: ["Near the government school", "NH927A, Dungarpur 314001"],
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/9376906558" },
    { label: "Wikipedia on Gaib Sagar", href: "https://en.wikipedia.org/wiki/Gaib_Sagar_Lake" },
    {
      label: "FINISH Society on the lake",
      href: "https://www.finishsociety.org/finish-society-gives-a-new-lease-of-life-to-dungarpur-lake/",
    },
    {
      label: "Indian Masterminds on the water award",
      href: "https://indianmasterminds.com/feature-stories-on-bureaucrats-changemakers/dungarpur-community-led-water-conservation-model-166145/",
    },
  ],
};

export default story;
