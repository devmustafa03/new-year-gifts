import type { Story } from "@/story/story";

const story: Story = {
  theme: "slate",
  photos: "natural",
  opening: "panel",
  name: ["Mahajan", "Medical Agencies"],
  town: "Dharamshala",
  title: "Mahajan Medical Agencies, opposite Zonal Hospital, Dharamshala",
  description:
    "A chemist and surgical supplier opposite the Zonal Hospital in Dharamshala, a town named for a rest house. What the counter keeps for those who have to stay.",
  intro: "A chemist and surgical supplier opposite the Zonal Hospital in Dharamshala.",
  action: { label: "Call the counter", href: "tel:+919418121558" },
  places: [
    "Below the Dhauladhar",
    "Dharamshala on its hillside",
    "Around the Zonal Hospital",
    "The counter's roof",
  ],
  sections: [
    {
      as: "beside",
      id: "rest",
      menu: "The town",
      on: "paper",
      title: "A town called rest house",
      lead: "A dharamshala is a shelter for pilgrims. One stood here, and the whole town took its name.",
      chapters: [
        {
          title: "Still putting people up",
          text: [
            "People come to this part of town for the Zonal Hospital, some for an hour and some for longer. The counter is across the road for both.",
          ],
          picture: {
            name: "town-at-dusk",
            alt: "Snow peaks turned pink at evening above a green hillside town",
            caption: "Evening light on the Dhauladhar above Dharamshala",
          },
        },
        {
          title: "The white range behind",
          text: [
            "Dhauladhar means the white range. The town sits in its shadow, about 1,457 metres up, where a forgotten shawl is soon remembered.",
          ],
          picture: {
            name: "white-ridge",
            alt: "Sharp snow covered peaks behind dark cedar branches, with a bird in the air",
            caption: "Snow on the Dhauladhar",
          },
        },
        {
          title: "Slate overhead",
          text: [
            "The mountains also give slate, often used for roofs in these parts. It keeps off the weather and asks for very little.",
          ],
          picture: {
            name: "slate-roofs",
            alt: "Grey slate roofs of village houses under a cloudy sky",
            caption: "Slate roofs in Naura village, Kangra district",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "ground",
      title: "Packing for a stay",
      lead: "From the shop's own listings, here is what someone with a relative on a ward might come across for.",
      offers: [
        {
          name: "Prescription medicines",
          detail: "Bring the paper. Over the counter things are kept too.",
        },
        {
          name: "Surgical supplies",
          detail: "Gloves, masks, blades, dressings and gowns, sold wholesale and retail.",
        },
        {
          name: "Diagnostic devices",
          detail: "For the readings a family ends up taking at home.",
        },
        {
          name: "Baby products and adult diapers",
          detail: "The things nobody remembers to pack.",
        },
        {
          name: "Supplements and cosmetics",
          detail: "For the part of the list that is not urgent.",
        },
      ],
      picture: {
        name: "road-down",
        alt: "A narrow road with a railing winding down a wooded hillside past bare trees",
        caption: "The road from McLeod Ganj down to Dharamshala",
      },
    },
    {
      as: "signpost",
      id: "way",
      on: "deep",
      title: "Directions for new arrivals",
      lead: "A rest house owes its guests directions. Every arrow points the true way from the door.",
      stops: [
        ["Zonal Hospital, Dharamshala", "Zonal Hospital"],
        ["District Ayurvedic Hospital, Dharamshala", "Ayurvedic Hospital"],
        ["Dharamshala Zonal Hospital Blood Bank", "Blood Bank"],
        "Tourist Information Center",
        "Museum of Kangra Art",
        ["Dharamshala ISBT Bus Stand", "Bus stand"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Opposite the hospital",
      lead: "Chilgari, Dharamshala. If you can see the Zonal Hospital, you are nearly there.",
      note: "Listings say seven days a week but disagree about closing time. Ring late in the day: 94181 21558.",
    },
  ],
  ending: { as: "roof", line: "Rest well, and get well" },
  address: ["Opposite Zonal Hospital, Chilgari", "Dharamshala, Himachal Pradesh 176215"],
  phone: { label: "94181 21558", href: "tel:+919418121558" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/8008968437" },
    {
      label: "Yappe's listing",
      href: "https://yappe.in/himachal-pradesh/dharamshala/mahajan-medical-agencies/724011",
    },
    {
      label: "The shop on IndiaMART",
      href: "https://www.indiamart.com/mahajan-medical-agencies/aboutus.html",
    },
    { label: "The shop on Facebook", href: "https://www.facebook.com/mahajanmedicalagencies/" },
    { label: "Wikipedia on Dharamshala", href: "https://en.wikipedia.org/wiki/Dharamshala" },
    { label: "Wikipedia on the Dhauladhar", href: "https://en.wikipedia.org/wiki/Dhauladhar" },
  ],
};

export default story;
