import type { Story } from "@/story/story";

const story: Story = {
  theme: "marquee",
  photos: "natural",
  opening: "panel",
  name: ["Joe's", "Underground Cafe"],
  town: "Downtown Augusta",
  title: "Joe's Underground Cafe, below 8th Street in Augusta",
  description:
    "Food, drink and live acts in a basement on 8th Street in downtown Augusta. Pizzas, the Fire Burger, sloppy fries and music.",
  intro: "Food, drink and live acts, below 8th Street.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call Joe's", href: "tel:+17067249457" },
  places: [
    "Augusta and the Savannah",
    "Downtown by the river",
    "Around Broad and 8th",
    "144 8th Street",
  ],
  sections: [
    {
      as: "sheets",
      id: "down",
      menu: "Way down",
      on: "ground",
      title: "Start high, end underground",
      lead: "From the top of the levee to the bottom of the stairs, in three moves.",
      chapters: [
        {
          title: "Up on the levee",
          text: [
            "Augusta built a levee after one flood too many. Where 8th Street passes through it, marks show how high the river has come.",
          ],
          picture: {
            name: "levee",
            alt: "A wide red brick path with a green railing, trees on both sides and a cloudy sky",
            caption: "The Riverwalk on the levee, July 2024",
          },
        },
        {
          title: "Along 8th Street",
          text: [
            "Walk away from the water to Broad Street. The old Imperial is only a few doors from Joe's.",
          ],
          picture: {
            name: "imperial",
            alt: "A theater marquee over a sidewalk with a tall pale building behind it",
            caption: "The Imperial on Broad Street, 2016",
          },
        },
        {
          title: "Then thirteen steps",
          text: [
            "Joe's puts itself “13 steps under Broad & 8th”. At the bottom there is food, drink and, on many weekend nights, a band.",
          ],
          picture: {
            name: "miller",
            alt: "A lit theater marquee with green neon letters spelling Miller at night",
            caption: "Broad Street after dark, at the Miller Theater",
          },
        },
      ],
    },
    {
      as: "menu",
      id: "food",
      menu: "The food",
      on: "paper",
      title: "What's cooking downstairs",
      lead: "From menus listed online. The kitchen has the last word.",
      groups: [
        {
          title: "Pizzas, 9 or 12 inch",
          items: [
            { name: "Hot & Spicy", detail: "Pepperoni, andouille, jalapeños." },
            { name: "Supreme", detail: "Pepperoni, sausage, onion, pepper, mushroom." },
            { name: "White", detail: "Oil, garlic, tomato, onion, parmesan." },
          ],
        },
        {
          title: "Between bread",
          items: [
            {
              name: "Joe's Fire Burger",
              detail: "Jalapeños three ways and pepper Jack. It means the name.",
            },
            { name: "Smokin' Joe Sub", detail: "Spicy Cajun turkey and jalapeño ranch." },
          ],
        },
        {
          title: "Snacks",
          items: [
            { name: "Joe's Sloppy Fries", detail: "Bring napkins." },
            { name: "Sweet and Spicy Pickles", detail: "For people who can't pick one." },
          ],
        },
      ],
    },
    {
      as: "lit",
      id: "music",
      menu: "The music",
      on: "field",
      title: "Loud, but underneath",
      text: "Most shows fall on Friday and Saturday nights. Playing one floor below the sidewalk, a band can call itself underground and mean it.",
      picture: {
        name: "bay",
        alt: "Tinted postcard of people strolling a tree lined street beside a river",
        caption: "Bay Street and the Savannah, an old postcard",
      },
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Late nights, thirteen down",
      lead: "144 8th Street. Thirteen steps under Broad and 8th, by its own count.",
      note: "Other listings give different hours. Ring (706) 724-9457 before you set out.",
    },
  ],
  ending: { as: "roof", line: "Mind the last step" },
  address: ["144 8th Street", "Augusta, GA 30901"],
  phone: { label: "(706) 724-9457", href: "tel:+17067249457" },
  sources: [
    {
      label: "Joe's Underground on Facebook",
      href: "https://www.facebook.com/JoesUndergroundAugusta/",
    },
    {
      label: "Indie on the Move",
      href: "https://www.indieonthemove.com/venues/joes-underground-cafe-augusta-georgia",
    },
    {
      label: "SinglePlatform menu",
      href: "https://places.singleplatform.com/joes-underground-cafe/menu",
    },
    {
      label: "Wikipedia on Riverwalk Augusta",
      href: "https://en.wikipedia.org/wiki/Riverwalk_Augusta",
    },
    {
      label: "Explore Southern History on the levee",
      href: "https://exploresouthernhistory.com/augustariverwalk.html",
    },
  ],
};

export default story;
