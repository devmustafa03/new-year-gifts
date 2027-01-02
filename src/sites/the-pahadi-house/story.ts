import type { Story } from "@/story/story";

const story: Story = {
  theme: "slate",
  photos: "natural",
  opening: "sill",
  name: ["The Pahadi", "House"],
  town: "Mussoorie Road, Dehradun",
  title: "The Pahadi House, restaurant on Mussoorie Road, Dehradun",
  description:
    "The Pahadi House serves Pahadi food on Mussoorie Road, Dehradun. Pahadi means of the hills, and this page is built like a hill house.",
  intro: "A restaurant serving Pahadi food on Mussoorie Road, Dehradun, near DIT University.",
  action: { label: "Call the house", href: "tel:+918126044314" },
  places: [
    "Dehradun and the hills",
    "The valley's northern edge",
    "Mussoorie Road",
    "The house's door",
  ],
  sections: [
    {
      as: "ledger",
      id: "house",
      menu: "The house",
      on: "paper",
      title: "First, build a hill house",
      lead: "In Uttarkashi district, the old Koti Banal style stacked wood and stone several floors high.",
      offers: [
        { name: "A stone platform", detail: "Two to four metres of it, so the weight sits low." },
        { name: "Wood, stone, wood", detail: "Logs and dressed stone, laid turn and turn about." },
        {
          name: "One small door",
          detail: "Small openings help in an earthquake. Duck on the way in.",
        },
        { name: "A slate roof", detail: "The old ones have sat through centuries of earthquakes." },
      ],
      picture: {
        name: "ransi-house",
        alt: "An old green three storey house with wooden balconies, straw stacked below",
        caption: "A home in Ransi village, Garhwal",
      },
    },
    {
      as: "poster",
      id: "floors",
      menu: "The floors",
      on: "field",
      title: "Every floor gets its own word",
      lead: "Garhwali names them from the ground up: first kholi, and at the top of four, baraur.",
      offers: [{ name: "Baraur" }, { name: "Baund" }, { name: "Manjua" }, { name: "Kholi" }],
    },
    {
      as: "sheets",
      id: "hills",
      on: "deep",
      title: "Pahadi means of the hills",
      lead: "It is the word for anything of the mountains, and for the people who live in them.",
      chapters: [
        {
          title: "Steps cut for fields",
          text: [
            "Where there is no flat ground, a village makes its own, one terrace under the next.",
          ],
          picture: {
            name: "village",
            alt: "Houses along a ridge above curving terraced fields, seen from above",
            caption: "A hill village and its terraces in Uttarakhand",
          },
        },
        {
          title: "A grain with fingers",
          text: ["Finger millet is mandua in these hills, where it is made into roti."],
          picture: {
            name: "mandua",
            alt: "Ripening heads of finger millet, spread like fingers, among green leaves",
            caption: "Finger millet, Eleusine coracana",
          },
        },
        {
          title: "And up goes the road",
          text: [
            "The first car got up to Mussoorie in 1920. People have been driving up there ever since.",
          ],
          picture: {
            name: "peaks",
            alt: "Dark trees below a blue mountain ridge wrapped in cloud",
            caption: "The Mussoorie hills, seen from Dehradun",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "paper",
      title: "What the house is known for",
      lead: "Dishes that diners name in their reviews. Listings put a meal for two at about ₹500.",
      offers: [
        { name: "Pahadi thali", detail: "The hills, all on one plate." },
        { name: "Pahadi chicken", detail: "The chicken takes the name of the hills too." },
        { name: "Parathas and chai", detail: "The pair that one diner calls a must." },
        { name: "Afghani momos", detail: "Not from these hills. Welcome anyway." },
        { name: "Spring roll dosa", detail: "From no hills at all. Reviewers bring it up." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Who lives around the house",
      lead: "Each arrow points the true way from the door. A good share of the neighbours are students.",
      stops: [
        ["IMS Unison Unversity", "IMS Unison University"],
        "DIT University",
        "Kala Gad",
        "Union World School",
        ["Civil Services Institute (CSI)", "Civil Services Institute"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "The door is on Mussoorie Road",
      lead: "Near DIT University, Dehradun 248009.",
      note: "Listings disagree about the hours. Ring 81260 44314 before setting out.",
    },
  ],
  ending: { as: "roof", line: "Come in under the roof" },
  address: ["Mussoorie Road, near DIT University", "Dehradun, Uttarakhand 248009"],
  phone: { label: "81260 44314", href: "tel:+918126044314" },
  sources: [
    { label: "The restaurant's map listing", href: "https://www.openstreetmap.org/way/996858739" },
    {
      label: "District listing",
      href: "https://www.district.in/dining/dehradun/the-pahadi-house-rajpur",
    },
    {
      label: "Wanderlog reviews",
      href: "https://wanderlog.com/place/details/7624586/the-pahadi-house",
    },
    {
      label: "Rautela and Joshi on Koti Banal, Current Science",
      href: "https://cdnbbsr.s3waas.gov.in/s34a06d868d044c50af0cf9bc82d2fc19f/uploads/2025/08/202508052064607262.pdf",
    },
    {
      label: "Wiktionary on pahadi",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AA%E0%A4%B9%E0%A4%BE%E0%A4%A1%E0%A4%BC%E0%A5%80",
    },
    { label: "Wikipedia on Kumaoni food", href: "https://en.wikipedia.org/wiki/Kumauni_cuisine" },
    {
      label: "The Tribune on the Mussoorie road",
      href: "https://www.tribuneindia.com/2009/20090307/dplus.htm",
    },
  ],
};

export default story;
