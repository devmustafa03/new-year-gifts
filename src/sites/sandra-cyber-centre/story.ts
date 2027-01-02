import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  photos: "natural",
  opening: "window",
  name: ["Sandra", "Cyber Centre"],
  town: "Painavu, Idukki",
  title: "Sandra Cyber Centre, Common Service Centre at Painavu",
  description:
    "A cyber centre and SBI Customer Service Point at Painavu, headquarters of Idukki, a district whose name means a gorge.",
  intro: "A cyber centre and SBI Customer Service Point at Painavu, in Idukki.",
  action: { label: "Call the centre", href: "tel:+914862232378" },
  places: [
    "The hills and water of Idukki",
    "Painavu among the trees",
    "Around the centre",
    "The centre's door",
  ],
  sections: [
    {
      as: "years",
      id: "district",
      menu: "The gorge",
      on: "deep",
      title: "Idukki means a narrow gap",
      lead: "The district takes its name from a word for a gorge. Big things here have gone through tight places.",
      chapters: [
        {
          year: "1972",
          title: "A district is made",
          text: ["Idukki district was formed on 26 January, and named for the gorge."],
          picture: {
            name: "reservoir",
            alt: "A broad sheet of water between dark wooded hills under heavy cloud",
            caption: "The Idukki reservoir from its north end",
          },
        },
        {
          year: "1973",
          title: "A gorge starts to fill",
          text: [
            "In February water began to gather behind an arch of concrete, 168.91 metres high, that holds the Periyar between the Kuravan and Kurathi hills.",
            "The power is made underground at Moolamattom, about 43 km away. It does not do printouts.",
          ],
          picture: {
            name: "dam-from-above",
            alt: "A pale curved dam between two bare rock hills with blue water in front",
            caption: "The Idukki arch dam and its reservoir",
          },
        },
        {
          year: "1976",
          title: "The desks arrive",
          text: [
            "In June the district offices left Kottayam for Kuyilimala, by Painavu. The name means cuckoo hill. The paperwork came anyway.",
          ],
          picture: {
            name: "painavu-road",
            alt: "A road running past low shop fronts with tall trees behind them",
            caption: "Painavu, photographed in 2012",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Where a form gets through",
      lead: "Its own map listing says two things: SBI Customer Service Point and Common Service Centre.",
      offers: [
        {
          name: "SBI service point",
          detail: "Ring to ask what can be done here before setting off with the passbook.",
        },
        {
          name: "Common Service Centre",
          detail: "A local counter for government and private services online.",
        },
        {
          name: "Aadhaar",
          detail: "It appears in a directory of service centres, under this centre's name.",
        },
        {
          name: "District applications",
          detail: "The same directory lists eDistrict and driving licences. Call first.",
        },
        { name: "Internet", detail: "Listed for customers." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Five ways from the counter",
      lead: "Each arrow points the true way from the door. Not one of these needs an application.",
      stops: [
        "State Bank of India",
        ["Government Ayurveda Dispensary, Painavu", "Ayurveda dispensary"],
        "Idukki Heritage Museum",
        ["Kendriya Vidyalaya Idukki", "Kendriya Vidyalaya"],
        ["Government Engineering College, Idukki", "Engineering college"],
      ],
    },
    {
      as: "lit",
      id: "water",
      on: "deep",
      title: "Seven kilometres to the arch",
      text: "Painavu is the district's headquarters, with the dam about seven kilometres off. Finish the form first. The water will wait, having had practice.",
      picture: {
        name: "dam-wall",
        alt: "A tall curved concrete wall closing the gap between two steep rock faces",
        caption: "The Idukki dam from below",
      },
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "ground",
      title: "The way through is here",
      lead: "Sandra Cyber Centre, Painavu, Idukki 685603.",
      note: "No hours are listed, so ring 04862 232378 before setting out.",
    },
  ],
  ending: {
    as: "picture",
    line: "And you're through",
    picture: {
      name: "viewpoint",
      alt: "Bare rounded rock and hazy ranges of hills beyond",
      caption: "From the Vaishali viewpoint, Painavu",
    },
  },
  address: ["Painavu", "Idukki, Kerala 685603"],
  phone: { label: "04862 232378", href: "tel:+914862232378" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/8347466832" },
    {
      label: "CSC directory listing",
      href: "https://cscindia.info/sandra-cyber-centre-csc-painavu/",
    },
    { label: "Idukki district's history page", href: "https://idukki.nic.in/en/history/" },
    {
      label: "Wikipedia on Idukki district",
      href: "https://en.wikipedia.org/wiki/Idukki_district",
    },
    { label: "Wikipedia on Idukki dam", href: "https://en.wikipedia.org/wiki/Idukki_Dam" },
    { label: "Wikipedia on Painavu", href: "https://en.wikipedia.org/wiki/Painavu" },
    {
      label: "Wikipedia on the civil station",
      href: "https://en.wikipedia.org/wiki/Civil_Station,_Idukki",
    },
  ],
};

export default story;
