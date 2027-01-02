import type { Story } from "@/story/story";

const story: Story = {
  theme: "quarry",
  photos: "natural",
  opening: "panel",
  name: ["Sri Lakshmi", "Electronics"],
  town: "SP Road, Bengaluru",
  title: "Sri Lakshmi Electronics, robot parts on SP Road, Bengaluru",
  description:
    "Electronic and robotics components in Sabari Complex on SP Road, Bengaluru, and the story of how the word robot got here.",
  intro: "Electronic and robotics components, ground floor of Sabari Complex, SP Road.",
  action: { label: "Call the shop", href: "tel:+919341084842" },
  places: ["Bengaluru", "The old city", "Around SP Road", "The shop's door"],
  sections: [
    {
      as: "sheets",
      id: "word",
      menu: "The word",
      on: "paper",
      title: "Robots began in a theatre",
      lead: "A shop listed for robot parts deserves to know where the word came from.",
      chapters: [
        {
          title: "A play called R.U.R.",
          text: [
            "Karel Čapek published it in 1920, and it gave English the word robot. This poster is for its night at the National Theatre in Prague in 1921.",
          ],
          picture: {
            name: "poster",
            alt: "A yellow theatre poster headed Národní divadlo with R.U.R. in huge letters",
            caption: "Prague, 25 January 1921",
          },
        },
        {
          title: "A hard word for work",
          text: [
            "It comes from robota, Czech for the forced labour serfs owed. Karel said his brother Josef was the true inventor of it.",
            "The robots in the play were not even machines. SP Road would have had nothing to sell them.",
          ],
          picture: {
            name: "stage",
            alt: "Two actors on a stage set with a tall tank, a lattice tower, tables and dials",
            caption: "R.U.R. on stage in Paris, 1924",
          },
        },
      ],
    },
    {
      as: "beside",
      id: "parts",
      menu: "The parts",
      on: "ground",
      title: "Today they need parts",
      lead: "A small robot is mostly things that can be bought, and one thing that can't: patience.",
      chapters: [
        {
          title: "Something to see with",
          text: ["Two round sensors make a face. People start talking to it almost at once."],
          picture: {
            name: "robot",
            alt: "A small wheeled robot with two round sensors like eyes, a blue motor and many wires",
            caption: "A small robot with a sensor and a servo",
          },
        },
        {
          title: "Something to join it",
          text: [
            "Jumper wires. One is always in the wrong hole, and it is never the first you check.",
          ],
          picture: {
            name: "wires",
            alt: "Several short coloured wires with black plugs and metal pins at both ends",
            caption: "Jumper wires, for joining parts",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "On the ground floor of Sabari",
      lead: "What the listings say is sold here.",
      offers: [
        { name: "Electronic parts", detail: "The small things that a circuit is made of." },
        { name: "Robotics parts", detail: "For machines that the Čapeks never had to wire up." },
        { name: "Project work", detail: "Listed for prototypes and projects. Bring your list." },
        { name: "A telephone", detail: "93410 84842. Ask for the part before you cross town." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Spare Parts Road and around",
      lead: "SP is Sadar Patrappa, though the road also answers to Spare Parts. Each arrow points the true way.",
      stops: [
        "Silver Jubilee Park",
        "Dharmaraya Swamy Temple",
        ["Sir Puttanna Chetty Town Hall", "Town Hall"],
        "Ravindra Kalakshetra",
        ["KR Market Bus Terminus", "K R Market buses"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Your robot starts here",
      lead: "66/4 Sadar Patrappa Road, Sabari Complex, ground floor.",
      note: "Listings disagree about the hours, so ring first on 93410 84842.",
    },
  ],
  ending: {
    as: "picture",
    line: "Happy building",
    picture: {
      name: "town-hall",
      alt: "A pale stone hall with tall columns, wide steps and the year 1935 above the name",
      caption: "Town Hall, a walk from SP Road",
    },
  },
  address: ["66/4 Sadar Patrappa Road, Sabari Complex", "Bengaluru, Karnataka 560002"],
  phone: { label: "93410 84842", href: "tel:+919341084842" },
  sources: [
    {
      label: "SP Road directory on the shop",
      href: "https://sproad.co.in/shops/sri-lakshmi-electronics-a-robotics-shop/",
    },
    { label: "Kaam listing", href: "https://kaam.com/businesses/bengaluru/electronics/" },
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4563052091" },
    { label: "Wikipedia on R.U.R.", href: "https://en.wikipedia.org/wiki/R.U.R." },
    {
      label: "Meghna R on S P Road",
      href: "https://meghnar.wordpress.com/2017/02/21/s-p-road-bangalore-the-dusty-alley-that-powers-indias-silicon-valley/",
    },
  ],
};

export default story;
