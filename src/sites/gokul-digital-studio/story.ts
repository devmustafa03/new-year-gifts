import type { Story } from "@/story/story";

const story: Story = {
  theme: "oxblood",
  photos: "natural",
  opening: "banner",
  name: ["Gokul", "Digital Studio"],
  town: "Pammal, Chennai",
  title: "Gokul Digital Studio, photographs and video in Pammal",
  description:
    "A photo and video studio on Pammal Main Road, in the place that gave Tamil theatre a famous name. Weddings, children and events.",
  intro: "A photo and video studio at 67 Pammal Main Road, Chennai.",
  action: { label: "Call the studio", href: "tel:+919042571162" },
  places: [
    "Chennai's southern side",
    "Pammal by the airport",
    "Around Pammal Main Road",
    "The studio's door",
  ],
  sections: [
    {
      as: "years",
      id: "stage",
      menu: "The stage",
      on: "paper",
      title: "Pammal has stage blood",
      lead: "Long before anyone here said “smile”, a son of Pammal was telling actors where to stand.",
      chapters: [
        {
          year: "1873",
          title: "Born in Pammal",
          text: [
            "Pammal Sambandha Mudaliar arrives, carrying the place in his name. He came to be called the father of modern Tamil theatre.",
          ],
        },
        {
          year: "1891",
          title: "A company takes shape",
          text: [
            "The Suguna Vilasa Sabha was set up in Madras, with him leading the way. He wrote more than ninety plays and liked his acting natural. Photographers still ask for that.",
          ],
          picture: {
            name: "hall-postcard",
            alt: "Old sepia postcard of a tall hall with a square tower, lettered Victoria Public Hall, Madras",
            caption: "Victoria Public Hall, where his plays were staged",
          },
        },
        {
          year: "1999",
          title: "A studio on the main road",
          text: [
            "Justdial dates Gokul Digital Studio to this year. Different lights, same instruction: hold it there.",
          ],
        },
      ],
    },
    {
      as: "ledger",
      id: "cast",
      menu: "The cast",
      on: "deep",
      title: "Every family has a cast",
      lead: "The studio is listed for photographs and video. The parts on offer:",
      offers: [
        {
          name: "Weddings",
          detail: "Photographs and video. Long play, large cast, no second take.",
        },
        { name: "Before the wedding", detail: "The two leads rehearse looking at each other." },
        {
          name: "Mothers to be",
          detail: "A portrait while the newest character waits in the wings.",
        },
        { name: "Babies and children", detail: "Famous for ignoring directions." },
        { name: "Parties and events", detail: "Crowd scenes, cake included." },
      ],
    },
    {
      as: "lit",
      id: "town",
      on: "paper",
      title: "The audience lives here",
      text: "Pammal from the air: roofs in every direction, and under most of them somebody who owes a relative a photograph.",
      picture: {
        name: "pammal-air",
        alt: "Aerial view of tightly packed houses and buildings with trees between them",
        caption: "Pammal from the air",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Where the scenes happen",
      lead: "Halls, a lake and a post office. Each arrow points the true way from the studio.",
      stops: [
        "Sulochana Kalyana Mandapam",
        "Pammal Sub Post Office",
        "Thirupunanthal Lake",
        "Mars Marriage Hall",
        ["இனாயத் மஹால்", "Inayath Mahal"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "The stage door",
      lead: "67 Pammal Main Road, formerly number 34, near Krishna Nagar bus stop.",
      note: "Ring 90425 71162 before dressing everyone up, to check the studio is ready for you.",
    },
  ],
  ending: {
    as: "picture",
    line: "Take a bow",
    picture: {
      name: "hall-today",
      alt: "A red brick hall with arched windows and a tall tower under a cloudy sky",
      caption: "Victoria Public Hall, Chennai",
    },
  },
  address: ["67 Pammal Main Road", "Pammal, Chennai 600075"],
  phone: { label: "90425 71162", href: "tel:+919042571162" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/3746877978" },
    {
      label: "Sulekha listing",
      href: "https://www.sulekha.com/gokul-digital-studio-pammal-chennai-contact-address",
    },
    {
      label: "Justdial listing",
      href: "https://www.justdial.com/Chennai/Gokul-Digital-Studios-Near-Krishna-Nagar-Bus-Stop-Pammal/044PXX44-XX44-131010155632-E6J8_BZDET",
    },
    { label: "Wikipedia on Pammal", href: "https://en.wikipedia.org/wiki/Pammal" },
    {
      label: "Wikipedia on Sambandha Mudaliar",
      href: "https://en.wikipedia.org/wiki/Pammal_Sambandha_Mudaliar",
    },
    {
      label: "Wikipedia on Victoria Public Hall",
      href: "https://en.wikipedia.org/wiki/Victoria_Public_Hall",
    },
  ],
};

export default story;
