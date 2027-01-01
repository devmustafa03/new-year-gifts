import type { Story } from "@/story/story";

const story: Story = {
  theme: "marquee",
  photos: "natural",
  opening: "panel",
  name: ["Riddhi Siddhi", "Costumes"],
  town: "Wakad, Pune",
  title: "Riddhi Siddhi Costumes, costume hire in Wakad, Pune",
  description:
    "Traditional and fancy dress costumes on hire in Wakad, in the city where a singer in a sari became Bal Gandharva.",
  intro: "Indian traditional and fancy dress costumes on hire, in Wakad, Pune.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Closed just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919561095527" },
  places: ["Pune and its rivers", "Wakad and around", "Around Kaspate Wasti", "The costume shop"],
  sections: [
    {
      as: "years",
      id: "stage",
      menu: "The stage",
      on: "deep",
      title: "Dressing up is serious here",
      lead: "Marathi theatre has long asked people to turn into someone else by curtain time.",
      chapters: [
        {
          year: "1843",
          title: "Curtain up in Sangli",
          text: [
            "Vishnudas Bhave staged Sita Swayamvar before the ruler of Sangli. More plays followed, and a travelling troupe.",
          ],
        },
        {
          year: "1880",
          title: "The songs arrive",
          text: [
            "Annasaheb Kirloskar's musical Shakuntal gave the Marathi stage a shape of its own. Companies of singing actors followed.",
          ],
        },
        {
          year: "1905",
          title: "A young singer joins",
          text: [
            "Narayan Rajhans joined the Kirloskar company. Women were barred from that stage, so he played them: Sharada, Bhamini, Rukmini, Sindhu.",
            "Tilak heard him sing in Pune and is said to have called him Bal Gandharva. The name outlasted every costume.",
          ],
          picture: {
            name: "bal-gandharva",
            alt: "Painted portrait of Bal Gandharva in a red turban and red coat, arms folded",
            caption: "A portrait of Bal Gandharva",
          },
        },
        {
          year: "1968",
          title: "A theatre in his name",
          text: ["The Pune Corporation built the Bal Gandharva Ranga Mandir. It is still there."],
          picture: {
            name: "rang-mandir",
            alt: "The long side of a theatre building with a colourful mural, behind a garden and trees",
            caption: "Bal Gandharva Ranga Mandir, Pune",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "parts",
      menu: "The rail",
      on: "field",
      title: "Pick your part",
      lead: "Hire it, wear it, take your bow.",
      offers: [
        { name: "Fancy dress" },
        { name: "Traditional wear" },
        { name: "Ladies' lehengas" },
        { name: "Children's dress" },
      ],
    },
    {
      as: "lit",
      id: "silk",
      on: "deep",
      title: "Some cloth does the acting",
      text: "This Paithani bridal sari is from the nineteenth century and now lives in a Los Angeles museum. It is not a thing to slouch in.",
      picture: {
        name: "paithani",
        alt: "The end of an old silk sari with three woven flowering plants between narrow borders",
        caption: "A Paithani bridal sari, 19th century",
      },
    },
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "Two names that bring good things",
      lead: "Riddhi stands for prosperity and Siddhi for spiritual power. In a loved tradition, both are wives of Ganesha.",
      chapters: [
        {
          title: "Nobody came underdressed",
          text: [
            "In this print Ganesha sits between his two wives, with six attendants round them. Fine saris, pearls, nose rings and a parasol. Only the two rats came as themselves.",
          ],
          picture: {
            name: "ganesha",
            alt: "Coloured print of Ganesha on a throne under a red parasol, a wife in a sari on each knee, women with fans and garlands around them",
            caption: "Ganesha, his two wives and six attendants, Wellcome Collection",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "School is never far from here",
      lead: "The map marks schools all round the door. Somebody has to play the tree.",
      stops: [
        ["Dhaniraj school", "Dhaniraj School"],
        ["Stages Pre school", "Stages Preschool"],
        "Mount Litera School",
        "Euro School",
        ["Infant Jesus high school", "Infant Jesus High School"],
        ["कस्पटे वस्ती शाळा", "Kaspate Wasti school"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Your dressing room is shop 8",
      lead: "Sonigara Kesar road, Wakad, near Punjab National Bank.",
      note: "Sunday is the day off. For a size or a particular part, ring 95610 95527 or 88068 25278.",
    },
  ],
  ending: { as: "roof", line: "Take a bow" },
  address: ["Shop no. 8, Sonigara Kesar road", "Wakad, Pune 411057"],
  phone: { label: "95610 95527", href: "tel:+919561095527" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/9949603899" },
    {
      label: "Baner Balewadi directory",
      href: "https://banerbalewadi.com/item/riddhi-siddhi-costumes/",
    },
    {
      label: "The shop's IndiaMART list",
      href: "https://www.indiamart.com/riddhi-siddhi-costumes/products-and-services.html",
    },
    { label: "Wikipedia on Bal Gandharva", href: "https://en.wikipedia.org/wiki/Bal_Gandharva" },
    {
      label: "Wikipedia on Marathi theatre",
      href: "https://en.wikipedia.org/wiki/Marathi_theatre",
    },
    { label: "Wikipedia on Ganesha", href: "https://en.wikipedia.org/wiki/Ganesha" },
  ],
};

export default story;
