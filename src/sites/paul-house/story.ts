import type { Story } from "@/story/story";

const story: Story = {
  theme: "spruce",
  photos: "natural",
  opening: "banner",
  name: ["Paul House"],
  town: "Dharamkot, above McLeod Ganj",
  title: "Paul House, a guest house in Dharamkot above McLeod Ganj",
  description:
    "A guest house in Dharamkot, Himachal Pradesh, where the day can start with breakfast and end up looking at the Dhauladhar from Triund.",
  intro: "A guest house in Dharamkot, the village above McLeod Ganj in Himachal Pradesh.",
  action: { label: "Call Paul House", href: "tel:+919736874840" },
  places: [
    "Kangra and the Dhauladhar",
    "Dharamsala and McLeod Ganj",
    "Dharamkot",
    "Paul House's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "up",
      menu: "The climb",
      on: "ground",
      title: "Breakfast at 2,100, then up",
      lead: "That is the village's height in metres. Dhauladhar means the white range, and it is right there.",
      chapters: [
        {
          title: "First, the temple",
          text: [
            "The path to Triund sets off from Gallu Devi temple, above Dharamkot. From there it goes through oak and rhododendron, and is mostly gentle about it.",
          ],
          picture: {
            name: "gallu-path",
            alt: "A stony track under dark cedar boughs leading to a white temple with hills behind",
            caption: "Gallu Devi temple, on the way to Triund",
          },
        },
        {
          title: "Triund, about 2,850",
          text: [
            "The last stretch is a steep zigzag, saved for when legs are least keen. Then comes a meadow that Gaddi shepherds have long used.",
            "The Kangra valley lies to the south and the white range to the north.",
          ],
          picture: {
            name: "triund",
            alt: "A small stall roofed with blue tarpaulin on a bare meadow under heavy cloud",
            caption: "On Triund",
          },
        },
        {
          title: "And higher still",
          text: [
            "Moon Peak stands at 4,650 metres. Triund is also a stage on the way to Indrahar Pass, at 4,342, which is a longer conversation than one breakfast.",
          ],
          picture: {
            name: "moon-peak",
            alt: "Snow covered peaks above a deep valley, with a small figure standing on a rock",
            caption: "Moon Peak in the Dhauladhar",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "house",
      menu: "The house",
      on: "paper",
      title: "Before the boots go on",
      lead: "What guests have written about on Tripadvisor, and one thing the map adds.",
      offers: [
        {
          name: "A quiet room",
          detail: "A little way off the road, and reviewers call the rooms clean.",
        },
        {
          name: "Breakfast",
          detail: "One guest remembered the hot coffee. Nobody climbs well without it.",
        },
        {
          name: "The view",
          detail: "It gets its own mention in the reviews. It has had practice.",
        },
        {
          name: "Help with a trek",
          detail: "One reviewer says the owner arranged theirs. Ask before lacing up.",
        },
        {
          name: "Wi-Fi",
          detail: "Marked on the map, for sending the mountain to people at desks.",
        },
      ],
      picture: {
        name: "trail-flags",
        alt: "A boulder strewn gully between green trees with a string of small flags across it",
        caption: "Flags over the trail to Triund",
      },
    },
    {
      as: "lit",
      id: "road",
      on: "field",
      title: "The locals use the road too",
      text: "Between McLeod Ganj and Dharamkot the road runs under tall cedars. The monkeys have the right of way, or behave as if they do. Keep the snacks in the bag.",
      picture: {
        name: "road-monkeys",
        alt: "Several monkeys sitting and walking on a narrow road below very tall cedars",
        caption: "The road between McLeod Ganj and Dharamkot",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Down here at village level",
      lead: "Every arrow points the true way from Paul House. Reviewers put Zula Cafe right alongside.",
      on: "ground",
      stops: [
        "Zula Cafe",
        "Dharamkot Taxi Stand",
        ["Govt. Primary School Dharamkot", "Primary School"],
        ["Dhamma Sikhara Vipassana Meditation Centre", "Vipassana Centre"],
        "Backwoods Bakery",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come down to breakfast here",
      lead: "Paul House, Dharamkot, Himachal Pradesh 176219.",
      note: "Listings give different numbers. This page uses the map's, 97368 74840. Ring before you climb up.",
    },
  ],
  ending: {
    as: "picture",
    line: "The white range can wait",
    picture: {
      name: "cloud-slope",
      alt: "Thin white cloud across a deep blue sky above a slope thick with trees",
      caption: "Sky over Dharamkot",
    },
  },
  address: ["Paul House, Dharamkot", "Himachal Pradesh 176219"],
  phone: { label: "97368 74840", href: "tel:+919736874840" },
  sources: [
    {
      label: "The guest house's map listing",
      href: "https://www.openstreetmap.org/node/4215515289",
    },
    {
      label: "Guest reviews on Tripadvisor",
      href: "https://www.tripadvisor.com/Hotel_Review-g4262918-d8522226-Reviews-Paul_House-Dharamkot_Dharamsala_Kangra_District_Himachal_Pradesh.html",
    },
    {
      label: "Wikipedia on Dharamkot",
      href: "https://en.wikipedia.org/wiki/Dharamkot,_Himachal_Pradesh",
    },
    { label: "Wikipedia on Triund", href: "https://en.wikipedia.org/wiki/Triund" },
    { label: "Wikipedia on the Dhauladhar", href: "https://en.wikipedia.org/wiki/Dhauladhar" },
  ],
};

export default story;
