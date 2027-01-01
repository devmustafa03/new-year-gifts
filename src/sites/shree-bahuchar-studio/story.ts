import type { Story } from "@/story/story";

const story: Story = {
  theme: "slate",
  photos: "natural",
  opening: "window",
  name: ["Shree Bahuchar", "Studio"],
  town: "South Bopal, Ahmedabad",
  title: "Shree Bahuchar Studio, photography and classes in South Bopal",
  description:
    "A photo studio at SOBO Centre, South Bopal, listed as teaching photography since 2006, and places nearby to practise.",
  intro: "A photo studio at SOBO Centre in South Bopal, Ahmedabad, that also teaches photography.",
  action: { label: "Call the studio", href: "tel:+919601257559" },
  places: ["Ahmedabad", "The western edge of the city", "South Bopal", "The studio's door"],
  sections: [
    {
      as: "ledger",
      id: "classes",
      menu: "Classes",
      on: "paper",
      title: "You can press the button too",
      lead: "Most studios keep the good side of the camera to themselves. This one is listed as teaching it, since 2006.",
      picture: {
        name: "box-camera",
        alt: "A plain black box camera seen from the front, with two small viewfinders",
        caption: "A box camera. One button, and still people miss",
      },
      offers: [
        { name: "Basics", detail: "Where every thumb over the lens begins its recovery." },
        { name: "Product", detail: "The only sitter that never blinks." },
        { name: "Landscape", detail: "The sitter holds still. The clouds do not." },
        { name: "Fashion", detail: "Clothes, and somebody willing to stand in them." },
        { name: "Wildlife", detail: "The sitter has not agreed to anything." },
        { name: "Candid", detail: "The art of not saying smile." },
      ],
    },
    {
      as: "sheets",
      id: "practice",
      menu: "Homework",
      on: "deep",
      title: "Homework, out of doors",
      lead: "Three places to point a camera once class is over.",
      chapters: [
        {
          title: "Wildlife",
          text: [
            "Nal Sarovar Bird Sanctuary has flamingos. They stand about very well and leave without notice.",
          ],
          picture: {
            name: "flamingos",
            alt: "Flamingos over and on the shallow water of a wetland",
            caption: "Flamingos at Nal Sarovar Bird Sanctuary",
          },
        },
        {
          title: "Landscape",
          text: [
            "At Thol Lake the water is still enough to give you every bird twice. Take the credit for both.",
          ],
          picture: {
            name: "thol-lake",
            alt: "A white wading bird standing in dark still water below trees",
            caption: "A white wader at Thol Lake",
          },
        },
        {
          title: "Architecture",
          text: [
            "Thomas Biggs photographed the colonnades of Sarkhej Roza in 1865. Stone is a patient sitter, so compare notes.",
          ],
          picture: {
            name: "sarkhej-1865",
            alt: "Old photograph of a stone porch with rows of carved columns",
            caption: "Sarkhej Roza, photographed by Thomas Biggs in 1865",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Frame it from SOBO Centre",
      lead: "Arrows point the true way. Bahuchara Mata, whose name the studio shares, has her temple at Becharaji.",
      stops: [
        ["AUDA Garden South Bopal", "AUDA Garden"],
        "State Bank of India",
        "Bopal Fire Station",
        "Mumatpura Flyover",
        "Vakil Saheb Flyover",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Second floor, then smile",
      lead: "D-278, SOBO Centre, Safal Parisar Road.",
      note: "Older listings give another Bopal address. Ring 96012 57559 for class times before setting out.",
    },
  ],
  ending: { as: "roof", line: "Now hold still" },
  address: ["D-278, 2nd Floor, SOBO Centre, Safal Parisar Road", "South Bopal, Ahmedabad 380058"],
  phone: { label: "96012 57559", href: "tel:+919601257559" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/9582294802" },
    {
      label: "UrbanPro listing",
      href: "https://www.urbanpro.com/ahmedabad/shree-bahuchar-photo-studio-bopal/9387645",
    },
    {
      label: "Sulekha listing",
      href: "https://www.sulekha.com/shree-bahuchar-studio-bopal-ahmedabad-contact-address",
    },
    { label: "Wikipedia on Bahuchara Mata", href: "https://en.wikipedia.org/wiki/Bahuchara_Mata" },
    {
      label: "Thomas Biggs's photograph",
      href: "https://commons.wikimedia.org/wiki/File:Biggs_1865_plate_49-Sirkhej-Porch_in_the_Southern_Colonade_of_the_Mosque.jpg",
    },
  ],
};

export default story;
