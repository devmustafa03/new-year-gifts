import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  photos: "natural",
  opening: "window",
  name: ["Smart Digital", "Customer Service Centre"],
  town: "Mukaloormoola, Thiruvananthapuram",
  title: "Smart Digital Customer Service Centre, Mukaloormoola",
  description:
    "An internet cafe listed on the road from Vedivachan Koil to Vellayani: its hours, its number and what lies down the road.",
  intro: "An internet cafe on the Vedivachan Koil to Vellayani road at Mukaloormoola.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the centre", href: "tel:+917994649504" },
  places: [
    "Thiruvananthapuram and the coast",
    "South of the city",
    "Mukaloormoola",
    "The centre's door",
  ],
  sections: [
    {
      as: "ledger",
      id: "form",
      menu: "The form",
      on: "paper",
      title: "One form, already filled in",
      lead: "A service centre sees plenty of blank boxes. These ones are done.",
      offers: [
        {
          name: "Name",
          detail: "Smart Digital Customer Service Centre. No initials, no short form.",
        },
        { name: "Trade", detail: "Listed on the map as an internet cafe, on the ground floor." },
        { name: "Road", detail: "Vedivachan Koil to Vellayani. It reads like a bus board." },
        { name: "Days", detail: "Monday to Saturday, 9 to 6. Sunday is left blank on purpose." },
        { name: "Telephone", detail: "79946 49504. Ring to ask if your errand can be done here." },
      ],
    },
    {
      as: "sheets",
      id: "road",
      menu: "The road",
      title: "Where the road is going",
      lead: "The second name in the address is a lake, a big one.",
      chapters: [
        {
          title: "Box one: water",
          text: [
            "Wikipedia ranks Vellayani Kayal second in size among Kerala's freshwater lakes. It is too large to attach to any email.",
          ],
          picture: {
            name: "lake",
            alt: "A wide lake under a blue sky with white clouds, green plants along the near bank",
            caption: "Vellayani Lake",
          },
        },
        {
          title: "Box two: lotus",
          text: [
            "The lake is known for its lotus blooms. The leaves are gathered too, by boat, which is one way to handle a large volume of paper.",
          ],
          picture: {
            name: "harvest",
            alt: "Two people in a long narrow boat among floating leaves, one standing with a long pole",
            caption: "Gathering from the lotus on the lake at Vellayani",
          },
        },
        {
          title: "Box three: a college",
          text: [
            "The agriculture college dates to 1955, and the lake borders its campus on three sides. Its old palace is called Lalindloch, ending in the Scots word for lake.",
          ],
          picture: {
            name: "college",
            alt: "A garden with a fountain in front of white buildings with arches and tiled roofs",
            caption: "The College of Agriculture, Vellayani",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Nearby, for the address box",
      lead: "Every arrow points the true way from the centre's door.",
      stops: [
        ["Ravi Memorial Medicals", "Ravi Medicals"],
        ["Government Model Higher Secondary School - Punnamoodu", "Punnamoodu school"],
        "Priya Hospital",
        "Punnamoodu Market",
        ["Dhanalakshmi Auditorium", "Dhanalakshmi Hall"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Submit in person",
      lead: "Vedivachan Koil to Vellayani road, Mukaloormoola.",
      note: "Bring your papers. Ring 79946 49504 first to ask what else to bring.",
    },
  ],
  ending: {
    as: "picture",
    line: "Form complete",
    picture: {
      name: "boat",
      alt: "A boat with a blue roof and passengers crossing calm water towards a bank of palms",
      caption: "A boat on Vellayani Lake",
    },
  },
  address: ["Vedivachan Koil to Vellayani Road", "Mukaloormoola, Thiruvananthapuram"],
  phone: { label: "79946 49504", href: "tel:+917994649504" },
  sources: [
    { label: "The centre's map listing", href: "https://www.openstreetmap.org/node/13042804820" },
    { label: "Wikipedia on Vellayani Lake", href: "https://en.wikipedia.org/wiki/Vellayani_Lake" },
    {
      label: "Wikipedia on the college",
      href: "https://en.wikipedia.org/wiki/College_of_Agriculture,_Vellayani",
    },
    {
      label: "Kerala Tourism on Vellayani",
      href: "https://www.keralatourism.org/kerala-article/2022/vellayani-thiruvananthapuram/1222",
    },
  ],
};

export default story;
