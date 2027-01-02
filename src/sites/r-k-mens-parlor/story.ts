import type { Story } from "@/story/story";

const story: Story = {
  theme: "quarry",
  photos: "natural",
  opening: "banner",
  name: ["R K", "Men's Parlor"],
  town: "Ratangarh, Churu",
  title: "R K Men's Parlor in Ratangarh",
  description:
    "A men's parlor in Ratangarh, a town that was drawn on a plan before anyone built it. Neat lines are a local habit.",
  intro: "A men's parlor in Ratangarh, in Churu district, Rajasthan.",
  action: { label: "Call the parlor", href: "tel:+919571021495" },
  places: [
    "Ratangarh and the sand",
    "The town of Ratangarh",
    "Around the parlor",
    "The parlor's door",
  ],
  sections: [
    {
      as: "years",
      id: "plan",
      menu: "The plan",
      on: "paper",
      title: "Drawn before it was built",
      lead: "Ratangarh had its lines laid out first and its walls put up after. A good haircut agrees.",
      chapters: [
        {
          year: "1798",
          title: "A town on a plan",
          text: [
            "Maharaja Surat Singh of Bikaner founded it and named it for his son, Ratan Singh. The market was laid out as a cross, inside a wall with four gates.",
            "A clock tower now stands where the main roads of the market meet. Nobody there can claim to have lost track of time.",
          ],
          picture: {
            name: "haveli",
            alt: "Painted walls, shuttered windows and carved brackets around the corner of an old mansion",
            caption: "A painted haveli in Churu, the district town",
          },
        },
        {
          year: "1910",
          title: "The railway arrives",
          text: [
            "Ratangarh got its station, and with it a fine reason to look presentable on a platform.",
          ],
        },
        {
          year: "1930",
          title: "Then the current",
          text: [
            "Electricity reached the town. Scissors, to their credit, had never waited for it.",
          ],
        },
      ],
    },
    {
      as: "spread",
      id: "chair",
      menu: "The chair",
      on: "deep",
      title: "Plans for the top floor",
      lead: "A town can be drawn in advance. So can a hairline.",
      offers: [
        { name: "For men", detail: "It says so in the name." },
        { name: "Bring a plan", detail: "Say where the lines should go. The town had one." },
        {
          name: "Or bring none",
          detail: "Sit down and discuss it. Cities have been planned on less.",
        },
        { name: "Ring first", detail: "95710 21495. No hours are listed, so ask." },
      ],
      picture: {
        name: "razor",
        alt: "An open straight razor with a black handle lying across a brown leather strop",
        caption: "A straight razor on its strop",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Every road from the chair",
      lead: "Each arrow points the true way from the door.",
      stops: [
        ["Marwari Sahayak Samiti Hospital", "Marwari Hospital"],
        ["Ratangarh", "Town centre"],
        ["Govt. Hospital, Ratangarh", "Government Hospital"],
        "Ratangarh Junction",
        ["Rajaldesar (town)", "Rajaldesar"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Where the chair is",
      lead: "Number 1, Ratangarh 331022. The map has the spot.",
      note: "No opening hours are listed. Ring 95710 21495 before you set out.",
    },
  ],
  ending: {
    as: "picture",
    line: "Leave looking planned",
    picture: {
      name: "sunset",
      alt: "The sun setting behind trees and rooftops, with one bird in the sky",
      caption: "Sunset over Churu",
    },
  },
  address: ["1, Ratangarh", "Churu district, Rajasthan 331022"],
  phone: { label: "95710 21495", href: "tel:+919571021495" },
  sources: [
    { label: "The parlor's map listing", href: "https://www.openstreetmap.org/node/4430741589" },
    { label: "Wikipedia on Ratangarh", href: "https://en.wikipedia.org/wiki/Ratangarh,_Churu" },
  ],
};

export default story;
