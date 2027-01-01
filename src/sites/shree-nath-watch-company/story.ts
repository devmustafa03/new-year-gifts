import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "panel",
  name: ["Shree Nath", "Watch Company"],
  town: "Station Chouraha, Bhilwara",
  title: "Shree Nath Watch Company, by Bhilwara railway station",
  description:
    "A watch and optical shop on Murli Vilas Road by Bhilwara station, and why the clock and the sun here disagree by half an hour.",
  intro: "श्री नाथ वॉच कम्पनी, a watch and optical shop by Bhilwara railway station.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919509465146" },
  places: ["Bhilwara from above", "The town", "Around the station", "The shop's door"],
  sections: [
    {
      as: "years",
      id: "time",
      menu: "The time",
      on: "paper",
      title: "Half an hour ahead of the sun",
      lead: "Every watch in Bhilwara agrees with the trains. The sun has never quite gone along with it.",
      chapters: [
        {
          year: "1728",
          title: "Time by shadow",
          text: [
            "Around this year Jaipur began building the instruments of the Jantar Mantar. Its great sundial, 27 metres high, is said to read Jaipur's own time to about two seconds.",
            "It is very accurate and hard to strap to a wrist.",
          ],
          picture: {
            name: "sundial-two",
            alt: "The great stone sundial at Jaipur, a tall triangular wall with arches, beside a lawn",
            caption: "The great sundial at the Jantar Mantar, Jaipur",
          },
        },
        {
          year: "1906",
          title: "One clock for everybody",
          text: [
            "Indian Standard Time was adopted on New Year's Day. It is reckoned from a line near Vindhyachal in Uttar Pradesh, far to the east of here.",
            "Bombay went on keeping its own time until 1955. Some people like to be sure.",
          ],
        },
        {
          year: "Today",
          title: "Noon arrives late",
          text: [
            "Bhilwara lies about eight degrees west of that line. By the sun's average, noon here comes about 31 minutes after the watch says it has.",
            "This is no fault of the watch. Please do not bring it in for that.",
          ],
        },
      ],
    },
    {
      as: "spread",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "Things to look at, and through",
      lead: "The listings call it a watch company and optical. That is the time, and the means to read it.",
      offers: [
        { name: "Watches", detail: "Set to Indian Standard Time, whatever the sundial thinks." },
        { name: "Spectacles", detail: "For telling a three from an eight on the platform board." },
        { name: "A telephone", detail: "95094 65146. Ask before crossing town with your watch." },
      ],
      picture: {
        name: "watch-design",
        alt: "A painted design for a round gold pocket watch case with a red and gold flower",
        caption: "A French design for a watch case, about 1895",
      },
    },
    {
      as: "beside",
      id: "lenses",
      on: "paper",
      title: "The other half of the board",
      lead: "Optical is an old trade, and it has always involved somebody trying a pair on and squinting.",
      chapters: [
        {
          title: "Ground by hand",
          text: [
            "In this old engraving, women grind glass lenses on one side of the yard while two customers try spectacles on the other.",
          ],
          picture: {
            name: "lens-grinders",
            alt: "Old engraving of women grinding lenses and men trying on spectacles in a courtyard",
            caption: "Lens grinding and spectacle buying, an old engraving",
          },
        },
        {
          title: "Less waiting room",
          text: [
            "Nobody grinds in a courtyard for you now. The squinting has not changed at all, and neither has the question of whether these suit you.",
          ],
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "deep",
      title: "The station is right there",
      lead: "Each arrow points the true way from the door. The first one is short enough to run for a train.",
      stops: [
        ["Bhilwara", "Bhilwara station"],
        "Cloth Market",
        ["Govt. Library, Rajendra Marg", "Government Library"],
        "Azad Chowk",
        ["Head Post Office, Bhilwara", "Head Post Office"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Visit",
      on: "paper",
      title: "Come by the clock, not the sun",
      lead: "Shop 4, Murli Vilas Road, at Station Chouraha. Sunday keeps shorter hours.",
      note: "Hours are the ones on the map. Ring 95094 65146 before a long trip.",
    },
  ],
  ending: { as: "roof", line: "Right on time, by the watch" },
  address: ["Shop 4, Murli Vilas Road, Station Chouraha", "Bhilwara, Rajasthan 311001"],
  phone: { label: "95094 65146", href: "tel:+919509465146" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4483413389" },
    { label: "IndiaInfo listing", href: "https://www.indiainfo.net/d/watch-store-in-bhilwara" },
    {
      label: "Wikipedia on the Jantar Mantar",
      href: "https://en.wikipedia.org/wiki/Jantar_Mantar,_Jaipur",
    },
    {
      label: "Wikipedia on Indian Standard Time",
      href: "https://en.wikipedia.org/wiki/Indian_Standard_Time",
    },
    { label: "Wikipedia on Bhilwara", href: "https://en.wikipedia.org/wiki/Bhilwara" },
  ],
};

export default story;
