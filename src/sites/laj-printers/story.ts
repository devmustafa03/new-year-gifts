import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "window",
  name: ["Laj", "Printers"],
  town: "Kotwali Bazar, Dharamshala",
  title: "Laj Printers, printing and binding in Kotwali Bazar, Dharamshala",
  description:
    "A print shop near the bus stand in Kotwali Bazar, Dharamshala. Prayer flags are printed for the wind. This is the counter for paper you mean to keep.",
  intro: "A printing and copying shop near the bus stand in Kotwali Bazar, Dharamshala.",
  action: { label: "Call the print shop", href: "tel:+919459201741" },
  places: [
    "Dharamshala under the Dhauladhar",
    "The town on its slopes",
    "Around Kotwali Bazar",
    "The print shop's door",
  ],
  sections: [
    {
      as: "beside",
      id: "wind",
      menu: "The flags",
      on: "deep",
      title: "Some print is meant for the wind",
      lead: "Around Dharamshala, a good deal of printed matter hangs on a line between two trees.",
      chapters: [
        {
          title: "First, carve the page",
          text: [
            "Prayer flags traditionally take their words and pictures from carved wooden blocks. Printing on cloth flags is said to have reached Tibet with the monk Atisha, about a thousand years ago.",
          ],
          picture: {
            name: "woodblock",
            alt: "A long carved wooden printing block covered in rows of Tibetan script",
            caption: "A Tibetan printing block in a museum in Qinghai",
          },
        },
        {
          title: "Five colours",
          text: [
            "Blue is for sky, white for air, red for fire, green for water and yellow for earth. No colour is left over for the margin.",
          ],
          picture: {
            name: "flags-printed",
            alt: "Close view of coloured cloth flags printed with script and small figures",
            caption: "Printed flags at Dharamshala",
          },
        },
        {
          title: "Then let it go",
          text: [
            "The wind is believed to carry the goodwill of the printed mantras everywhere, for the benefit of all. No stamps, no address.",
          ],
          picture: {
            name: "flags-forest",
            alt: "Many strings of coloured flags hung between trees over a grassy slope",
            caption: "Flags strung between the trees",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "The rest you will want to keep",
      lead: "Paper that has to survive a bag, a bus ride and a queue at an office counter.",
      offers: [
        {
          name: "Offset printing",
          detail: "Also multicolour. For when one copy is nowhere near enough.",
        },
        { name: "Screen printing", detail: "Ink pushed through a screen, one colour at a time." },
        { name: "Photocopies", detail: "In colour or in black and white." },
        { name: "Spiral binding", detail: "Loose pages have ideas of their own. This ends them." },
        { name: "Lamination", detail: "For the sheet the weather is not allowed to read." },
      ],
    },
    {
      as: "lit",
      id: "hill",
      on: "deep",
      title: "Paper among the mountains",
      text: "Kotwali Bazar stands about 1,457 metres up, in the foothills of the Dhauladhar. The mountains are very fine to look at and take no care whatever of your certificates.",
      picture: {
        name: "snow-peak",
        alt: "A snow covered peak behind wooded hills, with roofs and flags in front",
        caption: "A Dhauladhar peak seen from McLeod Ganj",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the counter",
      lead: "Each one points the true way from the door, for anyone arriving with a file under one arm.",
      stops: [
        "Punjab National Bank",
        ["Museum of Kangra Art", "Kangra Art Museum"],
        ["Dharamshala ISBT Bus Stand", "Bus stand"],
        ["Dharamshala Municipal Council", "Municipal Council"],
        ["Tourist Information Center", "Tourist information"],
        ["Judical Courts Complex", "Courts"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Bring the pages here",
      lead: "Near the bus stand in Kotwali Bazar.",
      note: "Ring before a large job or a long walk. The number is 94592 01741.",
    },
  ],
  ending: { as: "roof", line: "This one is for keeping" },
  address: ["Near the bus stand, Kotwali Bazar", "Dharamshala, Himachal Pradesh 176215"],
  phone: { label: "94592 01741", href: "tel:+919459201741" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/6591680533" },
    { label: "Grotal's listing", href: "https://www.grotal.com/Dharamshala/Laj-Printers-C98/" },
    { label: "IndiaMART's listing", href: "https://www.indiamart.com/laj-printers/" },
    { label: "Wikipedia on prayer flags", href: "https://en.wikipedia.org/wiki/Prayer_flag" },
    { label: "Wikipedia on Kotwali Bazar", href: "https://en.wikipedia.org/wiki/Kotwali_Bazar" },
  ],
};

export default story;
