import type { Story } from "@/story/story";

const story: Story = {
  theme: "spruce",
  photos: "natural",
  opening: "banner",
  name: ["Krushi Sanjeevani", "Agro Seva Kendra"],
  town: "Pimpalner, Solapur",
  title: "Krushi Sanjeevani Agro Seva Kendra, seeds and fertiliser in Pimpalner",
  description:
    "A seeds and fertiliser shop on Main Street, Pimpalner, named after farming and the herb that gives life.",
  intro: "A shop for seeds and fertiliser on Main Street in Pimpalner, Solapur district.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919404995773" },
  places: [
    "Fields of Solapur district",
    "Farms around Pimpalner",
    "Pimpalner village",
    "The shop on Main Street",
  ],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "Read the board word by word",
      lead: "Each word of the name is doing some work.",
      chapters: [
        {
          title: "Krushi",
          text: ["Farming, and ploughing. The name gets to the field before anything else does."],
          picture: {
            name: "ploughing",
            alt: "Two men and a pair of bullocks ploughing between rows of young plants",
            caption: "Working a sorghum field at Chinawal, Maharashtra",
          },
        },
        {
          title: "Sanjeevani",
          text: [
            "“That which gives life.” It is the name of the most famous herb in the Ramayana.",
          ],
          picture: {
            name: "monsoon",
            alt: "A long dark monsoon cloud rolling over flat fields and trees",
            caption: "Monsoon cloud over farms at Chinawal, Maharashtra",
          },
        },
        {
          title: "Seva Kendra",
          text: [
            "A service centre. A place to walk into with a question and some soil on your feet.",
          ],
          picture: {
            name: "jowar",
            alt: "Tall green jowar stalks with young heads against the sky",
            caption: "Jowar at Chinawal. Solapur district knows it well",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "mountain",
      menu: "The herb",
      on: "deep",
      title: "Hanuman brought the whole mountain",
      text: "Lakshmana lay struck down, and Hanuman was sent for sanjeevani. He could not tell which herb it was, and time was short, so he lifted the entire mountain and carried it back. Lakshmana was revived.",
      picture: {
        name: "mountain",
        alt: "Old painting of Hanuman flying in with a green mountain peak while a gathering waits around the fallen",
        caption: "Hanuman brings the mountain of herbs, painted by Nainsukh",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Here you can ask which is which",
      lead: "No mountain needs moving. There is a counter on Main Street.",
      offers: [
        { name: "Seeds", detail: "Every field round Pimpalner starts with a handful." },
        { name: "Fertiliser", detail: "Bring the name of the crop and the size of the field." },
        {
          name: "Advice",
          detail: "Justdial lists the shop under agricultural consultants.",
        },
        {
          name: "A telephone",
          detail: "94049 95773. Ask before you start the bullocks, or the scooter.",
        },
      ],
    },
    {
      as: "beside",
      id: "pimpal",
      on: "deep",
      title: "And the village starts with a tree",
      lead: "Pimpalner begins with pimpal, the Marathi name of the sacred fig.",
      chapters: [
        {
          title: "Heart shaped, with a tail",
          text: [
            "The pimpal leaf is a heart that ends in a long thin point. The Bharat Ratna medal is patterned on one.",
          ],
          picture: {
            name: "pimpal-leaves",
            alt: "Heart shaped peepal leaves with long pointed tips",
            caption: "Leaves of the pimpal, Ficus religiosa",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Around the door on Main Street",
      lead: "Each arrow points the true way from the door.",
      stops: [
        ["Zilha Parishad Shala Pimpalner.", "Zilha Parishad school"],
        "Shree Ganesh Vidyalay",
        ["Primary Health Center", "Health centre"],
        ["श्री खंडोबा मंदिर", "Khandoba temple"],
        ["श्री महादेव मंदिर", "Mahadev temple"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Bring your question to Main Street",
      lead: "929/930 Main Street, Pimpalner.",
      note: "Listings disagree on opening time. Ring 94049 95773 before coming in from the fields.",
    },
  ],
  ending: { as: "roof", line: "May the crop take" },
  address: ["929/930 Main Street", "Pimpalner, Solapur 413210"],
  phone: { label: "94049 95773", href: "tel:+919404995773" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11645319909" },
    {
      label: "Justdial listing",
      href: "https://www.justdial.com/Solapur/Krushi-Sanjeevani-Agro-Seva-Kendra/9999PX217-X217-240522143454-J4D6_BZDET",
    },
    { label: "Wikipedia on sanjivani", href: "https://en.wikipedia.org/wiki/Sanjivani_(Hinduism)" },
    {
      label: "Wiktionary on krushi",
      href: "https://en.wiktionary.org/wiki/%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A5%80",
    },
    { label: "Wikipedia on the sacred fig", href: "https://en.wikipedia.org/wiki/Ficus_religiosa" },
  ],
};

export default story;
