import type { Story } from "@/story/story";

const story: Story = {
  theme: "spruce",
  photos: "natural",
  opening: "window",
  name: ["Cafe", "Krishnam"],
  town: "Jayanagar, Bengaluru",
  title: "Cafe Krishnam on East End Main Road, Jayanagar",
  description:
    "A cafe at East End in Jayanagar 9th Block, where a black bean and a grain of rice come round as a dosa.",
  intro: "A cafe at 128 East End Main Road, Jayanagar 9th Block, Bengaluru.",
  action: { label: "Call the cafe", href: "tel:+919741346848" },
  places: [
    "Bengaluru from above",
    "Jayanagar's grid among the trees",
    "The streets around East End",
    "The corner at 38th Cross",
  ],
  sections: [
    {
      as: "beside",
      id: "round",
      menu: "The dosa",
      on: "paper",
      title: "A round thing at East End",
      lead: "A cooking video puts ghee masala dosa at this cafe, by East End Circle. A dosa takes a night.",
      chapters: [
        {
          title: "It starts black",
          text: [
            "Dosa batter is black gram and rice. The gram comes in a black coat, which gives nothing away about the colour of breakfast.",
          ],
          picture: {
            name: "black-gram",
            alt: "A close view of many small black beans, each with a white stripe, and a few split pale ones",
            caption: "Black gram, before anything has happened to it",
          },
        },
        {
          title: "Then the rice",
          text: [
            "The two are soaked, ground and left to ferment overnight. This is the one part of the cafe trade that is done by waiting.",
          ],
          picture: {
            name: "rice",
            alt: "Coloured plate of three rice plants with roots, long leaves and heads of grain",
            caption: "Rice, from Blanco's book of Philippine plants",
          },
        },
        {
          title: "Then the ghee",
          text: [
            "Butter, heated until it turns clear and gold. On a hot griddle the batter goes round, crisps, and takes a potato filling.",
          ],
          picture: {
            name: "ghee",
            alt: "An open glass jar of golden ghee in sunlight, with its red lid beside it",
            caption: "A jar of ghee catching the sun",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "deep",
      title: "What comes round to the table",
      lead: "Two dishes seen on film, and three kitchens listed by District.",
      offers: [
        {
          name: "Ghee masala dosa",
          detail: "Crisp, folded over potato, with chutney and sambar as the custom is.",
        },
        {
          name: "Poori",
          detail: "Fluffy, says the same video. A flat bread with no yeast and big ideas.",
        },
        { name: "South Indian", detail: "The home side of the menu." },
        { name: "North Indian", detail: "For the table that cannot agree." },
        { name: "Indo-Chinese", detail: "Justdial lists the whole house as pure veg." },
      ],
    },
    {
      as: "beside",
      id: "trees",
      menu: "The trees",
      on: "paper",
      title: "Two trees with their own pins",
      lead: "The map around this corner marks more than shops. It marks a neem and a peepal.",
      chapters: [
        {
          title: "Neem, 130 metres",
          text: [
            "Listed on the map simply as Neem Tree, south-west of the door. It has not asked for a longer name.",
          ],
          picture: {
            name: "neem",
            alt: "Old coloured engraving of a neem branch with toothed leaves, small flowers and pink fruit",
            caption: "Neem, from the Hortus Malabaricus",
          },
        },
        {
          title: "Aralimara, 219 metres",
          text: ["Arali mara is the Kannada for a peepal tree. The map keeps the Kannada."],
          picture: {
            name: "peepal",
            alt: "Painted study of a large pointed green leaf on a stem with three dark round figs",
            caption: "Peepal, a print after M. A. Burnett, about 1843",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every way from East End",
      lead: "Jayanagar means Victory City. This planned quarter began in 1948. The arrows point true.",
      stops: [
        ["ME & WA College", "ME & WA College"],
        "Neem Tree",
        "Aralimara",
        ["Government High School", "High School"],
        ["Jayanagar 9th Block market", "9th Block market"],
        ["Post Office, Jayanagar 9th Block", "Post Office"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come round to 38th Cross",
      lead: "128 East End Main Road, at 38th Cross, Jayanagar 9th Block.",
      note: "Listings disagree about the hours, so ring first: 97413 46848. The map gives 76768 69139.",
    },
  ],
  ending: { as: "roof", line: "Come round again" },
  address: ["128 East End Main Road, 38th Cross", "Jayanagar 9th Block, Bengaluru 560069"],
  phone: { label: "97413 46848", href: "tel:+919741346848" },
  sources: [
    {
      label: "District's listing",
      href: "https://www.district.in/dining/bangalore/cafe-krishnam-jayanagar-bangalore",
    },
    {
      label: "Rashmi kitchen's video",
      href: "https://www.youtube.com/watch?v=0ciTzKuxV3M",
    },
    {
      label: "Justdial's pure veg list",
      href: "https://www.justdial.com/Bangalore/Pure-Veg-Restaurants-in-Jayanagar-9Th-Block/nct-10396867",
    },
    { label: "Wikipedia on dosa", href: "https://en.wikipedia.org/wiki/Dosa_(food)" },
    {
      label: "Wikipedia on Jayanagar",
      href: "https://en.wikipedia.org/wiki/Jayanagar,_Bengaluru",
    },
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/way/1313972719" },
  ],
};

export default story;
