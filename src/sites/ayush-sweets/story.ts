import type { Story } from "@/story/story";

const story: Story = {
  theme: "orchid",
  photos: "natural",
  opening: "window",
  name: ["Ayush", "Sweets"],
  town: "Namchi, Sikkim",
  title: "Ayush Sweets, by Central Park in Namchi",
  description:
    "A sweet shop beside Central Park in Namchi. Ayush means life or lifespan, Namchi means sky high, and this page takes both at their word.",
  intro: "A sweet shop and quick food counter a few steps from Central Park in Namchi.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Back {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919735002121" },
  places: [
    "The hills of South Sikkim",
    "Namchi on its ridge",
    "Around Central Park",
    "The shop's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "name",
      menu: "The name",
      on: "deep",
      title: "Long life, sky high",
      lead: "Read the name and the town together and you have a very good New Year wish.",
      chapters: [
        {
          title: "Ayush",
          text: [
            "The word comes from Sanskrit and means life, or lifespan. It is also a given name. Either way it is a kind thing to write over a sweet counter.",
          ],
          picture: {
            name: "central-park",
            alt: "A fountain in a paved square with green buildings behind it",
            caption: "Central Park, Namchi, thirty metres or so from the shop",
          },
        },
        {
          title: "Namchi",
          text: [
            "In Sikkimese it means sky high. The town sits at 1,314 metres, so this is a claim it can partly back up.",
          ],
          picture: {
            name: "samdruptse",
            alt: "A large golden and red seated statue on a white terrace under clouds",
            caption: "Guru Padmasambhava on Samdruptse hill, Namchi",
          },
        },
        {
          title: "Higher company",
          text: [
            "Guru Padmasambhava sits on Samdruptse, facing the town. On Solophok hill, about five kilometres out, a statue of Shiva rises 33 metres.",
          ],
          picture: {
            name: "solophok",
            alt: "A tall seated statue of Shiva, lit gold against a blue evening sky, above a temple stairway",
            caption: "Siddhesvara Dham on Solophok hill",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "The sweet part",
      lead: "The signboard says sweets, and the map adds quick food.",
      offers: [
        { name: "Sweets", detail: "It is in the name. No investigation was needed." },
        { name: "A quick bite", detail: "The shop is mapped as a fast food stop." },
        { name: "Six in the morning", detail: "That is opening time by its listing, every day." },
        { name: "A call ahead", detail: "97350 02121. Ask before a big box for a big day." },
      ],
    },
    {
      as: "lit",
      id: "tea",
      on: "deep",
      title: "The neighbours grow tea",
      text: "Temi Tea Garden spreads down the slopes of this district and gathers about a hundred tonnes a year. Something sweet has no shortage of company here.",
      picture: {
        name: "temi",
        alt: "Rows of tea bushes on a slope with blue mountains and clouds beyond",
        caption: "Temi Tea Garden",
      },
    },
    {
      as: "signpost",
      id: "around",
      menu: "Nearby",
      title: "Back down to the square",
      lead: "Each arrow points the true way from the door.",
      stops: [
        "Central Park",
        ["SNT Bus Station (ground floor)", "SNT Bus Station"],
        ["Namchi Post Office", "Post office"],
        "Kisan Market",
        ["Viewpoint Kachenjangua", "Kangchenjunga viewpoint"],
        "Serdup Choling Monastery",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Come down to earth here",
      lead: "By Central Park, Namchi. Six in the morning to eight at night.",
      note: "Catching a bus? The station is about a hundred metres away. Sweets travel.",
    },
  ],
  ending: { as: "roof", line: "Long life, sweet year" },
  address: ["Near Central Park", "Namchi, Sikkim 737126"],
  phone: { label: "97350 02121", href: "tel:+919735002121" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/5786043157" },
    {
      label: "Wiktionary on ayush",
      href: "https://en.wiktionary.org/wiki/%E0%A4%86%E0%A4%AF%E0%A5%81%E0%A4%B7",
    },
    { label: "Wikipedia on Namchi", href: "https://en.wikipedia.org/wiki/Namchi" },
    {
      label: "Wikipedia on Temi Tea Garden",
      href: "https://en.wikipedia.org/wiki/Temi_Tea_Garden",
    },
  ],
};

export default story;
