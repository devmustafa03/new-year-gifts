import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "panel",
  name: ["Sree Saras", "Associates"],
  town: "Chavadimukku",
  title: "Sree Saras Associates, supermarket at Chavadimukku",
  description:
    "A supermarket on Kulathoor Road at Chavadimukku, Thiruvananthapuram, among hostels and eating places. Its map listing says it delivers.",
  intro: "A supermarket on Kulathoor Road at Chavadimukku in Thiruvananthapuram.",
  action: { label: "Call the shop", href: "tel:+919995511107" },
  places: [
    "Thiruvananthapuram and the sea",
    "The northern side of the city",
    "Chavadimukku and the campus",
    "The shop's door",
  ],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "A lake is in the name",
      lead: "Saras may be chosen for many reasons. In Sanskrit the word means a pond or a lake.",
      chapters: [
        {
          title: "The water",
          text: [
            "A saras is a sheet of water. This one is the Haimavathy pond at Karyavattom, lent to the page for the afternoon.",
          ],
          picture: {
            name: "pond",
            alt: "A shallow greenish pond with bare branches at its edge and tall trees behind",
            caption: "Haimavathy pond, Karyavattom campus",
          },
        },
        {
          title: "The bird",
          text: [
            "The sarus crane takes its name from sarasa, the lake bird. It is the tallest of the flying birds, up to 1.8 metres, and would manage any top shelf.",
          ],
          picture: {
            name: "sarus",
            alt: "Two grey cranes with red heads standing in shallow water among grass",
            caption: "Sarus cranes in a wetland in Uttar Pradesh",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The shop",
      on: "deep",
      title: "Shelves that also travel",
      lead: "A supermarket by its map listing, which adds that it delivers. So the corner comes to you as well.",
      offers: [
        {
          name: "Supermarket",
          detail: "On Kulathoor Road, for the list in your pocket.",
        },
        {
          name: "Delivery",
          detail: "Ring to ask how far it goes. Heavy things first.",
        },
        {
          name: "Two numbers",
          detail: "99955 11107 and 99955 11108. If one is busy, there is the other.",
        },
      ],
    },
    {
      as: "beside",
      id: "corner",
      menu: "The corner",
      on: "paper",
      title: "The corner with a shelter",
      lead: "Chavadi is an office or a public shelter, and mukku is a corner. People were expected here.",
      chapters: [
        {
          title: "Still arriving",
          text: [
            "The map marks 16 hostels within 350 metres and 25 places to eat. The College of Engineering, founded in 1939, has its campus close by.",
            "That is a lot of appetite for one corner.",
          ],
          picture: {
            name: "college",
            alt: "A tall building lettered College of Engineering, with an arch at its door, behind trees",
            caption: "The College of Engineering, Trivandrum",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the counter",
      lead: "Each one points the true way from the door.",
      stops: [
        "Kasims Sarbath",
        ["Chilanka", "Chilanka dance school"],
        "Puliyoorkodu Temple",
        ["CET canteen", "College canteen"],
        ["India Post", "Post office"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Stop at the mukku",
      lead: "Kulathoor Road, Chavadimukku, Thiruvananthapuram.",
      note: "No opening hours are listed. Ring 99955 11107 or 99955 11108 before setting out.",
    },
  ],
  ending: { as: "roof", line: "People still stop here" },
  address: ["Kulathoor Road, Chavadimukku", "Thiruvananthapuram, Kerala 695016"],
  phone: { label: "99955 11107", href: "tel:+919995511107" },
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/13991981277" },
    {
      label: "Wiktionary on saras",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B8%E0%A4%B0%E0%A4%B8%E0%A5%8D",
    },
    { label: "Wikipedia on the sarus crane", href: "https://en.wikipedia.org/wiki/Sarus_crane" },
    {
      label: "Wiktionary on chavadi",
      href: "https://en.wiktionary.org/wiki/%E0%B4%9A%E0%B4%BE%E0%B4%B5%E0%B4%9F%E0%B4%BF",
    },
    {
      label: "Wiktionary on mukku",
      href: "https://en.wiktionary.org/wiki/%E0%B4%AE%E0%B5%81%E0%B4%95%E0%B5%8D%E0%B4%95%E0%B5%8D",
    },
    {
      label: "Wikipedia on the College of Engineering",
      href: "https://en.wikipedia.org/wiki/College_of_Engineering,_Trivandrum",
    },
  ],
};

export default story;
