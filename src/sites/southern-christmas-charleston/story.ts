import type { Story } from "@/story/story";

const story: Story = {
  theme: "carmine",
  photos: "natural",
  opening: "window",
  name: ["Southern", "Christmas"],
  town: "Charleston, South Carolina",
  title: "Southern Christmas, 75 South Market Street, Charleston",
  description:
    "A year-round Christmas shop by the City Market in Charleston, with ornaments, nutcrackers and Southern and coastal designs.",
  intro: "A Christmas shop for every month of the year, on South Market Street.",
  action: { label: "Call the shop", href: "tel:+18437933824" },
  places: [
    "Charleston Harbor",
    "The Charleston peninsula",
    "Around the City Market",
    "75 South Market Street",
  ],
  sections: [
    {
      as: "years",
      id: "season",
      menu: "The season",
      on: "deep",
      title: "Christmas, with or without snow",
      lead: "Charleston is not a snow town. It has still done more for Christmas than its weather suggests.",
      chapters: [
        {
          year: "1779",
          title: "A Charleston baby",
          text: [
            "Joel Roberts Poinsett was born here on March 2. He grew up to serve in Mexico and to collect plants with enthusiasm.",
          ],
          picture: {
            name: "poinsett",
            alt: "Printed portrait of a dark haired man in a high collar and a fur trimmed cloak, with his signature",
            caption: "J. R. Poinsett, printed in 1838",
          },
        },
        {
          year: "1836",
          title: "The red one gets a name",
          text: [
            "He shipped specimens home from Mexico. By this year the name poinsettia was in wide use, and Christmas had a Charleston accent.",
          ],
          picture: {
            name: "poinsettia",
            alt: "Colored botanical plate of a poinsettia with red leaves, beside a small green sprig",
            caption: "A poinsettia, from an old book of plants",
          },
        },
        {
          year: "1989",
          title: "Then it actually snowed",
          text: [
            "From December 22 to 24, eight inches fell at Charleston airport, a record. Most years the white has to come from elsewhere.",
          ],
        },
      ],
    },
    {
      as: "ledger",
      id: "shelves",
      menu: "The shelves",
      on: "paper",
      title: "December, on the shelves",
      lead: "Listings put the season at all year. This is what they say is inside.",
      offers: [
        {
          name: "Hand painted ornaments",
          detail: "Southern and coastal ones. A palmetto state of mind.",
        },
        { name: "Nutcrackers", detail: "Standing at attention in July." },
        { name: "Charleston decor", detail: "The city, small enough to hang on a branch." },
        { name: "A big Santa bear", detail: "One listing recommends it for selfies." },
      ],
    },
    {
      as: "beside",
      id: "market",
      menu: "The market",
      on: "deep",
      title: "A street with a promise",
      lead: "In 1788 Charles Cotesworth Pinckney and other landowners gave reclaimed marsh for a market.",
      chapters: [
        {
          title: "Keep it a market",
          text: [
            "The deed said the land had to be used for Market Street and market buildings, for good. Shopping here is practically keeping a promise.",
          ],
          picture: {
            name: "market",
            alt: "A long low pale market building with a row of green arched doors, and a person crossing the street",
            caption: "Charleston City Market in 2019",
          },
        },
        {
          title: "Along the south side",
          text: [
            "South Market Street runs along one side of the market sheds. The shop's number on it is 75.",
          ],
          picture: {
            name: "south-market",
            alt: "A two story brick building with green awnings on a street corner under a blue sky",
            caption: "73 to 79 South Market Street, photographed in 2019",
          },
        },
      ],
    },
    {
      as: "then",
      id: "then",
      on: "paper",
      title: "The same ground in 1919",
      lead: "The old map, drawn back to show the streets around the market today.",
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Find number 75",
      lead: "75 South Market Street, Charleston.",
      note: "Listings disagree about the hours, so ring first: (843) 793-3824.",
    },
  ],
  ending: { as: "roof", line: "Merry July, too" },
  address: ["75 South Market Street", "Charleston, SC 29401"],
  phone: { label: "(843) 793-3824", href: "tel:+18437933824" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12624557989" },
    {
      label: "MapQuest listing",
      href: "https://www.mapquest.com/us/south-carolina/southern-christmas-507625749",
    },
    {
      label: "Wanderlog on the shop",
      href: "https://wanderlog.com/place/details/6460563/southern-christmas-charleston",
    },
    {
      label: "Wikipedia on Joel Poinsett",
      href: "https://en.wikipedia.org/wiki/Joel_Roberts_Poinsett",
    },
    {
      label: "National Weather Service on 1989",
      href: "https://www.weather.gov/ilm/christmassnow1989",
    },
    {
      label: "Wikipedia on the City Market",
      href: "https://en.wikipedia.org/wiki/City_Market_(Charleston,_South_Carolina)",
    },
  ],
};

export default story;
