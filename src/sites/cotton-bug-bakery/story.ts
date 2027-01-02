import type { Story } from "@/story/story";

const story: Story = {
  theme: "linen",
  photos: "natural",
  opening: "window",
  name: ["Cotton Bug", "Bakery"],
  town: "Downtown Augusta",
  title: "Cotton Bug Bakery, cakes on James Brown Boulevard in Augusta",
  description:
    "Cakes, cookies and pastries on James Brown Boulevard in Augusta, a cotton town that has a long memory for one small beetle.",
  intro: "Cakes, cookies and pastries, two doors from the Boll Weevil cafe.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call the bakery", href: "tel:+17068287470" },
  places: [
    "Augusta and the Savannah",
    "Downtown by the river",
    "The riverfront blocks",
    "James Brown Boulevard",
  ],
  sections: [
    {
      as: "years",
      id: "bug",
      menu: "The bug",
      on: "paper",
      title: "The bug that got the cotton",
      lead: "Augusta once lived on cotton. Then came a beetle a few millimeters long.",
      chapters: [
        {
          year: "1886",
          title: "Cotton gets a palace",
          text: [
            "In the late 19th century Augusta was the second largest inland cotton market in the world. Its Cotton Exchange, with a turret, still stands on Reynolds Street, a short walk from the bakery.",
          ],
          picture: {
            name: "exchange",
            alt: "A red brick building with a pointed corner turret and green roof on a wet street with a red pickup",
            caption: "The Cotton Exchange on Reynolds Street, 2017",
          },
        },
        {
          year: "1900s",
          title: "Bales in the street",
          text: [
            "An old postcard calls this a good crop. There is hardly room left to cross the road.",
          ],
          picture: {
            name: "bales",
            alt: "Tinted postcard of a wide city street filled with rows of cotton bales between brick buildings",
            caption: "“A Good Crop”, an Augusta postcard",
          },
        },
        {
          year: "1915",
          title: "Enter the weevil",
          text: [
            "The boll weevil reached Georgia. The state had planted 5.2 million acres of cotton in 1914. By 1923 it planted half that.",
          ],
          picture: {
            name: "weevil",
            alt: "Old poster headed Beat the Boll Weevil with a large drawing of a long snouted beetle",
            caption: "A Department of Agriculture poster",
          },
        },
        {
          year: "1990",
          title: "The bug takes up baking",
          text: [
            "By its own Facebook page, Cotton Bug has made the cakes for the Boll Weevil cafe since 1990. The cafe serves them in an old cotton warehouse.",
          ],
          picture: {
            name: "blossom",
            alt: "Painted postcard of a branch with open white cotton bolls, a white flower and red buds",
            caption: "“King Cotton, Augusta, Ga.”, an old postcard",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "case",
      menu: "The cakes",
      on: "field",
      title: "What the Cotton Bug turns out",
      lead: "Cakes, cookies and pastries. Three cakes people pick, and one thing with a shell of its own.",
      offers: [
        { name: "Death by Chocolate" },
        { name: "Red Velvet" },
        { name: "Carrot Cake" },
        { name: "Pecan Turtles" },
      ],
    },
    {
      as: "then",
      id: "then",
      on: "paper",
      title: "The same blocks in 1965",
      lead: "The Savannah along the top, Reynolds Street beside it, and the downtown grid below.",
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Cake runs Tuesday to Friday",
      lead: "14 James Brown Boulevard. Eight in the morning to seven, by its map listing.",
      note: "Other listings give different hours. For a whole cake, ring first on (706) 828-7470.",
    },
  ],
  ending: {
    as: "picture",
    line: "The town eats back",
    picture: {
      name: "boll",
      alt: "Close view of one open cotton boll on a dry brown stem",
      caption: "A cotton boll in Richland County, South Carolina",
    },
  },
  address: ["14 James Brown Boulevard", "Augusta, GA 30901"],
  phone: { label: "(706) 828-7470", href: "tel:+17068287470" },
  sources: [
    {
      label: "New Georgia Encyclopedia on the boll weevil",
      href: "https://www.georgiaencyclopedia.org/articles/business-economy/boll-weevil/",
    },
    { label: "Augusta Cotton Exchange", href: "https://augustacottonexchange.com/about/" },
    {
      label: "Wikipedia on the Exchange building",
      href: "https://en.wikipedia.org/wiki/Augusta_Cotton_Exchange_Building",
    },
    {
      label: "Kicks 99 on the bakery",
      href: "https://kicks99.com/2022/02/03/cotton-bug-bakery-2-7-2022/",
    },
    {
      label: "The bakery on Facebook",
      href: "https://www.facebook.com/p/Cotton-Bug-Bakery-61556549863898/",
    },
    {
      label: "The bakery on Nextdoor",
      href: "https://nextdoor.com/pages/cotton-bug-bakery-augusta-ga/",
    },
  ],
};

export default story;
