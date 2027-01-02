import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "banner",
  name: ["PN Info Systems"],
  town: "Kushtagi",
  title: "PN Info Systems, computer shop in Kushtagi",
  description:
    "A computer shop on Bus Stand Road, Kushtagi, about 35 km from a stone inscription at Itagi that is still readable from 1112.",
  intro: "A computer shop at 05 Bus Stand Road in Kushtagi.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Find the shop", href: "#visit" },
  places: ["Around Kushtagi", "Kushtagi town", "Around Bus Stand Road", "The shop's spot"],
  sections: [
    {
      as: "sheets",
      id: "stone",
      menu: "Stone",
      title: "Saved in stone",
      lead: "About 35 kilometres south-west, at Itagi, a message from 1112 is still on the premises.",
      chapters: [
        {
          title: "Last saved 1112",
          text: [
            "An inscription in the Mahadeva temple calls it “Emperor among Temples”. It asks for no password and no charger.",
            "The temple was built by a commander named Mahadeva. It is now looked after by the Archaeological Survey of India.",
          ],
          picture: {
            name: "temple",
            alt: "Dark stone temple with a tiered tower and an open pillared hall behind a garden path",
            caption: "The Mahadeva temple at Itagi",
          },
        },
        {
          title: "Sixty four pillars",
          text: [
            "The open hall stands on 64 of them. Twenty four run the full height and carry the main ceiling. A computer person may enjoy that both numbers divide by eight.",
          ],
          picture: {
            name: "pillars",
            alt: "Rows of turned and carved stone pillars holding up a flat stone roof",
            caption: "Pillars of the open hall at Itagi",
          },
        },
        {
          title: "Detail at full size",
          text: [
            "The middle ceiling of the open hall is carved as openwork, with foliage and creatures. Zoom in by walking closer.",
          ],
          picture: {
            name: "ceiling",
            alt: "Circular stone ceiling carved in rings of petals inside an eight sided frame",
            caption: "A carved ceiling at Itagi",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "desk",
      menu: "Laptops",
      on: "paper",
      title: "Newer machines",
      lead: "A trade listing under this name shows laptops from several makers. Ask at the shop what is in today.",
      offers: [
        {
          name: "HP laptops",
          detail: "Named on the trade listing. Fits in a bag, unlike an inscription.",
        },
        { name: "Dell laptops", detail: "Also on the listing." },
        { name: "Lenovo laptops", detail: "There too. Bring your questions." },
        {
          name: "Seven days a week",
          detail: "Ten in the morning to nine at night, by its map listing.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the shop",
      lead: "Each one points the true way from the shop's spot on the map.",
      stops: [
        "State Bank of India",
        "Axis Bank",
        "KSRTC Bus Stand",
        ["Kushtagi Government Hospital", "Government Hospital"],
        "Taluk court",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Log in at number 05",
      lead: "05 Bus Stand Road, Narasapura, Kushtagi. Every day, by its listing.",
      note: "The sure way to ask is to walk in.",
    },
  ],
  ending: { as: "roof", line: "All saved" },
  address: ["05 Bus Stand Road", "Narasapura, Karnataka 583277"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4767918922" },
    { label: "A trade listing on IndiaMART", href: "https://www.indiamart.com/pn-info-systems/" },
    {
      label: "Wikipedia on the Mahadeva temple",
      href: "https://en.wikipedia.org/wiki/Mahadeva_Temple,_Itagi",
    },
  ],
};

export default story;
