import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  photos: "natural",
  opening: "window",
  name: ["Sindoora", "Marriage Bureau"],
  town: "Balaramapuram",
  title: "Sindoora Marriage Bureau in Balaramapuram",
  description:
    "A marriage bureau in Balaramapuram, a town known for a handloom cloth that is still given to brides.",
  intro: "A marriage bureau on the road from Punnamoodu to Ayanimoodu, in Balaramapuram.",
  action: { label: "Call the bureau", href: "tel:+919497157504" },
  places: [
    "Thiruvananthapuram and the coast",
    "Towards Balaramapuram",
    "Around Vedivachankovil",
    "The bureau's door",
  ],
  sections: [
    {
      as: "beside",
      id: "cloth",
      menu: "The cloth",
      on: "paper",
      title: "This town weaves for brides",
      lead: "Balaramapuram handloom is still a customary bridal gift in these parts. The looms had a royal start.",
      chapters: [
        {
          title: "Seven families",
          text: [
            "In the reign of Balarama Varma of Travancore, 1798 to 1810, seven weaver families were brought from Tamil Nadu to weave for the royal family. The town carries the king's name.",
          ],
          picture: {
            name: "threads",
            alt: "Rows of blue, white and green threads stretched across a loom",
            caption: "Cotton threads on their way to becoming a lungi",
          },
        },
        {
          title: "Cotton and gold thread",
          text: [
            "The weavers sit at pit looms, throw the shuttle by hand and work the loom by foot. The cloth is cotton with zari, and its golden border is called kasavu.",
          ],
          picture: {
            name: "cotton",
            alt: "Line drawing of a cotton plant with a large flower, buds and lobed leaves",
            caption: "Tree cotton, drawn in a book of Indian plants",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The bureau",
      on: "deep",
      title: "Warp, meet weft",
      lead: "Cloth needs two threads that cross. A marriage bureau is in the business of the crossing.",
      offers: [
        {
          name: "Marriage bureau",
          detail: "For people and families looking for a match.",
        },
        {
          name: "One telephone number",
          detail: "94971 57504. Quicker than asking every aunt.",
        },
        {
          name: "An office to visit",
          detail: "In Balaramapuram. No hours are listed, so ring before you dress up.",
        },
      ],
    },
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "A name that looks ahead",
      lead: "Sindoora may simply be a fine name. It also calls to mind the red that a wedding puts in place.",
      chapters: [
        {
          title: "The red",
          text: [
            "Sindoor is a vermilion powder that married women wear along the parting of their hair. A bureau named for it has its eye firmly on the happy ending.",
          ],
          picture: {
            name: "sindoor",
            alt: "A stall with cones of red and orange powder, small jars and hanging strings of beads",
            caption: "Vermilion and beads on a stall in Omkareshwar",
          },
        },
        {
          title: "The lamp",
          text: [
            "The nilavilakku is the tall lamp of Kerala. This page borrows one, lit, to wish every search from this office a bright finish.",
          ],
          picture: {
            name: "lamp",
            alt: "A tall brass oil lamp with burning wicks in front of a white curtain and a red floor",
            caption: "A lit nilavilakku",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "From the desk to the hall",
      lead: "The map marks two auditoriums within 350 metres, for anyone who likes to plan ahead.",
      stops: [
        "Academy of Arts",
        "Ramya Auditorium",
        "Sree Vinayaka Auditorium",
        ["Vedivechankovil Post Office", "Post office"],
        "Punnamoodu Market",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Where the first thread starts",
      lead: "Punnamoodu to Ayanimoodu Road, Balaramapuram.",
      note: "No opening hours are listed. Ring 94971 57504 before setting out.",
    },
  ],
  ending: { as: "roof", line: "Two threads, one cloth" },
  address: ["Punnamoodu to Ayanimoodu Road", "Balaramapuram, Kerala 695501"],
  phone: { label: "94971 57504", href: "tel:+919497157504" },
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/12112580778" },
    { label: "Wikipedia on Balaramapuram", href: "https://en.wikipedia.org/wiki/Balaramapuram" },
    {
      label: "Wikipedia on the handlooms",
      href: "https://en.wikipedia.org/wiki/Balaramapuram_handlooms",
    },
    {
      label: "Wikipedia on the golden border",
      href: "https://en.wikipedia.org/wiki/Mundum_neriyathum",
    },
    { label: "Wikipedia on sindoor", href: "https://en.wikipedia.org/wiki/Sindoor" },
    {
      label: "Wikimedia Commons on the nilavilakku",
      href: "https://commons.wikimedia.org/wiki/File:Nilavilakku_Different_sizes.jpg",
    },
  ],
};

export default story;
