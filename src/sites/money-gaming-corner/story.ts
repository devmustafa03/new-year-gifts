import type { Story } from "@/story/story";

const story: Story = {
  theme: "crypt",
  photos: "natural",
  opening: "sill",
  name: ["Money", "Gaming Corner"],
  town: "Bassi Pathana, Punjab",
  title: "Money Gaming Corner, video games in Bassi Pathana",
  description:
    "A video games shop at Mohalla Hakima, Bassi Pathana, listed open 8 am to 10 pm daily. A page about coins, lives and pressing start.",
  intro: "A video games shop at Mohalla Hakima in Bassi Pathana, Punjab.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the corner", href: "tel:+919914696715" },
  places: [
    "The fields around Bassi Pathana",
    "Bassi Pathana",
    "Around Mohalla Hakima",
    "The corner's door",
  ],
  sections: [
    {
      as: "years",
      id: "coins",
      menu: "Coins",
      on: "deep",
      title: "Where money turns into lives",
      lead: "In a shop with Money on the name, it seems right to ask what a coin buys in a game.",
      chapters: [
        {
          year: "1978",
          title: "Aliens in a hurry",
          text: [
            "Tomohiro Nishikado's Space Invaders came out. The fewer aliens were left, the faster the machine could draw them.",
            "Nobody planned that. He kept it, and players have been panicking ever since.",
          ],
          picture: {
            name: "invaders",
            alt: "A Space Invaders arcade cabinet with its lit screen and painted front",
            caption: "A Space Invaders cabinet",
          },
        },
        {
          year: "1985",
          title: "A hundred coins",
          text: [
            "Super Mario Bros arrived with a fine exchange rate: collect 100 coins and get one more life.",
            "No bank has matched the offer.",
          ],
          picture: {
            name: "buttons",
            alt: "An arcade joystick beside one red and two white buttons",
            caption: "An arcade stick and buttons",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "pay",
      menu: "Paying",
      on: "field",
      title: "The other kind of money",
      lead: "The kind that does not respawn. By its map listing, the counter takes it four ways.",
      offers: [{ name: "Cash" }, { name: "UPI" }, { name: "Debit card" }, { name: "Payment apps" }],
    },
    {
      as: "beside",
      id: "town",
      menu: "The town",
      on: "paper",
      title: "Outside the game",
      lead: "Bassi Pathana counted 20,288 people in 2011. That is a lot of possible second players.",
      chapters: [
        {
          title: "A town of small parts",
          text: [
            "Its factories make parts for sewing machines. Anything with a button is in good company here.",
          ],
          picture: {
            name: "skyline",
            alt: "Low rooftops and trees of a town under a wide pale sky, with a white dome",
            caption: "Bassi Pathana from a tower, 2011",
          },
        },
        {
          title: "A boss level building",
          text: [
            "Salim Haveli has domed towers at both ends and a great deal of empty ground in front. Gamers will know the feeling.",
          ],
          picture: {
            name: "haveli",
            alt: "A large old brick mansion with two domed towers behind trees and open ground",
            caption: "Salim Haveli, Bassi Pathana",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "map-of-levels",
      on: "ground",
      title: "The level map",
      lead: "Every arrow points the true way from the door. No cheat code needed.",
      stops: [
        "Civil Hospital",
        "Gol Kothi",
        ["Bassi Pathanam", "Bassi Pathana station"],
        ["Fatehgarh Sahib", "Fatehgarh Sahib station"],
        ["Baba Banda Singh Bahadur Engineering College", "Engineering college"],
        "Sirhind",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Your save point",
      lead: "Ward Number 6, Mohalla Hakima. Listed open eight in the morning to ten at night, daily.",
      note: "Fourteen hours a day by the listing. Ring 99146 96715 before a long trip.",
    },
  ],
  ending: {
    as: "picture",
    line: "Continue?",
    picture: {
      name: "panel",
      alt: "The worn control panel of a Defender arcade machine with a red stick and coin slots",
      caption: "A Defender arcade cabinet's controls",
    },
  },
  address: ["Ward Number 6, Mohalla Hakima", "Bassi Pathana, Punjab 140412"],
  phone: { label: "99146 96715", href: "tel:+919914696715" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11502594745" },
    { label: "Wikipedia on Space Invaders", href: "https://en.wikipedia.org/wiki/Space_Invaders" },
    {
      label: "Wikipedia on Super Mario Bros",
      href: "https://en.wikipedia.org/wiki/Super_Mario_Bros.",
    },
    { label: "Wikipedia on Bassi Pathana", href: "https://en.wikipedia.org/wiki/Bassi_Pathana" },
  ],
};

export default story;
