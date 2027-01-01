import type { Story } from "@/story/story";

const story: Story = {
  theme: "slate",
  photos: "natural",
  opening: "banner",
  name: ["Climb", "Himalaya"],
  town: "Vashisht, Manali",
  title: "Climb Himalaya, climbing and treks from Vashisht, Manali",
  description:
    "A climbing and trekking outfit on Vashisht road near Manali. Himalaya means the home of snow, and this page comes down from it to the village's hot springs.",
  intro: "Climbing and trekking from Vashisht road, in the village above the Beas near Manali.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call about a climb", href: "tel:+919816676923" },
  places: [
    "Manali and the Beas",
    "Vashisht on its hillside",
    "Around Vashisht road",
    "The climbing shop's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "down",
      menu: "The way down",
      title: "Start at the home of snow",
      lead: "Hima is snow and alaya is a home. Here is the house, read from the roof downwards.",
      chapters: [
        {
          title: "The high part",
          text: [
            "Hanuman Tibba, at 5,982 metres, is the highest peak of the Dhauladhar. Looking at it costs nothing.",
          ],
          picture: {
            name: "snow-line",
            alt: "A dark rocky ridge streaked with snow under white clouds and blue sky",
            caption: "Secondary peaks on the south east side of Hanuman Tibba",
          },
        },
        {
          title: "Then the trees",
          text: [
            "Below the snow the forest takes over, and the ground goes back to being a colour.",
          ],
          picture: {
            name: "pines",
            alt: "A steep slope thick with dark conifers below a snow covered summit",
            caption: "Forest below the snow at Manali",
          },
        },
        {
          title: "Then the rock",
          text: [
            "A climbing page from 2014, giving the shop's telephone number, counted sixty or seventy boulder problems near Vashisht's waterfall.",
          ],
          picture: {
            name: "falls",
            alt: "White water running between large mossy boulders",
            caption: "Jogini falls, north of Vashisht",
          },
        },
        {
          title: "Then a hot bath",
          text: [
            "Vashisht has hot sulphur springs, with separate baths for men and women beside the temples. It is the correct end to a climb.",
          ],
          picture: {
            name: "vashisht",
            alt: "A temple of banded stone and wood with a carved doorway and a slate roof",
            caption: "A temple in Vashisht village",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "outings",
      menu: "The outings",
      on: "paper",
      title: "Several ways to go up",
      lead: "As a Facebook page called Climb Himalaya, Manali, lists them. Ask which ones suit the month.",
      offers: [
        { name: "Rock climbing", detail: "For people who like the hill with its sleeves off." },
        { name: "Bouldering", detail: "Short climbs, long arguments about how it should be done." },
        { name: "Treks", detail: "By the day, or staying out for the night." },
        { name: "Canyoning", detail: "Following the water down. It knows the way." },
        { name: "Snowboarding", detail: "The quick way back from the home of snow." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Arrows from Vashisht road",
      lead: "Each one points the true way from the door. The last one is the one your legs will ask for.",
      stops: [
        "Rose Garden Restaurant",
        ["Big tree", "The big tree"],
        ["Vashisht Temple", "Vashisht temple"],
        ["WaterBank", "WaterBank waterfall"],
        ["Selva Waterfall", "Selva waterfall"],
        ["Vashisht Hotspring", "Hot spring"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Base camp, ground floor",
      lead: "Vashisht road, Vashisht, about three kilometres from Manali.",
      note: "Listed as open 10 to 8 daily. Ring 98166 76923 before setting out, above all in winter.",
    },
  ],
  ending: { as: "roof", line: "Home, from the home of snow" },
  address: ["Vashisht road, Vashisht", "Manali, Himachal Pradesh 175131"],
  phone: { label: "98166 76923", href: "tel:+919816676923" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/5687096021" },
    { label: "The Facebook page", href: "https://www.facebook.com/climbhimalaya.in/" },
    {
      label: "A 2014 page on climbing at Vashisht",
      href: "https://climbinginmanali.blogspot.com/2014/08/vashisht.html",
    },
    { label: "Wikipedia on the Himalayas", href: "https://en.wikipedia.org/wiki/Himalayas" },
    { label: "Wikipedia on the Dhauladhar", href: "https://en.wikipedia.org/wiki/Dhauladhar" },
    {
      label: "Wikipedia on Vashisht",
      href: "https://en.wikipedia.org/wiki/Vashisht,_Himachal_Pradesh",
    },
  ],
};

export default story;
