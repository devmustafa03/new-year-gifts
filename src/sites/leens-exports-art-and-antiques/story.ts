import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "window",
  name: ["Leen's", "Exports"],
  town: "Jew Town, Kochi",
  title: "Leen's Exports, art and antiques on Jew Town Road, Kochi",
  description:
    "An art and antiques shop on Jew Town Road, Mattancherry, established in 1989, down the street from a clock that counts in three kinds of numerals.",
  intro: "Art and antiques on Jew Town Road in Mattancherry, Kochi, since 1989.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now. By its map listing it opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919847011901" },
  places: [
    "Kochi and its backwaters",
    "Fort Kochi and Willingdon Island",
    "Mattancherry by the water",
    "The shop on Jew Town Road",
  ],
  sections: [
    {
      as: "sheets",
      id: "clock",
      menu: "The clock",
      title: "Time comes in three scripts here",
      lead: "A short walk from the shop stands a clock tower that could not settle on one way to count.",
      chapters: [
        {
          title: "Paid for in 1760",
          text: [
            "The merchant Ezekiel Rahabi paid for the synagogue's clock tower. Some put it a year later. The Roman face sides with 1760.",
          ],
          picture: {
            name: "clock-face",
            alt: "A weathered clock face with Roman numerals and the figures 17 and 60 in its lower corners",
            caption: "The Roman face of the synagogue clock",
          },
        },
        {
          title: "A face for each neighbour",
          text: [
            "Hebrew numerals look to the synagogue, Roman to the street and old Malayalam to the palace. The harbour side is blank today. Boats, it seems, can manage.",
          ],
          picture: {
            name: "clock-tower",
            alt: "A white clock tower with a tiled roof at the end of a narrow lane, pink flowers to one side",
            caption: "The clock tower of the Paradesi Synagogue",
          },
        },
      ],
    },
    {
      as: "years",
      id: "years",
      menu: "The years",
      on: "paper",
      title: "Old is relative on this road",
      lead: "Anything calling itself antique here has serious neighbours to measure up to.",
      chapters: [
        {
          year: "1568",
          title: "The synagogue goes up",
          text: [
            "The Paradesi Synagogue gave the quarter its landmark. Its floor came to hold hundreds of hand painted Chinese tiles, each one different.",
          ],
        },
        {
          year: "1760",
          title: "The clock follows",
          text: ["The tower arrives, and the street has been checking the time ever since."],
        },
        {
          year: "1989",
          title: "Leen's is established",
          text: [
            "The shop dates from this year, at 6/92 Jew Town Road. By the neighbours' standards, brand new.",
          ],
        },
        {
          year: "2013",
          title: "First door, straight in",
          text: [
            "A visitor wrote on the blog What's Ur Home Story: “We hopped into the first store we saw, Leen's Exports.”",
          ],
          picture: {
            name: "carved-gable",
            alt: "A carved wooden gable set in a yellow wall below blue shutters",
            caption: "A carved gable in Jew Town",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "shop",
      menu: "The shop",
      on: "field",
      title: "Old things, and help for them",
      lead: "What the shop is listed for, in its trade directory entries.",
      offers: [
        {
          name: "Antiques",
          detail: "The word on the listing. Ask what has a story and what merely looks it.",
        },
        {
          name: "Restoration",
          detail: "For antiques that have had a long century and would like another.",
        },
        { name: "Old furniture", detail: "Wooden pieces, sofas and chairs among them." },
        { name: "Art objects", detail: "Listed alongside decorative arts and curious arts." },
        { name: "Collectibles", detail: "For anyone who came in only to look." },
      ],
      picture: {
        name: "blue-door",
        alt: "An old blue double door with a red bar across it, set in a white wall",
        caption: "A blue door in Kochi",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from 6/92",
      lead: "The map puts the synagogue about a hundred metres away. The water is closer.",
      stops: [
        ["Mattancherry Paradesi Synagogue", "Paradesi Synagogue"],
        "Dutch Palace",
        ["Mattanchery Ernakulam jetty", "Ernakulam jetty"],
        ["Mattancherry Water Metro Station", "Water Metro"],
        "Police Museum",
        "Temple Pond",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Take your time, then take the road",
      lead: "6/92 Jew Town Road, Mattancherry. Nine to six every day, by the map listing.",
      note: "Other listings give other hours. Ring +91 98470 11901 before a special trip.",
    },
  ],
  ending: {
    as: "picture",
    line: "Some things keep",
    picture: {
      name: "old-door",
      alt: "A closed wooden door with peeling paint and a lamp above it, in a worn yellow wall",
      caption: "An old door in Jew Town",
    },
  },
  address: ["6/92 Jew Town Road", "Mattancherry, Kochi 682002"],
  phone: { label: "+91 98470 11901", href: "tel:+919847011901" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4708388193" },
    { label: "TradeIndia listing", href: "https://www.tradeindia.com/leens-exports-7103212/" },
    {
      label: "ExportersIndia listing",
      href: "https://www.exportersindia.com/leensexports-3760237/",
    },
    {
      label: "What's Ur Home Story on Jew Street",
      href: "https://www.whatsurhomestory.com/antiquing-in-fort-cochin-jew-street/",
    },
    {
      label: "Wikipedia on the Paradesi Synagogue",
      href: "https://en.wikipedia.org/wiki/Paradesi_Synagogue",
    },
    {
      label: "Cats of Kochi on the clock tower",
      href: "https://catsofkochi.com/the-paradesi-synagogue-450-years-of-spice-prayer-and-hand-painted-tiles-in-mattancherry/",
    },
  ],
};

export default story;
