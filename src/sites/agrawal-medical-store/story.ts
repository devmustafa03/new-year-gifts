import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "window",
  name: ["Agrawal", "Medical Store"],
  town: "Krishna Bagh Colony, Indore",
  title: "Agrawal Medical Store, Krishna Bagh Colony, Indore",
  description:
    "A chemist at 644, Krishna Bagh Colony, Indore. Bagh means garden, and the map marks ten of them around the door.",
  intro: "A chemist at 644, Krishna Bagh Colony, Indore.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the chemist", href: "tel:+917000886100" },
  places: [
    "Indore from far above",
    "North-east Indore",
    "Around Krishna Bagh",
    "The chemist's door",
  ],
  sections: [
    {
      as: "beside",
      id: "orchard",
      menu: "The bagh",
      on: "paper",
      title: "Your address is a garden",
      lead: "Bagh means a garden or an orchard. The word came from Persian. Here is what an orchard might hang up.",
      chapters: [
        {
          title: "Mango",
          text: [
            "Any orchard worth the name would start here. The queue for the ripe ones forms on the left.",
          ],
          picture: {
            name: "mango",
            alt: "Painted plate of a mango branch with fruit, and sections of flower and seed",
            caption: "Mango, a print of about 1885",
          },
        },
        {
          title: "Pomegranate",
          text: [
            "Comes with its own packaging and hundreds of small parts. Please do not count them at the counter.",
          ],
          picture: {
            name: "pomegranate",
            alt: "Painting of a pomegranate branch with red flowers and fruit",
            caption: "Pomegranate, painted on vellum in the 1600s",
          },
        },
        {
          title: "Guava",
          text: ["Packed with hard little seeds and entirely unbothered about it."],
          picture: {
            name: "guava",
            alt: "Botanical drawing of a guava branch with leaves and fruit",
            caption: "Guava, from a botanical book of the Philippines",
          },
        },
        {
          title: "Jamun",
          text: ["Small, purple and honest. Everyone can see your tongue afterwards."],
          picture: {
            name: "jamun",
            alt: "Botanical drawing of a jamun branch with leaves and fruit",
            caption: "Jamun, from the same Philippine book",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "gardens",
      menu: "Ten gardens",
      on: "deep",
      title: "Ten gardens, all real",
      lead: "The map marks ten parks and gardens within 900 metres of the door. Here are six, each the true way.",
      stops: [
        "Children's Park",
        ["Shree Vardhman Vidyasagar Vatika", "Vidyasagar Vatika"],
        ["Shree Mahavir Garden", "Mahavir Garden"],
        "Shivam Garden",
        ["Colonel Bist Park", "Col. Bist Park"],
        "Suniket Garden",
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Grown-up errands",
      lead: "The gardens are for strolling. This is the stop for the prescription.",
      offers: [
        { name: "Medicines", detail: "A chemist's counter. Mangoes are sold elsewhere." },
        { name: "Your prescription", detail: "Bring the paper, however the doctor's pen behaved." },
        {
          name: "Late hours",
          detail: "Until 11 at night, Monday to Saturday, by its map listing.",
        },
        { name: "A telephone", detail: "70008 86100. Ring to ask whether it is on the shelf." },
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "The gate opens at half past nine",
      lead: "644, Krishna Bagh Colony.",
      note: "Hours are from the shop's map listing, which has none for Sunday. Ring 70008 86100 first.",
    },
  ],
  ending: { as: "roof", line: "The bagh with a counter" },
  address: ["644 Krishna Bagh Colony", "Indore, Madhya Pradesh 452001"],
  phone: { label: "70008 86100", href: "tel:+917000886100" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/6202244407" },
    {
      label: "Wiktionary on bagh",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AC%E0%A4%BE%E0%A4%97%E0%A4%BC",
    },
  ],
};

export default story;
