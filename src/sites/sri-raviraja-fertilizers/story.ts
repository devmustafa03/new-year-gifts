import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  photos: "natural",
  opening: "banner",
  name: ["Sri Raviraja", "Fertilizers"],
  town: "Pebbair",
  title: "Sri Raviraja Fertilizers on the highway at Pebbair",
  description:
    "A fertiliser shop on the Highway 44 road at Pebbair, and what the three numbers on a bag mean.",
  intro: "A fertiliser shop on the highway road at Pebbair, Wanaparthy.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+918545220238" },
  places: [
    "Pebbair and its fields",
    "The town on the highway",
    "Around the shop",
    "The shop's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "sun",
      menu: "The sun",
      on: "paper",
      title: "The sun works free",
      lead: "Ravi is a word for the sun and raja is a king. It may also simply be somebody's name.",
      chapters: [
        {
          title: "Up early, no bill",
          text: [
            "A leaf takes sunlight, water and the gas in the air, and makes sugar. The king of the sky has never once asked to be paid for his share.",
          ],
          picture: {
            name: "sunrise",
            alt: "An orange sun low over green fields, with a single stalk in front",
            caption: "Sunrise at Peddamunagalachedu, Telangana",
          },
        },
        {
          title: "The rest is underground",
          text: [
            "Light is only half a meal. The plant draws the rest through its roots, and a field that has fed many crops can run short. That is where a bag comes in.",
          ],
          picture: {
            name: "saplings",
            alt: "Bright green young rice growing thickly in a field edged with palm trees",
            caption: "Young rice in Telangana",
          },
        },
      ],
    },
    {
      as: "spread",
      id: "bag",
      menu: "The bag",
      on: "field",
      title: "Three numbers on a bag",
      lead: "A label such as 18-20-10 lists nitrogen, phosphorus and potassium, as shares of the weight.",
      offers: [
        {
          name: "First: nitrogen",
          detail: "Leaves and stems. The green part of the business.",
        },
        {
          name: "Second: phosphorus",
          detail: "Roots, flowers, seeds and fruit. Counted on the bag as phosphate.",
        },
        {
          name: "Third: potassium",
          detail: "Strong stems and the moving of water. Counted on the bag as potash.",
        },
      ],
      picture: {
        name: "rice-plate",
        alt: "Old coloured botanical drawing of a rice plant with a drooping head of grain",
        caption: "Rice, from a German book of medicinal plants",
      },
    },
    {
      as: "beside",
      id: "fields",
      menu: "The fields",
      on: "paper",
      title: "What Pebbair grows",
      lead: "Water from the Jurala Project helped make this a steady rice country.",
      chapters: [
        {
          title: "Rice",
          text: [
            "The Jurala Left Canal and Mahaboopal Pond water the land here. Before that, drought had the last word.",
          ],
          picture: {
            name: "field-tree",
            alt: "A single tree standing among green fields under a pink evening sky",
            caption: "Rice fields at Peddamunagalachedu",
          },
        },
        {
          title: "Winter",
          text: ["Custard apples. Then on Saturdays the market brings bullocks, sheep and goats."],
          picture: {
            name: "custard-plate",
            alt: "Botanical plate of a custard apple whole and cut open, with leaves and seeds",
            caption: "Custard apple, Curtis's Botanical Magazine, 1831",
          },
        },
        {
          title: "Summer",
          text: ["Mangoes, sapotas and watermelons. Nobody complains about the summer then."],
          picture: {
            name: "mango-plate",
            alt: "Old painting of two mangoes on a leafy branch with blossom and a butterfly",
            caption: "Mangoes, from the Wellcome Collection",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "On the longest road",
      lead: "The map still says Old NH7 here. It is Highway 44 now, Srinagar to Kanyakumari.",
      stops: [
        ["TGSRTC Bus Station , Pebbair", "Pebbair bus station"],
        ["GOVT HOSPITAL", "Government hospital"],
        ["Sri Rangapur", "Srirangapur"],
        "Beechupally",
        ["Jurala Left Main Canal (LMC)", "Jurala Left Canal"],
        ["Wanaparthy", "Wanaparthy"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Seven days, like the sun",
      lead: "6-34, NH-44 road, Pebbair. The shop keeps slightly later hours than the sun.",
      note: "Hours are from the map listing. Ring 08545 220238 before a long drive.",
    },
  ],
  ending: {
    as: "picture",
    line: "The sun does the rest",
    picture: {
      name: "road",
      alt: "An empty highway running straight ahead under a cloudy sky, green on both sides",
      caption: "A highway at Rangapur, Wanaparthy",
    },
  },
  address: ["6-34, NH-44 road", "Pebbair, Telangana 509104"],
  phone: { label: "08545 220238", href: "tel:+918545220238" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4856687221" },
    { label: "Wikipedia on Pebbair", href: "https://en.wikipedia.org/wiki/Pebbair" },
    {
      label: "Wikipedia on bag labels",
      href: "https://en.wikipedia.org/wiki/Labeling_of_fertilizer",
    },
    { label: "Wikipedia on fertilisers", href: "https://en.wikipedia.org/wiki/Fertilizer" },
    { label: "Wikipedia on photosynthesis", href: "https://en.wikipedia.org/wiki/Photosynthesis" },
    {
      label: "Wiktionary on ravi",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B0%E0%A4%B5%E0%A4%BF",
    },
  ],
};

export default story;
