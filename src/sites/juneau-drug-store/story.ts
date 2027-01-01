import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  opening: "sill",
  name: ["Juneau", "Drug"],
  town: "Front Street, Juneau",
  title: "Juneau Drug, Front Street, Juneau",
  description:
    "A full-service pharmacy under a gilded ceiling in Juneau's Valentine Building, at Front and Seward Streets.",
  intro: "A full-service pharmacy at Front and Seward, under a ceiling trimmed with gold.",
  light: {
    open: "The store is open until {until}, {left} from now.",
    closed: "The store is dark. It opens {when} at {opens}.",
  },
  action: { label: "Plan a visit", href: "#visit" },
  places: ["Gastineau Channel", "Juneau, under its mountain", "Downtown", "Front Street at Seward"],
  sections: [
    {
      as: "years",
      id: "ceiling",
      menu: "The ceiling",
      on: "paper",
      title: "Come in and look up",
      lead: "The best thing in the shop isn't on a shelf. For years nobody could see it.",
      chapters: [
        {
          year: "1886",
          title: "A jeweler comes to camp",
          text: [
            "Emery Valentine reached Juneau when it was a young mining camp, and opened a shop that dealt in gold and jewelry. He went on to help found the fire department and to serve six terms as mayor.",
          ],
          picture: {
            name: "front-street-1909",
            alt: "Wooden shopfronts and awnings on both sides of Front Street, with a snowy peak at the end",
            caption: "Front Street in 1909",
          },
        },
        {
          year: "1913",
          title: "The building turns the corner",
          text: [
            "He built in two goes. The first part went up on Seward Street by 1904. Nine years later he carried it around to Front Street, three stories of it, and that is the corner the pharmacy stands on.",
          ],
          picture: {
            name: "valentine-building",
            alt: "The red and cream Valentine Building, three stories high, on its street corner",
            caption: "The Valentine Building",
          },
        },
        {
          year: "1982",
          title: "An engineer gives two choices",
          text: [
            "By now the foundation, the walls and the roof were failing. The report was blunt. Use the building “without repair until it is untenable”, or rebuild it “using as much of the original material as possible”.",
          ],
        },
        {
          year: "1983",
          title: "The gold was there all along",
          text: [
            "Tom and Gail Findley picked the second choice. The work took nine months. Behind the drop ceiling was another one, coffered, with gilded molding, and they kept it.",
            "Two years later the building was on the National Register of Historic Places.",
          ],
        },
      ],
    },
    {
      as: "spread",
      id: "shop",
      menu: "The shop",
      title: "What you came in for",
      lead: "And what you remembered once you were inside.",
      picture: {
        name: "clock-in-snow",
        alt: "The street clock on Front Street on a snowy night, with shop lights behind it",
        caption: "Front Street after snow",
      },
      offers: [
        {
          name: "Prescriptions",
          detail: "A full-service pharmacy, with its own counter and its own hours.",
        },
        {
          name: "What you forgot to pack",
          detail: "Travel essentials, for whatever is still on the bathroom shelf at home.",
        },
        { name: "Something from Alaska", detail: "Souvenirs, hats, and snacks for the walk back." },
      ],
    },
    {
      as: "then",
      id: "tide",
      title: "High tide stopped here",
      lead: "Front Street was once the shoreline. Much of downtown stands on ground that was added.",
    },
    {
      as: "map",
      id: "visit",
      menu: "Hours",
      title: "On the corner of Seward",
      note: "Travel Juneau lists shorter hours for the store, so call ahead before a special trip. The pharmacy counter is open Monday to Friday, 10 am to 6 pm.",
    },
  ],
  ending: {
    as: "picture",
    line: "On your way out, look up",
    picture: {
      name: "mount-juneau",
      alt: "Snow and cloud on the mountain above the red and cream buildings of downtown Juneau",
    },
  },
  address: ["202 Front Street", "Juneau, AK 99801"],
  phone: { label: "(907) 586-1233", href: "tel:+19075861233" },
  sources: [
    {
      label: "Juneau Empire",
      href: "https://www.juneauempire.com/life/rooted-in-community-the-historic-valentine-building-and-the-findley-family/",
    },
    {
      label: "Travel Juneau",
      href: "https://www.traveljuneau.com/listing/juneau-drug-co-inc/43244/",
    },
    {
      label: "Wikipedia",
      href: "https://en.wikipedia.org/wiki/Valentine_Building_(Juneau,_Alaska)",
    },
    { label: "Historical Marker Database", href: "https://www.hmdb.org/m.asp?m=257941" },
  ],
};

export default story;
