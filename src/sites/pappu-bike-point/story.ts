import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "banner",
  name: ["Pappu", "bike point"],
  town: "Wani, Yavatmal",
  title: "Pappu bike point, motorcycle repair on Yavatmal Road, Wani",
  description:
    "A motorcycle repair shop on the Yavatmal road at Wani, where cotton grows above ground, coal comes from below and bikes run between.",
  intro: "A motorcycle repair shop on the Yavatmal road in Wani.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Find the bike point", href: "#visit" },
  places: ["Wani among its fields", "The town of Wani", "Along Yavatmal Road", "The bike point"],
  sections: [
    {
      as: "sheets",
      id: "wani",
      menu: "The road",
      title: "White on top, black below",
      lead: "Wani grows cotton and digs coal. Between the two there is a lot of road.",
      chapters: [
        {
          title: "Cotton above",
          text: [
            "Cotton and soybeans are the main crops round here, and the cotton goes on to the ginning and pressing units.",
          ],
          picture: {
            name: "cotton-field",
            alt: "Cotton plants with open white bolls standing in dark soil",
            caption: "Cotton in Vidarbha",
          },
        },
        {
          title: "Coal underneath",
          text: [
            "Western Coalfields works mines around Wani, and the town gets called the Black Diamond City. The railway hauls much of it away.",
          ],
          picture: {
            name: "train-bridge",
            alt: "An electric locomotive pulling open wagons over a bridge across a river",
            caption: "A goods train on a bridge over the Wardha",
          },
        },
        {
          title: "Bikes in between",
          text: [
            "State Highway 233 comes in from Warora and goes on to Kelapur. Beside the shop the map has it in concrete, with a limit of 40.",
          ],
          picture: {
            name: "road",
            alt: "A paved road with a divider curving past fields, poles and a tall mast",
            caption: "By Bham Raja village, Yavatmal district",
          },
        },
      ],
    },
    {
      as: "spread",
      id: "bench",
      menu: "The bench",
      on: "paper",
      title: "Bring the noise with you",
      lead: "A rattle described is a guess. A rattle heard is a start.",
      picture: {
        name: "spark-plugs",
        alt: "Used and new spark plugs lying on an orange cloth",
        caption: "Spark plugs, the old beside the replacements",
      },
      offers: [
        {
          name: "Motorcycle repair",
          detail: "The work the shop is listed for. The bike need not explain itself.",
        },
        {
          name: "All seven days",
          detail: "Monday to Sunday by the map. Breakdowns do not check the calendar.",
        },
        {
          name: "Nine to eight",
          detail: "Room for the morning that will not start and the ride home that sputters.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Pushing it? Know your way",
      lead: "Arrows from the shop to places around it, each pointing the true way.",
      stops: [
        "State Bank of India",
        ["Wani bus stand", "Wani bus stand"],
        ["Government hospital wani", "Government hospital"],
        "Nana nani park",
        ["Lokmanya Tilak college", "Lokmanya Tilak College"],
        ["Water dam", "The water dam"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Roll in any day",
      lead: "On the Yavatmal road, Wani 445304.",
      note: "No telephone is listed, so the way to ask is to turn up. In a Wani summer, try the morning.",
    },
  ],
  ending: {
    as: "picture",
    line: "Ride home in one piece",
    picture: {
      name: "cotton-plate",
      alt: "Painted plate of a cotton plant with red and yellow flowers",
      caption: "A cotton plant, from a book of 1839",
    },
  },
  address: ["Yavatmal Road", "Wani, Maharashtra 445304"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13678652102" },
    { label: "The highway on the map", href: "https://www.openstreetmap.org/way/304193821" },
    { label: "Wikipedia on Wani", href: "https://en.wikipedia.org/wiki/Wani,_Yavatmal" },
  ],
};

export default story;
