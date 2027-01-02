import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "banner",
  name: ["Sri Sai Siva", "Cell Point"],
  town: "Vaddeswaram",
  title: "Sri Sai Siva Cell Point, mobile phones in Vaddeswaram",
  description:
    "A mobile phone shop on the main road at Vaddeswaram, and the honeycomb that put the cell in cell phone.",
  intro: "A mobile phone shop on the main road at Vaddeswaram, near Vijayawada.",
  action: { label: "Call the shop", href: "tel:+918187813943" },
  places: ["Vijayawada and the Krishna", "South of the river", "Vaddeswaram", "The shop's door"],
  sections: [
    {
      as: "beside",
      id: "cell",
      menu: "The cell",
      on: "paper",
      title: "Why it is called a cell",
      lead: "The map gets cut into patches called cells. A phone talks to the station serving its patch.",
      chapters: [
        {
          title: "1947, a proposal",
          text: [
            "Douglas Ring and W. Rae Young of Bell Labs proposed six sided cells. They had telephones in cars in mind. Pockets had to wait.",
          ],
          picture: {
            name: "telephone",
            alt: "A pale grey rotary dial telephone with a coiled cord",
            caption: "A telephone of 1966, still firmly on its wire",
          },
        },
        {
          title: "Why six sides",
          text: [
            "Hexagons cover flat ground in equal pieces with the least total edge. Varro noted the idea in 36 BC. Thomas Hales proved it in 1999.",
          ],
          picture: {
            name: "comb-close",
            alt: "A close view of golden honeycomb made of six sided cells",
            caption: "Honeycomb, seen close",
          },
        },
        {
          title: "Bees got there first",
          text: [
            "No bee filed any paperwork, which was lucky for Bell Labs. Far apart cells can also share a frequency, and no bee minds that.",
          ],
          picture: {
            name: "bee",
            alt: "A honeybee with yellow pollen on its legs, standing on a reddish brown surface",
            caption: "A bee in Jodhpur",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "The point in Cell Point",
      lead: "A network is all area. Somebody still has to be a place you can walk to.",
      offers: [
        { name: "Mobile phones", detail: "The trade the map lists this shop under." },
        {
          name: "A counter",
          detail: "On the main road, where a problem can be shown, not described.",
        },
        { name: "A number", detail: "81878 13943. Ring it from a phone that still works." },
        { name: "A short walk", detail: "The map marks hostel after hostel within 400 metres." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Your corner of the honeycomb",
      lead: "Vaddeswaram has KL University, and hostels all round. Each arrow points the true way.",
      stops: [
        ["Ayyappa Boys Hostel", "Ayyappa hostel"],
        "Community hall",
        ["Howrah - Chennai Main Line", "Howrah to Chennai line"],
        ["Zilla Parishath High School", "High school"],
        ["Lord Balaji Temple Vaddeswaram", "Lord Balaji Temple"],
        "Kolanukonda",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Find the dot in the cell",
      lead: "Vaddeswaram main road, 522002. No signal needed to walk there.",
      note: "The map gives no opening hours, so ring 81878 13943 before setting out.",
    },
  ],
  ending: {
    as: "picture",
    line: "Stay in range",
    picture: {
      name: "canal",
      alt: "A wide canal with small boats, green banks and a dark grey sky",
      caption: "The Buckingham Canal at Vaddeswaram",
    },
  },
  address: ["Vaddeswaram Main Road", "Vaddeswaram, Andhra Pradesh 522002"],
  phone: { label: "81878 13943", href: "tel:+918187813943" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/5640977530" },
    {
      label: "Wikipedia on the history of mobile phones",
      href: "https://en.wikipedia.org/wiki/History_of_mobile_phones",
    },
    {
      label: "Wikipedia on cellular networks",
      href: "https://en.wikipedia.org/wiki/Cellular_network",
    },
    {
      label: "Wikipedia on the honeycomb conjecture",
      href: "https://en.wikipedia.org/wiki/Honeycomb_conjecture",
    },
    { label: "Wikipedia on Vaddeswaram", href: "https://en.wikipedia.org/wiki/Vaddeswaram" },
  ],
};

export default story;
