import type { Story } from "@/story/story";

const story: Story = {
  theme: "walnut",
  opening: "window",
  name: ["Cottage", "Caramel Co."],
  town: "Cottage Grove, Oregon",
  title: "Cottage Caramel Co., small batch caramel in Cottage Grove",
  description:
    "Handmade small batch caramels, sold at 16 South 5th Street in Cottage Grove, Oregon. Open Friday to Sunday from noon.",
  intro: "Small batch caramels, made by hand. The shop is on South 5th Street, Cottage Grove.",
  light: {
    open: "The shop is open until {until}, {left} from now.",
    closed: "The pot is off just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+15416535553" },
  places: ["The hills of the valley", "Cottage Grove", "Downtown", "South 5th Street"],
  sections: [
    {
      as: "years",
      id: "heat",
      menu: "By degrees",
      on: "paper",
      title: "A caramel, by degrees",
      lead: "Sugar changes its mind as it heats. These are the candy maker's usual marks, in Fahrenheit.",
      chapters: [
        {
          year: "234°",
          title: "Soft ball",
          text: [
            "A drop of syrup in cold water now gathers into a soft ball. This is fudge country, and no place to stop for a caramel.",
          ],
          picture: {
            name: "sugar",
            alt: "Close view of white sugar crystals on a dark blue surface",
            caption: "Sugar, before anything happens to it",
          },
        },
        {
          year: "244°",
          title: "Firm ball",
          text: [
            "The mark for a soft, chewy caramel, good up to about 248. A few degrees decide whether it bends or argues with your teeth.",
          ],
          picture: {
            name: "thermometer",
            alt: "A metal candy thermometer with a printed scale lying on a brown cloth",
            caption: "A candy thermometer",
          },
        },
        {
          year: "340°",
          title: "Where sugar browns",
          text: [
            "Plain sugar turns to true caramel up around here. A chewy one stops far below, and cream and butter come along instead.",
          ],
          picture: {
            name: "sugar-cube",
            alt: "A white sugar cube partly melted into brown caramel on a black background",
            caption: "A sugar cube, partly caramelized",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "Apple pie, minus the fork",
      lead: "Its founder's pitch placed second in a Cottage Grove business contest and won a startup grant.",
      offers: [
        { name: "Apple pie caramel", detail: "Dessert, folded down to pocket size." },
        { name: "Salted caramel", detail: "For people who like an argument in one bite." },
        { name: "Small batches", detail: "Made by hand, a little at a time." },
        { name: "Other treats", detail: "For the friend who claims not to like caramel." },
        { name: "Gifts", detail: "Or keep it. Nobody is checking." },
      ],
    },
    {
      as: "beside",
      id: "town",
      menu: "The town",
      on: "deep",
      title: "A town that stops to look",
      lead: "Its first postmaster named it for the oak grove around his home. People have been glancing up since.",
      chapters: [
        {
          title: "A holiday for a wreck",
          text: [
            "In July 1926 Buster Keaton wrecked a train near town for The General. The town declared a holiday so that everyone could watch.",
          ],
          picture: {
            name: "keaton",
            alt: "Black and white still of Buster Keaton sitting on the front of a steam locomotive, holding a large timber",
            caption: "Buster Keaton in The General",
          },
        },
        {
          title: "A house goes downtown",
          text: [
            "In 1939 Dorothea Lange photographed a house riding through the main street on a quiet, rainy afternoon.",
          ],
          picture: {
            name: "house",
            alt: "Black and white view of a wooden house standing in the middle of a wet town street",
            caption: "A house on the move in Cottage Grove, 1939",
          },
        },
        {
          title: "Bridges with hats on",
          text: [
            "The town calls itself the Covered Bridge Capital of Oregon. Its Chambers railroad bridge was restored and reopened in 2011.",
          ],
          picture: {
            name: "chambers-bridge",
            alt: "A long wooden covered bridge standing on timber supports among green trees",
            caption: "Chambers Covered Bridge, Cottage Grove",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Walk off a caramel",
      lead: "Every arrow points the true way from the door at 16 South 5th Street.",
      stops: [
        ["Opal Center for Arts & Education", "Opal Center"],
        "Old City Hall",
        ["Cottage Grove Armory", "The Armory"],
        ["Centennial Covered Bridge", "Centennial Bridge"],
        ["Cottage Grove Library", "The library"],
        ["Bohemia Gold Mining Museum", "Gold mining museum"],
      ],
    },
    {
      as: "then",
      id: "then",
      title: "The grid was set by 1921",
      lead: "Like a good tray of caramels, downtown was already cut into squares.",
    },
    {
      as: "week",
      id: "visit",
      on: "field",
      menu: "Hours",
      title: "Friday, Saturday, Sunday",
      lead: "Noon to five on Friday and Saturday, noon to four on Sunday.",
      note: "Monday to Thursday the door stays shut. Holidays can differ, so ring (541) 653-5553 first.",
    },
  ],
  ending: { as: "roof", line: "Let it cool. Then don't wait." },
  address: ["16 South 5th Street", "Cottage Grove, OR 97424"],
  phone: { label: "(541) 653-5553", href: "tel:+15416535553" },
  sources: [
    { label: "Oregon SBDC", href: "https://oregonsbdc.org/cottage-caramel-co/" },
    {
      label: "Groovin' In The Grove",
      href: "https://www.groovininthegrove.com/local-business-list/cottage-caramel-co",
    },
    { label: "Wikipedia on candy making", href: "https://en.wikipedia.org/wiki/Candy_making" },
    { label: "Wikipedia on caramel", href: "https://en.wikipedia.org/wiki/Caramel" },
    {
      label: "Wikipedia on Cottage Grove",
      href: "https://en.wikipedia.org/wiki/Cottage_Grove,_Oregon",
    },
    {
      label: "Wikipedia on The General",
      href: "https://en.wikipedia.org/wiki/The_General_(1926_film)",
    },
  ],
};

export default story;
