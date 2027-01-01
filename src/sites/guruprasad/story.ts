import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  opening: "window",
  name: ["Guruprasad"],
  town: "Lokhandwala, Andheri West",
  title: "Guruprasad, chemist at Lokhandwala Complex in Andheri West",
  description:
    "Guruprasad Medical and General Stores, Twin Towers, Lokhandwala Complex. The name means a teacher's gift, on ground that had to settle first.",
  intro: "A chemist and general store at Twin Towers, Lokhandwala Complex, Andheri West.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "The counter is resting. Back {when} at {opens}.",
  },
  action: { label: "Call the counter", href: "tel:+918693808111" },
  places: ["Mumbai's western shore", "Versova and its creek", "Lokhandwala", "Twin Towers"],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "A gift with a teacher in it",
      lead: "Guruprasad may well be somebody's name. Taken apart, it is also a very good one for a shop.",
      chapters: [
        {
          title: "Guru is the teacher",
          text: [
            "In Sanskrit the word means a teacher or a master. As an adjective it also means heavy, which any pupil with a school bag could have told you.",
          ],
        },
        {
          title: "Prasad is what is given",
          text: [
            "Kindness, favour, a gift given freely. It grows from a root that means to settle, and to become clear and bright.",
            "Hold on to that word, settle. The ground around here had to do it first.",
          ],
        },
      ],
    },
    {
      as: "sheets",
      id: "ground",
      menu: "The ground",
      title: "The ground settled first",
      lead: "Before the towers there was marsh. The neighbourhood has been drying its feet ever since.",
      chapters: [
        {
          title: "Marsh, then addresses",
          text: [
            "Versova was once marshland. Lokhandwala Constructions became its main developer, and the complex took the company's name. Lokhand is Marathi for iron, a firm word to put on soft ground.",
          ],
          picture: {
            name: "mangrove-plate",
            alt: "Botanical plate of a mangrove branch with oval green leaves and small flowers",
            caption: "A mangrove, Avicennia officinalis, drawn for a Philippine flora",
          },
        },
        {
          title: "A lake nobody ordered",
          text: [
            "Reclamation off the back road cut a patch of land off from the estuary. The mangroves there died, and the monsoon filled the hollow. So says Rishi Aggarwaal, who campaigned for the lake.",
          ],
          picture: {
            name: "mangrove-roots",
            alt: "Hundreds of thin mangrove breathing roots standing up out of wet mud",
            caption: "Mangrove roots at the Thane Creek sanctuary, Mumbai",
          },
        },
        {
          title: "The birds settled too",
          text: [
            "His account counts around 50 kinds of bird at Lokhandwala Lake through the year. None of them asked who dug it. Nobody did.",
          ],
          picture: {
            name: "spot-billed-ducks",
            alt: "Two spotted ducks with yellow-tipped bills standing at the edge of dark water",
            caption: "Indian spot-billed ducks, photographed at Jamnagar",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Medical, and general too",
      lead: "Its full name is Guruprasad Medical and General Stores. Justdial dates it to 1997.",
      offers: [
        {
          name: "Medicines",
          detail: "The heavy part of the name, handled at the counter.",
        },
        {
          name: "Your prescription",
          detail: "Bring the paper, or ring first and ask whether it is on the shelf.",
        },
        {
          name: "General stores",
          detail: "For the errand that remembered itself on the way out.",
        },
        {
          name: "Home delivery",
          detail: "Justdial lists it. A call will say how far it goes.",
        },
        {
          name: "A second number",
          detail: "97695 60515, for when the first one is busy.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Point yourself from the door",
      lead: "Each arrow points the true way from Twin Towers. Even the drain has one.",
      stops: [
        ["Pushpa Maternity Home", "Pushpa Maternity Home"],
        "Ganesh Maidan",
        "Mogara Nallah",
        "Lokhandwala Garden",
        "Chattrapati Shivaji Joggers Park",
        "Ashok Academy School",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Shop 17, Twin Towers",
      lead: "In Lokhandwala Complex, Andheri West.",
      note: "The map listing says 9 in the morning to 11 at night, every day. Other listings differ a little, some opening at 8:30. Before a late or early walk, ring.",
    },
  ],
  ending: { as: "roof", line: "Given freely, like the name" },
  address: ["Shop 17, Twin Towers", "Lokhandwala Complex, Andheri West", "Mumbai 400053"],
  phone: { label: "86938 08111", href: "tel:+918693808111" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12329881103" },
    {
      label: "The shop on magicpin",
      href: "https://magicpin.in/Mumbai/Lokhandwala-Complex/Pharmacy/Guruprasad-Medical-And-General-Stores/store/121a10",
    },
    {
      label: "The shop on Justdial",
      href: "https://www.justdial.com/Mumbai/Guruprasad-Medical-General-Stores-Opposite-City-Girl-Lokhandwala-Market-Lokhandwala-Complex-andheri-West/022P8201068_BZDET",
    },
    {
      label: "Wiktionary on guru",
      href: "https://en.wiktionary.org/wiki/%E0%A4%97%E0%A5%81%E0%A4%B0%E0%A5%81",
    },
    {
      label: "Wiktionary on prasad",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%B8%E0%A4%BE%E0%A4%A6",
    },
    {
      label: "Wiktionary on lokhand",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B2%E0%A5%8B%E0%A4%96%E0%A4%82%E0%A4%A1",
    },
    {
      label: "Wikipedia on Lokhandwala Complex",
      href: "https://en.wikipedia.org/wiki/Lokhandwala_Complex",
    },
    {
      label: "Rishi Aggarwaal on the lake",
      href: "https://rishiaggarwaal.wordpress.com/2020/04/27/saving-lokhandwala-lake/",
    },
  ],
};

export default story;
