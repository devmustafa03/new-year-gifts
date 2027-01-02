import type { Story } from "@/story/story";

const story: Story = {
  theme: "sky",
  photos: "natural",
  opening: "banner",
  name: ["Joshi General", "Store"],
  town: "Chiliyanaula, Ranikhet",
  title: "Joshi General Store on Chiliyanaula Road, near Ranikhet",
  description:
    "A convenience store on Chiliyanaula Road near Ranikhet, open 8:30 to 20:15 by its listing. Here is one day of it, written up by the clock.",
  intro: "A convenience store on Chiliyanaula Road, near Ranikhet in Uttarakhand.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the store", href: "tel:+919968229254" },
  places: ["The Kumaon hills", "Chiliyanaula's ridge", "Along the road", "The store's roof"],
  sections: [
    {
      as: "years",
      id: "day",
      menu: "The day",
      on: "paper",
      title: "One day, entry by entry",
      lead: "A shop's day can be written up like any other. This one runs from 8:30 to 20:15.",
      chapters: [
        {
          year: "8:30",
          title: "Shutter up",
          text: [
            "The listed day begins. On the skyline Ranikhet can see Trishul, 7,120 metres, and Nanda Devi, 7,817.",
            "Clouds have the right to cancel this entry.",
          ],
          picture: {
            name: "peaks",
            alt: "A long line of snow peaks under a deep blue sky, beyond dark wooded ridges",
            caption: "Snow peaks seen from Ranikhet",
          },
        },
        {
          year: "Noon",
          title: "Among the trees",
          text: [
            "The forests around Ranikhet hold pine, oak, deodar and rhododendron. Leopards and barking deer live in them too, and do no shopping.",
          ],
          picture: {
            name: "pines",
            alt: "Tall thin pine trunks standing on a grassy slope",
            caption: "Pines near Ranikhet",
          },
        },
        {
          year: "Later",
          title: "Daughters and wells",
          text: [
            "Cheli means daughter in Kumaoni, and naula a spring or well.",
            "As Wikipedia tells it, people here built wells and named them after their daughters. Chiliyanaula kept the words.",
          ],
        },
        {
          year: "20:15",
          title: "Last line",
          text: ["Quarter past eight in the evening, by the map listing. The day is written up."],
        },
      ],
    },
    {
      as: "lit",
      id: "meadow",
      on: "deep",
      title: "Filed under Queen's Meadow",
      text: "That is what Ranikhet means in Kumaoni. A local legend gives the meadow to Rani Padmini, though no palace is there to show for it.",
      picture: {
        name: "rani-jheel",
        alt: "A still green lake with lily leaves, trees on both banks and a yellow boat at the edge",
        caption: "Rani Jheel, the queen's lake, in Ranikhet",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The store",
      on: "paper",
      title: "Notes from the counter",
      lead: "Before 1980, says Wikipedia, Chiliyanaula was one street with a few shops.",
      offers: [
        {
          name: "Convenience store",
          detail: "For the thing you remember halfway home.",
        },
        {
          name: "Seven days a week",
          detail: "Monday to Sunday, by the map listing. A diary with no blank pages.",
        },
        {
          name: "House number 206",
          detail: "On Chiliyanaula Road. Worth a line in your own notes.",
        },
        {
          name: "A telephone",
          detail: "99682 29254. Ask first, then walk.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      title: "Arrows drawn in the margin",
      lead: "Each one points the true way from the store. Badhan echoes an old name, Malla Badhan.",
      stops: [
        ["Tourist Rest House, Chilliyanaula", "Tourist Rest House"],
        "Haidakhan Babaji Temple",
        ["शिव मंदिर", "Shiv Mandir"],
        ["Harda Devi Temple ", "Harda Devi Temple"],
        "Badhan",
        "Almora",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "The week, ruled in columns",
      lead: "Chiliyanaula Road, Chiliyanaula, 263645.",
      note: "Hours are from the map listing. On a festival day, ring 99682 29254 first.",
    },
  ],
  ending: {
    as: "picture",
    line: "End of today's entry",
    picture: {
      name: "rhododendron",
      alt: "A tree covered in red flower heads against a clear blue sky",
      caption: "A tree rhododendron, called buransh in these hills",
    },
  },
  address: ["H.No. 206, Chiliyanaula Road", "Chiliyanaula, Uttarakhand 263645"],
  phone: { label: "99682 29254", href: "tel:+919968229254" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4177557690" },
    {
      label: "A directory of Chiliyanaula",
      href: "https://www.indiainfo.net/places-in/chiliyanaula-308736-area-of-sinora-263645",
    },
    { label: "Wikipedia on Chiliyanaula", href: "https://en.wikipedia.org/wiki/Chiliyanaula" },
    { label: "Wikipedia on Ranikhet", href: "https://en.wikipedia.org/wiki/Ranikhet" },
    { label: "Wikipedia on Nanda Devi", href: "https://en.wikipedia.org/wiki/Nanda_Devi" },
  ],
};

export default story;
