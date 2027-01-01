import type { Story } from "@/story/story";

const story: Story = {
  theme: "spruce",
  photos: "natural",
  opening: "sill",
  name: ["Ashi", "Medicose"],
  town: "Swarn Bagh Colony, Indore",
  title: "Ashi Medicose, a chemist in Swarn Bagh Colony, Indore",
  description:
    "A chemist at 47 Swarn Bagh Colony, Indore. Swarn means gold and bagh means garden, so here is a golden garden from old plant books.",
  intro: "A chemist at 47 Swarn Bagh Colony in Indore.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the chemist", href: "tel:+919575746867" },
  places: ["Indore from far above", "East Indore", "Around Swarn Bagh", "The chemist's door"],
  sections: [
    {
      as: "beside",
      id: "garden",
      menu: "The garden",
      on: "paper",
      title: "Your address is a golden garden",
      lead: "Swarn means gold, bagh means garden. Three plants with a golden side, as old books drew them.",
      chapters: [
        {
          title: "Amaltas",
          text: [
            "In English it is the golden shower tree, and it is at home in this part of the world. It also grows a long black pod, which gets far less poetry.",
          ],
          picture: {
            name: "amaltas-plate",
            alt: "Coloured plate of a hanging spray of yellow flowers and leaves beside a long black pod",
            caption: "Cassia fistula, a plate of 1828",
          },
        },
        {
          title: "Mulethi",
          text: [
            "Its botanical name, Glycyrrhiza, comes from the Greek for sweet root. The scholars tasted first and named it afterwards.",
          ],
          picture: {
            name: "liquorice-plate",
            alt: "Coloured plate of a tall plant with rows of small green leaves and a cut brown stem",
            caption: "Liquorice, a plate of 1831",
          },
        },
        {
          title: "Haldi",
          text: [
            "The gold is underground, in a root that is yellow to orange inside. Kitchens here found it some time ago, and so did every white shirt.",
          ],
          picture: {
            name: "turmeric-plate",
            alt: "Coloured plate of a turmeric plant with broad leaves, a flower head and its knobbly root",
            caption: "Turmeric, a plate of 1831",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "hours",
      on: "deep",
      title: "Opens twice, like a good day",
      text: "Mornings nine to one, evenings six to half past ten. The four o'clock flower also waits for late afternoon, but it never reopens the same bloom.",
      picture: {
        name: "four-o-clock",
        alt: "Two open pink trumpet flowers and several buds above green leaves",
        caption: "A four o'clock flower",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Inside, fewer petals",
      lead: "The garden is for looking at. For medicines there is a counter, and it is the better idea.",
      offers: [
        { name: "Medicines", detail: "From a chemist's shelf, not from the nearest tree." },
        { name: "Your prescription", detail: "Bring the paper. It saves guessing on both sides." },
        {
          name: "Two sittings a day",
          detail: "Morning and evening, all seven days by the listing.",
        },
        { name: "A call ahead", detail: "95757 46867. Ask whether it is on the shelf." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Paths out of the garden",
      lead: "Each arrow points the true way from the door, two of them to gardens.",
      stops: [
        ["Dayavati Hospital", "Dayavati Hospital"],
        "Samar Maternity Home",
        ["Shree Vardhman Vidyasagar Vatika", "Vidyasagar Vatika"],
        "Khajrana Lake",
        "Shree Mahavir Garden",
        "Khajrana Square",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "When the garden gate is open",
      lead: "47 Swarn Bagh Colony, Indore. Shut from one to six in the afternoon.",
      note: "Hours are from the shop's map listing. Before a long trip, ring 95757 46867.",
    },
  ],
  ending: {
    as: "picture",
    line: "Gold enough for one address",
    picture: {
      name: "amaltas-bloom",
      alt: "Crowns of trees thick with hanging yellow flowers under a blue sky with clouds",
      caption: "Amaltas in flower, photographed in Hawaii",
    },
  },
  address: ["47 Swarn Bagh Colony", "Indore, Madhya Pradesh"],
  phone: { label: "95757 46867", href: "tel:+919575746867" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/6202253904" },
    {
      label: "Wiktionary on swarn",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B8%E0%A5%8D%E0%A4%B5%E0%A4%B0%E0%A5%8D%E0%A4%A3",
    },
    { label: "Wikipedia on amaltas", href: "https://en.wikipedia.org/wiki/Cassia_fistula" },
    { label: "Wikipedia on liquorice", href: "https://en.wikipedia.org/wiki/Liquorice" },
    { label: "Wikipedia on turmeric", href: "https://en.wikipedia.org/wiki/Turmeric" },
    {
      label: "Wikipedia on the four o'clock flower",
      href: "https://en.wikipedia.org/wiki/Mirabilis_jalapa",
    },
  ],
};

export default story;
