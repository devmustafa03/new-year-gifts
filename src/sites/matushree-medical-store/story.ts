import type { Story } from "@/story/story";

const story: Story = {
  theme: "linen",
  photos: "natural",
  opening: "window",
  name: ["Matushree", "Medical Store"],
  town: "Chandra Nagar, Indore",
  title: "Matushree Medical Store, chemist in Chandra Nagar, Indore",
  description:
    "A chemist in Chandra Nagar, Indore. Matushree honours a mother, and in India the moon is a mother's brother.",
  intro: "A chemist at A-33 Chandra Nagar in Indore.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Closed just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the chemist", href: "tel:+919981255455" },
  places: [
    "Indore and its fields",
    "The city's roads",
    "Around Chandra Nagar",
    "The chemist's door",
  ],
  sections: [
    {
      as: "beside",
      id: "family",
      menu: "The family",
      on: "paper",
      title: "Mother, meet your brother",
      lead: "The name on the shop and the name of the colony turn out to be related.",
      chapters: [
        {
          title: "Matushree",
          text: [
            "Matri is mother. Shri is a mark of respect, and a word for grace and good fortune as well. Put together, it is a very polite way to say mother.",
          ],
        },
        {
          title: "Chandra Nagar",
          text: [
            "Chandra is the moon. It is a person's name too, so the colony may be named for somebody. The moon can have the credit for now.",
          ],
          picture: {
            name: "moon-close",
            alt: "A nearly full moon seen close, with grey patches on a black sky",
            caption: "The moon through a telescope",
          },
        },
      ],
    },
    {
      as: "sheets",
      id: "uncle",
      menu: "Chanda Mama",
      title: "The uncle who drops in",
      lead: "Chanda is the moon, and mama is a mother's brother.",
      chapters: [
        {
          title: "Chanda Mama",
          text: [
            "People still call the moon by that name. As Devdutt Pattanaik tells it, this uncle comes to his sister's house regularly but always leaves.",
          ],
          picture: {
            name: "moonrise",
            alt: "A small full moon in a dusk sky above a sea of cloud and a hilltop",
            caption: "Moonrise over cloud at Girnar, Gujarat",
          },
        },
        {
          title: "First visit of the year",
          text: [
            "The first full moon of 2027 is on 22 January, at 5:47 in the evening. The counter is listed as open until eleven, so there is time to step out and look.",
          ],
          picture: {
            name: "moonrise-hills",
            alt: "A dark tree against an orange glow low in the night sky, with one bright point above",
            caption: "Moonrise at Binsar, Uttarakhand",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "A counter that keeps late",
      lead: "Listed from ten in the morning to eleven at night, all seven days.",
      offers: [
        {
          name: "Medicines",
          detail: "For the household, including members who insist they are fine.",
        },
        { name: "Your prescription", detail: "Bring the paper, or ring first and ask." },
        { name: "Thirteen hours", detail: "Longer than the moon usually gets asked to stay up." },
        { name: "99812 55455", detail: "Ask whether it is on the shelf before you set out." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "All around the mother's house",
      lead: "Each arrow points the true way from the door. One of them, fittingly, goes to Motherhood.",
      stops: [
        "Shivam Garden",
        "Amar Vilas",
        "State Bank of India",
        "Shri Barfani Academy",
        "Sankalp Eye Hospital",
        "Motherhood Hospitals",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Visit before your uncle does",
      lead: "A-33 Chandra Nagar, Indore.",
      note: "Hours are as the map listing gives them. Ring on 99812 55455 before a late trip.",
    },
  ],
  ending: { as: "roof", line: "Regards to your brother" },
  address: ["A-33 Chandra Nagar", "Indore, Madhya Pradesh"],
  phone: { label: "99812 55455", href: "tel:+919981255455" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/6201821826" },
    {
      label: "Wiktionary on matri",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AE%E0%A4%BE%E0%A4%A4%E0%A5%83",
    },
    {
      label: "Wiktionary on shri",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B6%E0%A5%8D%E0%A4%B0%E0%A5%80",
    },
    {
      label: "Wiktionary on chanda",
      href: "https://en.wiktionary.org/wiki/%E0%A4%9A%E0%A4%82%E0%A4%A6%E0%A4%BE",
    },
    {
      label: "Devdutt Pattanaik on the moon",
      href: "https://devdutt.com/from-shivas-knot-to-rams-chanda-mama-our-stories-of-the-moon/",
    },
    {
      label: "Moon phases for Indore",
      href: "https://www.timeanddate.com/moon/phases/india/indore?year=2027",
    },
  ],
};

export default story;
