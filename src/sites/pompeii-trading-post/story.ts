import type { Story } from "@/story/story";

const story: Story = {
  theme: "walnut",
  opening: "window",
  name: ["Pompeii", "Trading Post"],
  late: 1,
  town: "Gratiot County, Michigan",
  title: "Pompeii Trading Post, secondhand goods and small engine repair",
  description:
    "Secondhand goods, collectibles and small engine repair in Pompeii, Michigan, a village that got a second try of its own. Open Monday to Thursday.",
  intro: "Secondhand goods and small engine repair, in a village that got a second try itself.",
  light: {
    open: "The post is open until {until}, {left} from now.",
    closed: "The post is closed. Back {when} at {opens}.",
  },
  action: { label: "Plan a visit", href: "#visit" },
  places: ["Gratiot County", "Fields and section roads", "Pompeii", "West Fulton Avenue"],
  sections: [
    {
      as: "years",
      id: "village",
      menu: "The village",
      on: "paper",
      title: "The Pompeii that got away",
      lead: "The famous one stayed where it was. This one packed up and moved a mile and a half to meet the train.",
      chapters: [
        {
          year: "1854",
          title: "First it was Joe B's",
          text: ["Joseph B. Smith settled here, and for two years the place went by his name."],
          picture: {
            name: "october-evening",
            alt: "A golden cornfield at sunset with a line of power poles running to the horizon",
            caption: "An October evening in Gratiot County",
          },
        },
        {
          year: "1856",
          title: "Then Pompei, with one i",
          text: [
            "The post office opened under a grander name and left out a letter. The second i turned up forty-some years later.",
          ],
        },
        {
          year: "1886",
          title: "The village goes to the train",
          text: [
            "The railroad was coming through to the south. So people took the village apart, carried it a mile and a half, and put it up again beside the tracks.",
            "It worked. Pompeii got a bank, a hotel, a hospital, schools and a grain elevator. At its busiest, thirty trains came through in a day.",
          ],
          picture: {
            name: "steam-near-ithaca",
            alt: "A black steam engine pulling a passenger train past a small red barn",
            caption: "A steam engine north of Ithaca, in 2009",
          },
        },
        {
          year: "1920s",
          title: "The trains thin out",
          text: [
            "A state highway took the traffic and the depot closed. Some lists call Pompeii a ghost town now. Ghost towns don't keep business hours. This shop does, Monday to Thursday, nine to five.",
          ],
          picture: {
            name: "north-star",
            alt: "A quiet village street with an old brick store on one side and a dark barn on the other",
            caption: "North Star, another small place in the county",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "shop",
      menu: "The shop",
      on: "field",
      title: "Second chances, in stock",
      lead: "In the shop's own words, “a blend of useful and unique”.",
      picture: {
        name: "grain-silos",
        alt: "Tall concrete grain silos behind a flower bed that spells Breckenridge",
        caption: "Breckenridge, on the far side of the county",
      },
      offers: [
        { name: "Secondhand goods", detail: "The useful half." },
        { name: "Collectibles", detail: "The unique half." },
        {
          name: "Film and music memorabilia",
          detail: "For anyone who never threw out the machine to play it on.",
        },
        { name: "Sports memorabilia", detail: "Good years and bad ones." },
        { name: "Small engine repair", detail: "Ghosts don't fix lawn mowers." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Nearby",
      title: "No volcano, plenty of sky",
      lead: "Flat ground in every direction. You can see the weather coming.",
      stops: [
        "Pompeii County Park",
        "Perrinton",
        "Ashley",
        "Maple Rapids",
        "Ithaca",
        "Maple River State Game Area",
        "St. Johns",
      ],
    },
    {
      as: "then",
      id: "then",
      title: "1918, with both i's",
      lead: "By the time the surveyors came through, the spelling was settled.",
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      title: "Four days a week",
      lead: "Monday to Thursday, nine to five. Bring the mower.",
      note: "Coming a long way for one thing? Call first and ask if it is still there.",
    },
  ],
  ending: {
    as: "picture",
    line: "Still here",
    picture: {
      name: "autumn-field",
      alt: "A ripe field under a blue autumn sky with small white clouds",
    },
  },
  address: ["102 West Fulton Avenue", "Pompeii, MI 48874"],
  phone: { label: "(989) 600-0991", href: "tel:+19896000991" },
  sources: [
    { label: "99.1 WFMK", href: "https://99wfmk.com/vintage-pompeii-michigan/" },
    {
      label: "Michigan Porch",
      href: "https://michiganporch.com/notes/pompeii-michigan-missing-i/",
    },
  ],
};

export default story;
