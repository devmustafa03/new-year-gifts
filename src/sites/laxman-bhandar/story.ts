import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "panel",
  name: ["Laxman", "Bhandar"],
  town: "Shivmandir, near Siliguri",
  title: "Laxman Bhandar, grocery on Military Road in Shivmandir",
  description:
    "A grocery on Military Road in Shivmandir, near Siliguri, open every day from seven in the morning until five minutes to midnight.",
  intro: "A grocery on Military Road in Shivmandir, open until five to midnight every day.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Closed for the night. Back {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+917584864899" },
  places: ["Siliguri and its rivers", "Shivmandir", "Around Military Road", "The shop's roof"],
  sections: [
    {
      as: "years",
      id: "day",
      menu: "The day",
      on: "paper",
      title: "A very long day",
      lead: "Sixteen hours and fifty-five minutes, every day. Here is what is outside while it lasts.",
      chapters: [
        {
          year: "7:00",
          title: "Open for business",
          text: [
            "Bhandar means a storehouse. This one opens at seven. On a clear morning Siliguri can see Kanchenjunga, the third highest mountain on earth.",
            "Its name has been explained as five treasures of the high snow. A neighbour with storage of its own.",
          ],
          picture: {
            name: "mountain-from-siliguri",
            alt: "Blue hills and a far white peak above the roofs of a town",
            caption: "Kanchenjunga from Sevoke Road in Siliguri, an August morning",
          },
        },
        {
          year: "10:00",
          title: "The university",
          text: [
            "The University of North Bengal is about 800 metres west. It opened its books in 1962, the first university in this part of the state.",
          ],
          picture: {
            name: "university",
            alt: "A white and blue university building with a signboard at the entrance",
            caption: "The University of North Bengal",
          },
        },
        {
          year: "16:00",
          title: "The little train",
          text: [
            "The Darjeeling line was built from 1879 to 1881 on rails two feet apart, and UNESCO listed it in 1999. People call it the Toy Train. It is quite serious about the climb.",
          ],
          picture: {
            name: "hill-train",
            alt: "A small blue narrow gauge engine beside a station platform",
            caption: "The hill railway at Siliguri Junction, 2010",
          },
        },
        {
          year: "23:55",
          title: "Five to midnight",
          text: [
            "Closing time, with five minutes of the day still unused. Nobody has said what the shop is saving them for.",
          ],
        },
      ],
    },
    {
      as: "ledger",
      id: "shelves",
      menu: "The shelves",
      on: "field",
      title: "The storehouse",
      lead: "A bhandar is where things are kept until somebody needs them. Somebody usually does.",
      offers: [
        { name: "Groceries", detail: "For the kitchen, which has no closing time at all." },
        { name: "From seven", detail: "In time for the thing that ran out last night." },
        { name: "Till 23:55", detail: "In time for the thing that ran out tonight." },
        { name: "Every day", detail: "Sunday included. Hunger takes no weekly off." },
        { name: "A telephone", detail: "75848 64899. Ask before you put your shoes on." },
      ],
    },
    {
      as: "row",
      id: "around",
      menu: "Around",
      on: "paper",
      title: "Out past the counter",
      lead: "Measured from the door in a straight line.",
      stops: [
        {
          picture: {
            name: "balason",
            alt: "A fast shallow river with rocks below green hills",
            caption: "The Balason upstream, at Dudhia",
          },
          name: "The Balason River",
          away: "1.6 km east",
        },
        {
          picture: {
            name: "bagdogra",
            alt: "Passengers walking on an airfield towards an aeroplane",
          },
          name: "Bagdogra airport",
          away: "4.7 km south-west",
        },
        {
          picture: {
            name: "siliguri-junction",
            alt: "A narrow gauge train and a cyclist at a station",
          },
          name: "Siliguri Junction",
          away: "5.3 km east",
        },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "The door on Military Road",
      lead: "In Shivmandir. Open seven in the morning to five to midnight.",
      note: "Coming late? The shop is very likely still up.",
    },
  ],
  ending: { as: "roof", line: "Five minutes to spare" },
  address: ["Military Road, Shivmandir", "West Bengal 734011"],
  phone: { label: "75848 64899", href: "tel:+917584864899" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13286859209" },
    {
      label: "Wiktionary on bhandar",
      href: "https://en.wiktionary.org/wiki/%E0%A6%AD%E0%A6%BE%E0%A6%A3%E0%A7%8D%E0%A6%A1%E0%A6%BE%E0%A6%B0",
    },
    { label: "Wikipedia on Kangchenjunga", href: "https://en.wikipedia.org/wiki/Kangchenjunga" },
    {
      label: "Wikipedia on the university",
      href: "https://en.wikipedia.org/wiki/University_of_North_Bengal",
    },
    {
      label: "Wikipedia on the hill railway",
      href: "https://en.wikipedia.org/wiki/Darjeeling_Himalayan_Railway",
    },
  ],
};

export default story;
