import type { Story } from "@/story/story";

const story: Story = {
  theme: "quarry",
  photos: "natural",
  opening: "window",
  name: ["Sri Surya Vamsi", "Hydraulics"],
  town: "Autonagar, Vijayawada",
  title: "Sri Surya Vamsi Hydraulics, Autonagar, Vijayawada",
  description:
    "Earthmoving spares and hydraulics on 100 Feet Road, Autonagar, Vijayawada. Press here, lift there.",
  intro: "A shop for repairs and earthmoving spare parts in Autonagar, Vijayawada.",
  action: { label: "Call the shop", href: "tel:+919440107642" },
  places: [
    "Vijayawada and the Krishna",
    "The east of the city",
    "Autonagar's grid of sheds",
    "The shop on the map",
  ],
  sections: [
    {
      as: "years",
      id: "press",
      menu: "The idea",
      on: "paper",
      title: "Press here, lift there",
      lead: "The second word on the signboard has a long service record.",
      chapters: [
        {
          year: "1653",
          title: "Pascal works it out",
          text: [
            "Push on a liquid that is shut in, and the push arrives everywhere inside, undiminished. Blaise Pascal established it, and it reached print in 1663.",
          ],
          picture: {
            name: "pascal",
            alt: "Engraved oval portrait of a long-haired man in a white collar, lettered Pascal",
            caption: "Blaise Pascal, from an engraving of 1822",
          },
        },
        {
          year: "1795",
          title: "Bramah builds a press",
          text: [
            "Joseph Bramah patented the hydraulic press in England. A small effort at one end, a large squeeze at the other. Mechanics have been grateful ever since.",
          ],
          picture: {
            name: "bramah-press",
            alt: "Engraved technical drawing of a horizontal press, with cylinders and plans in numbered figures",
            caption: "Bramah's horizontal oil press, in an engraved plate",
          },
        },
        {
          year: "1966",
          title: "Autonagar opens",
          text: [
            "Vijayawada set up an industrial estate for the motor trade on its east side. The shop's address is in it.",
          ],
        },
      ],
    },
    {
      as: "ledger",
      id: "bench",
      menu: "The trade",
      on: "deep",
      title: "For machines that dig",
      lead: "What the listings put against the name. Ring to ask about the part in your hand.",
      offers: [
        { name: "Repairs", detail: "The map files the shop as a place that mends things." },
        { name: "Earthmoving spares", detail: "For the machines that move earth about." },
        { name: "Bulldozer parts", detail: "Listed by name. The bulldozer can wait outside." },
        { name: "Clutches", detail: "Also listed. Best fitted before the slope." },
        { name: "Industrial filters", detail: "Oil likes to arrive clean." },
      ],
      picture: {
        name: "jack",
        alt: "A yellow hydraulic bottle jack seen from above on a pale surface",
        caption: "A hydraulic jack, the pocket edition of the idea",
      },
    },
    {
      as: "sheets",
      id: "work",
      menu: "At work",
      title: "Where the push ends up",
      chapters: [
        {
          title: "An arm in the air",
          text: ["A backhoe lifts, curls and digs on oil pushed through pipes. Pascal, outdoors."],
          picture: {
            name: "backhoes",
            alt: "Two yellow backhoe loaders on red earth, the nearer one working beside a leaning palm",
            caption: "Backhoe loaders in Tamil Nadu",
          },
        },
        {
          title: "A bucket off duty",
          text: ["Without the arm and the oil behind it, a bucket is a very heavy armchair."],
          picture: {
            name: "bucket",
            alt: "A large rusty excavator bucket with teeth resting on gravel beside a pale rock",
            caption: "An excavator bucket at a quarry railway in Osnabrück, Germany",
          },
        },
        {
          title: "Water first",
          text: [
            "The word hydraulics comes from the Greek for water and pipe. Vijayawada's great water work is the Prakasam Barrage on the Krishna, 1,223.5 metres long.",
          ],
          picture: {
            name: "barrage",
            alt: "A long barrage with many piers across blue water, a brown hill behind it",
            caption: "Prakasam Barrage, Vijayawada",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "A street that speaks machine",
      lead: "Surya Vamsi means the line of the sun. These neighbours, by their names, are down to earth.",
      stops: [
        "Star Weigh Bridge",
        ["Action Construction Equipment Limited", "Action Construction Equipment"],
        "Dozer World",
        ["Santhosh Kumar Engineering Turning Works", "Santhosh Kumar Turning Works"],
        ["South India Air Break Systems", "South India Air Brake Systems"],
        ["Mnm Earth Moving Spares", "MNM Earth Moving Spares"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Beside Star Kata",
      lead: "54-9-8, 100 Feet Road, Autonagar, as one directory writes it.",
      note: "The map files the shop under PSC Bose Road. Ring 94401 07642 before bringing anything heavy.",
    },
  ],
  ending: { as: "roof", line: "Lifted by a little push" },
  address: ["54-9-8, beside Star Kata, 100 Feet Road", "Autonagar, Vijayawada 520007"],
  phone: { label: "94401 07642", href: "tel:+919440107642" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12991111289" },
    {
      label: "ExportersIndia listing",
      href: "https://www.exportersindia.com/andhra-pradesh/earthmoving-machinery-parts.htm",
    },
    {
      label: "Indian Yellow Pages listing",
      href: "https://www.indianyellowpages.com/vijayawada/earthmoving-machinery-parts-in-auto-nagar-vijayawada.htm",
    },
    { label: "Wikipedia on Pascal's law", href: "https://en.wikipedia.org/wiki/Pascal%27s_law" },
    {
      label: "Wikipedia on the hydraulic press",
      href: "https://en.wikipedia.org/wiki/Hydraulic_press",
    },
    { label: "Wikipedia on hydraulics", href: "https://en.wikipedia.org/wiki/Hydraulics" },
    {
      label: "Wikipedia on Autonagar",
      href: "https://en.wikipedia.org/wiki/Jawaharlal_Nehru_Auto_Nagar_Industrial_Estate,_Vijayawada",
    },
    {
      label: "Wikipedia on Prakasam Barrage",
      href: "https://en.wikipedia.org/wiki/Prakasam_Barrage",
    },
    {
      label: "Wikipedia on the Solar dynasty",
      href: "https://en.wikipedia.org/wiki/Solar_dynasty",
    },
  ],
};

export default story;
