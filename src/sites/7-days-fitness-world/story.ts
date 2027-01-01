import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "panel",
  name: ["7 days", "Fitness World"],
  town: "Malerkotla",
  title: "7 days Fitness World, a gym on Thandi Sadak in Malerkotla",
  description:
    "A unisex gym on Thandi Sadak, Malerkotla, open all seven days. Each of those days has a light in the sky to its name.",
  intro: "A gym for men and women on Thandi Sadak in Malerkotla, open all week.",
  action: { label: "Call the gym", href: "tel:+918358800007" },
  places: ["Malerkotla and its fields", "The town", "Around Thandi Sadak", "The gym's roof"],
  sections: [
    {
      as: "strip",
      id: "week",
      menu: "The week",
      on: "ground",
      title: "Seven days, seven worlds",
      lead: "The week is named after the Sun, the Moon and five planets. This gym has room for all of them.",
      chapters: [
        {
          title: "Aitvar, the Sun",
          text: ["Sunday belongs to the Sun. It gets up early and shows off all day."],
          picture: {
            name: "sun",
            alt: "The Sun as a glowing orange ball with loops of gas at its edge",
            caption: "The Sun in ultraviolet, from NASA's Solar Dynamics Observatory",
          },
        },
        {
          title: "Somvar, the Moon",
          text: ["Monday is the Moon's. Even the Moon has to start its week somewhere."],
          picture: {
            name: "moon",
            alt: "The full Moon against a black sky",
            caption: "The full Moon, photographed from Madison, Alabama",
          },
        },
        {
          title: "Mangalvar, Mars",
          text: [
            "Mangal is also the name for Mars, the red one. A fair day to go red in the face.",
          ],
          picture: {
            name: "mars",
            alt: "The planet Mars with a long canyon across its middle",
            caption: "Mars, pieced together from Viking orbiter pictures",
          },
        },
        {
          title: "Budhvar, Mercury",
          text: [
            "Budh is Mercury, the quickest planet round the Sun. It does not rest between sets.",
          ],
          picture: {
            name: "mercury",
            alt: "The grey cratered planet Mercury",
            caption: "Mercury, from NASA's MESSENGER spacecraft",
          },
        },
        {
          title: "Virvar, Jupiter",
          text: ["Thursday goes to Jupiter, the heaviest planet of the lot. It skips nothing."],
          picture: {
            name: "jupiter",
            alt: "The banded planet Jupiter with its red spot",
            caption: "Jupiter, from the Hubble Space Telescope",
          },
        },
        {
          title: "Shukkarvar, Venus",
          text: ["Friday is for Venus, wrapped in cloud and the hottest planet there is."],
          picture: {
            name: "venus",
            alt: "The pale cloud covered planet Venus",
            caption: "Venus, from NASA's Mariner 10",
          },
        },
        {
          title: "Shanivar, Saturn",
          text: ["Saturday is Saturn's. It has rings. The gym has its own heavy round things."],
          picture: {
            name: "saturn",
            alt: "The planet Saturn with its wide flat rings",
            caption: "Saturn, from NASA's Cassini spacecraft",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "inside",
      menu: "The gym",
      on: "paper",
      title: "The eighth body is yours",
      lead: "Thandi Sadak means cool road. Nobody promised you would stay that way.",
      offers: [
        {
          name: "Men and women",
          detail: "A unisex gym, says its own page.",
        },
        {
          name: "Women only, 10 to 3",
          detail:
            "From 10 in the morning to 3 in the afternoon the floor is theirs, by the gym's own page.",
        },
        {
          name: "Zumba and aerobics",
          detail: "In the women's hours, with a certified woman trainer, as the gym tells it.",
        },
        {
          name: "Early and late",
          detail: "5:30 in the morning to 9:30 at night, by its Justdial listing.",
        },
        {
          name: "No day off",
          detail: "Seven days a week. The name rather gave it away.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the gym",
      lead: "Each one points the true way from the door. The distances make a decent warm up.",
      stops: [
        "Gurwinder Hospital",
        "Al-Falah Public school",
        "Civil Hospital",
        ["Malerkotla", "Malerkotla station"],
        "Hunger's Hub",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Pick any day",
      lead: "Thandi Sadak, near the BSNL Telephone Exchange, Malerkotla.",
      note: "Open all seven days. Ring 83588 00007 to ask about timings before the first visit.",
    },
  ],
  ending: { as: "roof", line: "See you all seven" },
  address: ["Thandi Sadak, near BSNL Telephone Exchange", "Malerkotla, Punjab 148023"],
  phone: { label: "83588 00007", href: "tel:+918358800007" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12776968346" },
    { label: "The gym on Instagram", href: "https://www.instagram.com/7days.fitnessworld/" },
    {
      label: "The gym on Justdial",
      href: "https://www.justdial.com/Malerkotla/7-Days-Fitness-World-Thandi-Sadak/9999P1672-1672-250125054206-V1E7_BZDET",
    },
    {
      label: "Wikipedia on the names of the days",
      href: "https://en.wikipedia.org/wiki/Names_of_the_days_of_the_week",
    },
  ],
};

export default story;
