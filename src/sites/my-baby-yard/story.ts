import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  photos: "natural",
  opening: "window",
  name: ["My Baby", "Yard"],
  town: "Sector 7, Rohini, Delhi",
  title: "My Baby Yard, baby clothes in Sector 7, Rohini",
  description:
    "A clothes shop on Bhagwan Mahavir Marg in Rohini, and how far a yard goes when the person wearing it is very new.",
  intro: "A shop for baby clothes on Bhagwan Mahavir Marg, Sector 7, Rohini.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+918076769694" },
  places: ["Delhi, north and west", "Rohini", "Around Sector 7", "The shop's door"],
  sections: [
    {
      as: "years",
      id: "measure",
      menu: "The measure",
      on: "deep",
      title: "A yard goes a long way",
      lead: "A yard is 91.44 centimetres. Here it is laid beside the World Health Organization's middle girl.",
      chapters: [
        {
          year: "49 cm",
          title: "Newly arrived",
          text: [
            "At birth she is about 49 centimetres long, and the middle boy about 50. That is a little over half a yard, with plenty left over.",
            "Her first set of clothes has a name, the layette. It comes from a French word for a small box.",
          ],
          picture: {
            name: "bonnet",
            alt: "A white embroidered baby bonnet with bands of openwork and loose ties, on a wooden stand",
            caption: "A museum's baby bonnet, whitework on cotton",
          },
        },
        {
          year: "74 cm",
          title: "One year on",
          text: [
            "At twelve months she is 74 centimetres. The middle boy is nearer 76. Neither has finished the yard, though both may be trying to leave it.",
          ],
          picture: {
            name: "bootees-b",
            alt: "A small pair of cream knitted bootees with openwork ankles and thin ties, on black",
            caption: "Knitted bootees, American, 1840 to 1860",
          },
        },
        {
          year: "91 cm",
          title: "The yard is full",
          text: [
            "At about two years and seven months the middle girl stands a yard tall. The middle boy gets there a little sooner.",
            "Children in the middle are a statistician's idea. Yours will go at their own pace.",
          ],
          picture: {
            name: "bootees-a",
            alt: "A pair of cream baby shoes embroidered in green and white, tied with ribbon bows",
            caption: "Embroidered bootees, American, 1870 to 1890",
          },
        },
      ],
    },
    {
      as: "beside",
      id: "cloth",
      menu: "Yard and gaz",
      on: "paper",
      title: "In Hindi it is a gaz",
      lead: "Gaz is the everyday Hindi word for a yard, and the gaz has long been used to measure cloth.",
      chapters: [
        {
          title: "Cloth by the gaz",
          text: [
            "The word yard once meant a branch or a measuring rod. The yard you play in is a different word altogether, a cousin of garden. The shop's name can have both.",
          ],
          picture: {
            name: "bodice",
            alt: "A child's long-sleeved jacket in white cotton printed with red and purple flowers, in a display case",
            caption: "Indian cotton, 18th century, in a museum at Lorient",
          },
        },
        {
          title: "Small things, small lengths",
          text: [
            "Baby clothes are the thrifty end of tailoring. The sleeves are short, the fronts are narrow, and the wearer has no opinion on the hem.",
          ],
          picture: {
            name: "matinee-jacket",
            alt: "A pale yellow baby jacket with tied neck and small embroidered animals, beside yellow knitted bootees",
            caption: "A baby's matinee jacket, about the 1950s",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The shop",
      on: "deep",
      title: "What is in the Yard",
      lead: "The shop is on the map as a clothes shop, and its name says who for.",
      picture: {
        name: "tape-measure",
        alt: "A yellow tailor's tape measure marked in centimetres, coiled on a white surface",
        caption: "A tape measure, in centimetres",
      },
      offers: [
        { name: "Baby clothes", detail: "For people who cannot yet say what size they are." },
        { name: "Six days a week", detail: "Tuesday to Sunday, 11 in the morning to 9 at night." },
        { name: "Mondays off", detail: "Even a yard has a gate." },
        { name: "A telephone", detail: "80767 69694. Ask about a size before crossing town." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Measured from the door",
      lead: "The maternity hospital on the map is about 290 yards off. A first outfit would not have far to go.",
      stops: [
        ["MCD Maternity Government Hospital", "Maternity hospital"],
        ["Gittaratan Jindal School", "Jindal School"],
        "D10 Park",
        "Nirula's",
        ["Rohini East", "Rohini East metro"],
        "Duck Lake",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come to the Yard",
      lead: "D-12/222, Bhagwan Mahavir Marg, Sector 7, Rohini.",
      note: "Hours are as the map lists them. The number is 80767 69694, and Monday is the day off.",
    },
  ],
  ending: {
    as: "picture",
    line: "Still plenty of yard left",
    picture: {
      name: "bootees-c",
      alt: "A pair of white lace-knit baby bootees with long ribbon ties, on black",
      caption: "Bootees, American, about 1870",
    },
  },
  address: ["D-12/222 Bhagwan Mahavir Marg", "Sector 7, Rohini, Delhi 110085"],
  phone: { label: "80767 69694", href: "tel:+918076769694" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13673885101" },
    {
      label: "World Health Organization growth tables",
      href: "https://www.who.int/tools/child-growth-standards/standards/length-height-for-age",
    },
    { label: "Wikipedia on the yard", href: "https://en.wikipedia.org/wiki/Yard" },
    { label: "Wikipedia on the gaz", href: "https://en.wikipedia.org/wiki/Gaz_(unit)" },
    { label: "Wikipedia on the layette", href: "https://en.wikipedia.org/wiki/Layette" },
  ],
};

export default story;
