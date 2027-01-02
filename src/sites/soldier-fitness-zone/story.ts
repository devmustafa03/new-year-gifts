import type { Story } from "@/story/story";

const story: Story = {
  theme: "crypt",
  photos: "natural",
  opening: "window",
  name: ["Soldier", "Fitness Zone"],
  town: "Gajwel",
  title: "Soldier Fitness Zone, Mahaveer Gym, on the Pragnapur road in Gajwel",
  description:
    "A gym on the Gajwel and Pragnapur road, and the 1,600 metres an Army recruit is timed over.",
  intro: "Also called Mahaveer Gym, on the Gajwel and Pragnapur road.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the gym", href: "tel:+919963246791" },
  places: [
    "Gajwel and its fields",
    "Gajwel and Pragnapur",
    "Around the Pragnapur road",
    "The gym's door",
  ],
  sections: [
    {
      as: "ledger",
      id: "run",
      menu: "The run",
      on: "paper",
      title: "To be a soldier, run 1,600 metres",
      lead: "The Army's Secunderabad notice for 2027, which covers Siddipet, times the run like this.",
      offers: [
        {
          name: "Up to 5 min 30",
          detail: "60 marks. That is about 17.5 kilometres an hour, held all the way.",
        },
        { name: "Up to 5 min 45", detail: "48 marks. Fifteen seconds cost twelve of them." },
        { name: "Up to 6 min", detail: "36 marks. Still moving smartly." },
        {
          name: "Up to 6 min 15",
          detail: "24 marks. The last band listed. The Army may change any of these.",
        },
      ],
    },
    {
      as: "beside",
      id: "clubs",
      menu: "The clubs",
      on: "deep",
      title: "Older than the treadmill",
      lead: "A gym with a soldier in its name has old company.",
      chapters: [
        {
          title: "Swung by soldiers",
          text: [
            "Club swinging is believed to have begun among soldiers in India and Persia. The British met the clubs here and called them Indian clubs.",
          ],
          picture: {
            name: "club-hand",
            alt: "Black and white drawing of a hand gripping a wooden exercise club",
            caption: "One Indian club, one firm grip",
          },
        },
        {
          title: "Then came the manual",
          text: [
            "Soon there were books with circles drawn round a little figure, showing where each swing should travel. Your elbow may disagree.",
          ],
          picture: {
            name: "club-diagrams",
            alt: "An open book with two diagrams of a figure swinging clubs in large circles",
            caption: "Club swinging diagrams, Wellcome Collection",
          },
        },
        {
          title: "Then the hall",
          text: [
            "By the 1880s London had a gymnasium full of people moving in rows. Ropes, bars and very serious socks.",
          ],
          picture: {
            name: "gym-1888",
            alt: "Engraving of a large hall with rows of people exercising and gear hanging from the roof",
            caption: "The YMCA gymnasium at Long Acre, London, about 1888",
          },
        },
      ],
    },
    {
      as: "spread",
      id: "morning",
      menu: "The gym",
      on: "field",
      title: "Four hours, every morning",
      lead: "By its map listing the gym opens at five and shuts at nine, all seven days.",
      offers: [
        { name: "Five o'clock start", detail: "The alarm is the first repetition." },
        { name: "Nine o'clock finish", detail: "After that, the day has you." },
        { name: "99632 46791", detail: "Ring to ask about joining." },
      ],
      picture: {
        name: "stopwatch",
        alt: "A round silver stopwatch with a white dial lying on green cloth",
        caption: "A stopwatch",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "How far is 1,600 metres?",
      lead: "To the Magistrate Court and back, twice, is 1,588 metres as the crow flies. Twelve short.",
      stops: [
        ["Yadagiri Theatre", "Yadagiri Theatre"],
        "Union Bank",
        ["Gajwel Magistrate Court", "Magistrate Court"],
        "St.Joseph's School",
        ["SubCentre, Gajwel-C", "Health sub-centre"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "Early is the only option",
      lead: "3-9 Gajwel Pragnapur road, Gajwel. The map lists no evening hours.",
      note: "Hours are by the map listing. Ring 99632 46791 before the first early start.",
    },
  ],
  ending: { as: "roof", line: "Same time tomorrow" },
  address: ["3-9 Gajwel Pragnapur road", "Gajwel, Telangana 502278"],
  phone: { label: "99632 46791", href: "tel:+919963246791" },
  sources: [
    { label: "The gym's map listing", href: "https://www.openstreetmap.org/node/13719823701" },
    {
      label: "The Army's 2027 notice",
      href: "https://www.telangana.gov.in/wp-content/uploads/2026/02/Recruitment-Notification-for-AGNIVEER-2027.pdf",
    },
    { label: "Wikipedia on Indian clubs", href: "https://en.wikipedia.org/wiki/Indian_club" },
    {
      label: "Commons on the London gymnasium",
      href: "https://commons.wikimedia.org/wiki/File:Gymnasium-wood-engraving-Young-Mens-Christian-Association-June-16-1888.jpg",
    },
  ],
};

export default story;
