import type { Story } from "@/story/story";

const story: Story = {
  theme: "slate",
  photos: "natural",
  opening: "window",
  name: ["Roy Infosys", "& Company"],
  town: "Islampur, Uttar Dinajpur",
  title: "Roy Infosys & Company, computers on Hospital Para Road, Islampur",
  description:
    "A computer shop on Hospital Para Road, Islampur, a town near the neck of India's map, where bottlenecks are a familiar shape.",
  intro: "A computer shop on Hospital Para Road in Islampur, Uttar Dinajpur.",
  action: { label: "Call the shop", href: "tel:+919475557848" },
  places: [
    "Islampur and the country round it",
    "The town of Islampur",
    "Around Hospital Para",
    "By the shop door",
  ],
  sections: [
    {
      as: "beside",
      id: "neck",
      menu: "The neck",
      on: "paper",
      title: "Good town for a bottleneck",
      lead: "India's map pinches in up here, to reach the northeast. Computers have a word for a pinch like that.",
      chapters: [
        {
          title: "The narrow part",
          text: [
            "The strip of land that leads to the northeast is some 20 kilometres wide at its tightest. Islampur's railway runs up it to Siliguri.",
          ],
          picture: {
            name: "tracks",
            alt: "Railway lines running straight into the distance beside station platforms",
            caption: "Aluabari Road Junction, Islampur's station",
          },
        },
        {
          title: "The word for it",
          text: [
            "In engineering a bottleneck is the one part that holds back everything else. It is named after the neck of a bottle.",
            "A quick computer with one slow part is a slow computer.",
          ],
          picture: {
            name: "soda",
            alt: "Rows of green glass soda bottles with pinched necks",
            caption: "Codd-neck soda bottles",
          },
        },
        {
          title: "Push the marble",
          text: [
            "Hiram Codd patented this bottle in 1872. A marble seals the fizz in. Push it down and the drink gets moving.",
          ],
          picture: {
            name: "necks",
            alt: "Two clear glass bottle necks at a window, one with a blue marble inside",
            caption: "Codd bottles and a marble",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "parts",
      menu: "The parts",
      on: "deep",
      title: "Which part is your marble?",
      lead: "From the shop's IndiaMART listing, a few things that can go in, around or beside a computer.",
      offers: [
        {
          name: "Processors",
          detail: "Core i7 among them. For when the thinking is the slow bit.",
        },
        { name: "RAM", detail: "Desk space for a computer. Nobody works well on a crowded desk." },
        {
          name: "Desktops and laptops",
          detail: "For when the honest answer is the whole machine.",
        },
        { name: "Routers", detail: "The neck that everything from outside comes through." },
        {
          name: "Business forms",
          detail: "Printing of forms and letter pads too. Paper never buffers.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "No bottleneck finding it",
      lead: "Arrows from Hospital Para Road, each pointing the true way from the door.",
      stops: [
        ["Raja Ram Mohan Roy Children’s Academy", "Children's Academy"],
        ["Islampur Sub-Divisional Hospital", "Subdivisional Hospital"],
        ["Public Hall", "Public Hall"],
        "Islampur Girls High School",
        ["Islampur Court Post Office", "Court Post Office"],
        "Islampur Police Station",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Come through",
      lead: "Hospital Para Road, Islampur, near the Raja Ram Mohan Roy Children's Academy.",
      note: "Opening hours are not listed. Ring 94755 57848 before setting out.",
    },
  ],
  ending: { as: "roof", line: "Let it flow" },
  address: ["Hospital Para Road", "Islampur, West Bengal 733202"],
  phone: { label: "94755 57848", href: "tel:+919475557848" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/9828521127" },
    {
      label: "The shop on IndiaMART",
      href: "https://www.indiamart.com/roy-infosys-company/",
    },
    { label: "Wikipedia on the corridor", href: "https://en.wikipedia.org/wiki/Siliguri_Corridor" },
    {
      label: "Wikipedia on Islampur",
      href: "https://en.wikipedia.org/wiki/Islampur,_Uttar_Dinajpur",
    },
    {
      label: "Wikipedia on bottlenecks",
      href: "https://en.wikipedia.org/wiki/Bottleneck_(engineering)",
    },
    {
      label: "Wikipedia on the Codd bottle",
      href: "https://en.wikipedia.org/wiki/Codd-neck_bottle",
    },
  ],
};

export default story;
