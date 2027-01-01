import type { Story } from "@/story/story";

const story: Story = {
  theme: "oxblood",
  photos: "natural",
  opening: "window",
  name: ["Vinay", "Distributors"],
  town: "Kapoorthala, Lucknow",
  title: "Vinay Distributors, stationery at Kapoorthala in Lucknow",
  description:
    "A stationery shop at Kapoorthala Chauraha, Lucknow. Vinay means courtesy, in a city that says pehle aap, after you.",
  intro: "A shop for stationery and office supplies at Kapoorthala Chauraha in Aliganj, Lucknow.",
  action: { label: "Call the shop", href: "tel:+919451246767" },
  places: ["Lucknow and the Gomti", "North of the river", "Around Kapoorthala", "The shop's door"],
  sections: [
    {
      as: "sheets",
      id: "after-you",
      menu: "After you",
      on: "paper",
      title: "Vinay means courtesy",
      lead: "It is also a man's name, and may simply be somebody's. Still, as shop signs in Lucknow go, it is well placed.",
      chapters: [
        {
          title: "Pehle aap",
          text: [
            "After you. The phrase is a signature of Lucknow, said at doors, gates and anywhere two people want to go through at once.",
          ],
          picture: {
            name: "rumi-darwaza",
            alt: "A tall arched gateway with small domes, and traffic on the road in front of it",
            caption: "Rumi Darwaza, built in 1784",
          },
        },
        {
          title: "Two nawabs and a train",
          text: [
            "The city tells one on itself. Two nawabs stand at a station, each insisting the other board first.",
          ],
          picture: {
            name: "station-front",
            alt: "A red and white station building with domed towers and Lucknow written in three scripts",
            caption: "Charbagh station, finished in 1923",
          },
        },
        {
          title: "The train did not insist",
          text: ["It left. As far as the story goes, both gentlemen behaved perfectly."],
          picture: {
            name: "platform",
            alt: "A red train standing beside a lit platform at night",
            caption: "A platform at Charbagh",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "pen",
      menu: "The pen",
      on: "deep",
      title: "A city that cared how it wrote",
      text: "A qalam is a pen cut from a dried reed, its angle chosen to suit the script. Lucknow took the paper seriously too: Nawal Kishore's press, founded here in 1858, printed thousands of books.",
      picture: {
        name: "reed-pen",
        alt: "Three cut reed pens with ink on their tips, seen from the side and the front",
        caption: "A qalam from three sides",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "After you, to the counter",
      lead: "What the shop is listed as selling, for people with something to write down.",
      offers: [
        { name: "Pens and writing", detail: "The modern qalam. No knife needed." },
        { name: "Notebooks", detail: "Blank pages wait their turn. Very polite." },
        {
          name: "Files and folders",
          detail: "For papers that keep pushing in front of each other.",
        },
        {
          name: "Office supplies",
          detail: "The small things an office notices only when they run out.",
        },
      ],
      picture: {
        name: "pencil",
        alt: "A sharpened pencil lying beside the corner of a blank sheet of paper",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way? After you",
      lead: "Each arrow points the true way from the door, so nobody has to stand about offering the other a turn.",
      stops: [
        "Deva Food Mart",
        ["novelty cinema aliganj", "Novelty cinema"],
        "Butter Story Times",
        "Vidisha Park",
        "Hoerner College",
        "Chandganj Flyover",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "The door is this way",
      lead: "127 Kapoorthala Chauraha, also listed as Chandralok Tower, 127-A Kapoorthala Road.",
      note: "Opening hours differ between listings, so ring first on 94512 46767.",
    },
  ],
  ending: { as: "roof", line: "No, please. After you" },
  address: ["127 Kapoorthala Chauraha", "Aliganj, Lucknow 226024"],
  phone: { label: "94512 46767", href: "tel:+919451246767" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13823765601" },
    {
      label: "magicpin on the shop",
      href: "https://magicpin.in/Lucknow/Nirala-Nagar/Bookstore/Vinay-Distributors/store/4a8631",
    },
    {
      label: "Wiktionary on vinay",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B5%E0%A4%BF%E0%A4%A8%E0%A4%AF",
    },
    {
      label: "Lajawaab Lucknow on pehle aap",
      href: "https://www.lajawaablucknow.com/the-famous-alaap-pehle-aap-pehle-aap/",
    },
    { label: "Wikipedia on Rumi Darwaza", href: "https://en.wikipedia.org/wiki/Rumi_Darwaza" },
    {
      label: "Wikipedia on Charbagh station",
      href: "https://en.wikipedia.org/wiki/Lucknow_Charbagh_railway_station",
    },
    { label: "Wikipedia on the qalam", href: "https://en.wikipedia.org/wiki/Qalam" },
    {
      label: "Wikipedia on Nawal Kishore",
      href: "https://en.wikipedia.org/wiki/Munshi_Newal_Kishore",
    },
  ],
};

export default story;
