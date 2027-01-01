import type { Story } from "@/story/story";

const story: Story = {
  theme: "sky",
  photos: "natural",
  opening: "sill",
  name: ["Govindam", "Art Gallery"],
  town: "Gangaur Ghat, Udaipur",
  title: "Govindam art gallery and handicraft, Gangaur Ghat, Udaipur",
  description:
    "An art gallery and handicraft shop at 60 Gangaur Ghat, Udaipur, opposite Bagore ki Haveli and a few steps from Lake Pichola.",
  intro: "An art gallery and handicraft shop at 60 Gangaur Ghat, opposite Bagore ki Haveli.",
  action: { label: "Call the gallery", href: "tel:+919413831203" },
  places: ["Udaipur and its lakes", "The old city by the water", "Gangaur Ghat", "The gallery"],
  sections: [
    {
      as: "beside",
      id: "opposite",
      menu: "Opposite",
      on: "paper",
      title: "Across from 138 rooms",
      lead: "The gallery's neighbour across the way is Bagore ki Haveli. It is a lot of house to have in your window.",
      chapters: [
        {
          title: "A house that became a museum",
          text: [
            "Amar Chand Badwa built it in the eighteenth century. It has 138 rooms, with courtyards, balconies and terraces, and today it is a museum.",
          ],
          picture: {
            name: "stained-glass",
            alt: "A window of small panes of coloured glass in a carved wall",
            caption: "Coloured glass inside Bagore ki Haveli",
          },
        },
        {
          title: "A peacock in pieces",
          text: [
            "The haveli shows off peacocks made of coloured glass mosaic. They have held the pose very well.",
          ],
          picture: {
            name: "peacock",
            alt: "A peacock with its tail spread, made of pieces of coloured glass",
            caption: "Glass mosaic peacock, Bagore ki Haveli",
          },
        },
      ],
    },
    {
      as: "sheets",
      id: "ghat",
      menu: "The ghat",
      title: "The steps named for a festival",
      lead: "Gangaur Ghat is about thirty metres from the gallery, on Lake Pichola.",
      chapters: [
        {
          title: "Where the processions arrive",
          text: [
            "At Gangaur, processions come through the city with the images of Gan and Gauri. From this ghat the images are immersed in the lake.",
          ],
          picture: {
            name: "gangaur-pol",
            alt: "Stone steps and an arched gate beside the lake at Gangaur Ghat",
            caption: "The gate and steps at Gangaur Ghat",
          },
        },
        {
          title: "Painted in 1810",
          text: [
            "The festival has sat for its portrait before. This watercolour of 1810 shows it being celebrated, with a rider, a crowd, a boat and some interested fish.",
          ],
          picture: {
            name: "festival-1810",
            alt: "Painting of riders and crowds by the water during the Gangaur festival",
            caption: "Gangaur, 1810, in the Honolulu Museum of Art",
          },
        },
      ],
    },
    {
      as: "spread",
      id: "gallery",
      menu: "The gallery",
      on: "deep",
      title: "Something to carry home",
      lead: "The haveli keeps its walls. A gallery is where things leave with people.",
      offers: [
        {
          name: "Art",
          detail: "Udaipur has been painting for a long time. Come and look closely.",
        },
        { name: "Handicraft", detail: "Made by hand, and easier to pack than a glass peacock." },
        { name: "A call ahead", detail: "94138 31203, to ask what is in and when to come." },
      ],
      picture: {
        name: "lake-palace-painting",
        alt: "Painting of a white palace with a gathering in its courtyard under a dark sky",
        caption: "Udaipur's Jagniwas palace, painted in 1767, now in New York",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Lake, haveli, gallery",
      lead: "Every arrow points the true way from the door.",
      stops: [
        ["Gangaur Ghat", "Gangaur Ghat"],
        ["Bagore-ki-Haveli", "Bagore ki Haveli"],
        "Lal Ghat",
        "Daiji Bridge",
        "Jagdish Mandir",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Number 60, facing the haveli",
      lead: "60 Gangaur Ghat, opposite Bagore ki Haveli.",
      note: "Ring before you set out, on 94138 31203.",
    },
  ],
  ending: { as: "roof", line: "One more room to see" },
  address: ["60 Gangaur Ghat, opposite Bagore ki Haveli", "Udaipur, Rajasthan 313001"],
  phone: { label: "94138 31203", href: "tel:+919413831203" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/10881001119" },
    {
      label: "Wikipedia on Bagore ki Haveli",
      href: "https://en.wikipedia.org/wiki/Bagore_Ki_Haveli",
    },
    { label: "Wikipedia on Gangaur Ghat", href: "https://en.wikipedia.org/wiki/Gangaur_Ghat" },
    { label: "The 1810 painting", href: "https://commons.wikimedia.org/?curid=31768331" },
  ],
};

export default story;
