import type { Story } from "@/story/story";

const story: Story = {
  theme: "oxblood",
  photos: "natural",
  opening: "window",
  name: ["Lakshmi", "Hardware"],
  town: "Chamarajpet, Bengaluru",
  title: "Lakshmi Hardware in Chamarajpet, Bengaluru",
  description:
    "A hardware shop in Chamarajpet, Bengaluru, with a good name for a door: lamps are lit at Diwali to welcome Lakshmi in.",
  intro: "A hardware shop at 2nd Cross, 4th Main, in Chamarajpet, Bengaluru.",
  action: { label: "Call the shop", href: "tel:+918026612937" },
  places: ["Bengaluru", "The old city", "Around 4th Main", "The shop's door"],
  sections: [
    {
      as: "lit",
      id: "name",
      menu: "The name",
      on: "deep",
      title: "A good name to have on a door",
      text: "Lakshmi is the goddess of wealth. At Diwali homes are cleaned, and at dusk lamps are lit indoors and out to welcome her in. A shop of her name, with locks and door fittings, starts at the right place.",
      picture: {
        name: "lamp",
        alt: "The lit wick of a small oil lamp, with round blurred lights behind it",
        caption: "A clay lamp of the kind lit at Diwali",
      },
    },
    {
      as: "beside",
      id: "locks",
      menu: "The locks",
      on: "paper",
      title: "Everyone else needs a key",
      lead: "Good fortune is welcome. For other callers, India has been thinking about locks for a while.",
      chapters: [
        {
          title: "A city of locks",
          text: [
            "Aligarh is called tala nagari, the lock city. In 1870 a British firm was bringing locks there to sell. By 1890 it was making them on the spot.",
          ],
          picture: {
            name: "stall",
            alt: "Rows of padlocks hung on a wooden board beside a bright picture of a goddess on a lion",
            caption: "Padlocks on a street stall in Varanasi",
          },
        },
        {
          title: "Two keyholes, one answer",
          text: [
            "Dindigul in Tamil Nadu has a mango shaped lock with two keyholes. Only one opens it. Try the other and the lock jams, which teaches a lesson.",
          ],
          picture: {
            name: "old-lock",
            alt: "An old metal padlock with three keys in it, beside a printed museum label",
            caption: "An old lock and its keys, on show at Mehrangarh, Jodhpur",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "From the front door to the bath",
      lead: "What the shop's listings name. A house has a surprising number of things to turn, pull and flush.",
      offers: [
        { name: "Locks", detail: "Mortise door locks among them, says the IndiaMART page." },
        { name: "Door fittings", detail: "The parts everybody touches and nobody thanks." },
        { name: "Bath fittings", detail: "With sanitary ware. Singing is not included." },
        { name: "Paints", detail: "For when the new handle shows up the old door." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Arrows across the chess board",
      lead: "Chamarajpet was laid out in squares from 1892 and got called Chess Box Colony. Your move.",
      stops: [
        "State Bank of India",
        "Rameshwara Temple",
        ["Shankara Rotary Children's Library", "Children's Library"],
        "Minto Eye Hospital",
        "Fort High School",
        ["PMK Road Post Office", "Post office"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Knock at 2nd Cross",
      lead: "13, 2nd Cross, 4th Main, Chamarajpet.",
      note: "Some listings say 3rd Main Road and none gives hours, so ring first on 080 2661 2937.",
    },
  ],
  ending: { as: "roof", line: "Lamps lit, doors in order" },
  address: ["13, 2nd Cross, 4th Main", "Chamarajpet, Bengaluru 560018"],
  phone: { label: "080 2661 2937", href: "tel:+918026612937" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11178123512" },
    {
      label: "The shop on IndiaMART",
      href: "https://www.indiamart.com/lakshmi-hardwares/aboutus.html",
    },
    { label: "Wikipedia on Diwali", href: "https://en.wikipedia.org/wiki/Diwali" },
    {
      label: "Rana Safvi on Aligarh's locks",
      href: "https://ranasafvi.com/aligarh-and-its-lock-industry/",
    },
    {
      label: "Amusing Planet on Dindigul locks",
      href: "https://www.amusingplanet.com/2022/05/the-peculiar-locks-of-dindigul.html",
    },
    { label: "Wikipedia on Chamarajpet", href: "https://en.wikipedia.org/wiki/Chamarajpet" },
  ],
};

export default story;
