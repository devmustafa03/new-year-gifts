import type { Story } from "@/story/story";

const story: Story = {
  theme: "mustard",
  photos: "natural",
  opening: "panel",
  name: ["New Dilip", "Medical Store"],
  town: "Bapu Nagar, Indore",
  title: "New Dilip Medical Store, Bapu Nagar, Indore",
  description:
    "A chemist at Bapu Nagar near Tower Square, Indore. Dilip is the name of a king in Kalidasa who was known for never leaving the side of one in his care.",
  intro: "A chemist at 172 Bapu Nagar, Indore, near Anand Hospital and Tower Square.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut for the night. Back {when} at {opens}.",
  },
  action: { label: "Call the chemist", href: "tel:+917314983604" },
  places: ["Indore", "South of the old city", "Bapu Nagar", "Number 172"],
  sections: [
    {
      as: "beside",
      id: "king",
      menu: "The name",
      on: "paper",
      title: "A king who stayed close",
      lead: "Dilip may well be somebody's name. In Kalidasa's Raghuvamsha, King Dilipa is given one to look after.",
      chapters: [
        {
          title: "Like a shadow",
          text: [
            "A sage asks the king to tend Nandini, a divine cow. He halts when she halts, moves when she moves, sits when she rests and drinks only when she drinks. The poet says he followed her like a shadow.",
          ],
          picture: {
            name: "kamadhenu",
            alt: "Old painting of a sage in a gold pavilion, facing a white cow with wings, a woman's face and a peacock's tail",
            caption: "A sage and the divine cow Kamadhenu, painted around 1820",
          },
        },
        {
          title: "The night shift",
          text: [
            "A lamp is set near her. The king lies down only after she sleeps, and rises only after she wakes.",
          ],
          picture: {
            name: "brass-lamp",
            alt: "A brass oil lamp seen from above, with five small cups round a larger one",
            caption: "A brass lamp",
          },
        },
        {
          title: "Then the test",
          text: [
            "After 21 days a lion seizes her, and the king offers his own life instead. The lion was a test. He had passed it, and he was granted a son.",
          ],
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "Looking after, by the parcel",
      lead: "No shop can follow anyone like a shadow. This one, says Justdial, will come to the door.",
      offers: [
        {
          name: "Medicines",
          detail: "From nine in the morning to ten at night, by the map listing.",
        },
        {
          name: "Home delivery",
          detail: "Justdial lists it. Ring to hear how far the shadow stretches.",
        },
        {
          name: "Your prescription",
          detail: "Keep the paper handy when you ring. Someone will want to hear it.",
        },
        {
          name: "Two numbers",
          detail: "0731 498 3604 and 90395 16988. Try one, then the other.",
        },
      ],
    },
    {
      as: "lit",
      id: "old",
      menu: "Old Indore",
      on: "ground",
      title: "New Dilip, old Indore",
      text: "Justdial files the shop under Juni Indore, the old part of the city, by the Khan and Saraswati rivers. It dates the business to 2006, which is young for the neighbourhood.",
      picture: {
        name: "chhatri-inside",
        alt: "Carved stone pillars and arches inside a memorial pavilion",
        caption: "Inside the Krishnapura Chhatri, by the Khan in Indore",
      },
    },
    {
      as: "signpost",
      id: "around",
      on: "deep",
      title: "What is close by",
      lead: "Each arrow points the true way from the door.",
      stops: [
        ["आनंद हॉस्पिटल एंड रिसर्च सेंटर", "Anand Hospital"],
        "Suyog Hospital",
        "City Gymkhana",
        "Vedant Hospital",
        "Palsikar Gol Bagicha",
        ["Choithram hospital and research center indore", "Choithram Hospital"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Number 172, Bapu Nagar",
      lead: "Near Anand Hospital and Tower Square.",
      note: "The map listing gives 9 in the morning to 10 at night, every day. Ring first if it is late.",
    },
  ],
  ending: { as: "roof", line: "Somebody to stay close" },
  address: ["172 Bapu Nagar", "Near Anand Hospital, Tower Square", "Indore 452001"],
  phone: { label: "0731 498 3604", href: "tel:+917314983604" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/6213687985" },
    {
      label: "The shop on Justdial",
      href: "https://www.justdial.com/Indore/New-Dilip-Medical-Store-Near-Anand-Hospital-Bapu-Nagar-Veer-Savarkar-Nagar-Juni-Indore/0731PX731-X731-140623104059-C8R7_BZDET",
    },
    {
      label: "Wikipedia on the Raghuvamsha",
      href: "https://en.wikipedia.org/wiki/Raghuva%E1%B9%83%C5%9Ba",
    },
    { label: "Raghuvamsha, canto 2", href: "https://www.sanskritsahitya.org/raghuvansham/2" },
    { label: "Wikipedia on Dilipa", href: "https://en.wikipedia.org/wiki/Dil%C4%ABpa" },
    {
      label: "Webdunia on old Indore",
      href: "https://hindi.webdunia.com/indore-article/the-glory-story-of-the-origin-and-development-of-indore-122051800056_1.html",
    },
  ],
};

export default story;
