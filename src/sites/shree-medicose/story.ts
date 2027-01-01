import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  photos: "natural",
  opening: "panel",
  name: ["Shree", "Medicose"],
  town: "Navratan Bagh, Indore",
  title: "Shree Medicose, chemist in Navratan Bagh, Indore",
  description:
    "A chemist in Regency Arcade, Navratan Bagh, Indore. Navratan means nine gems, so here are all nine, and the way to the door.",
  intro: "A chemist at G-14, Regency Arcade, in Navratan Bagh, Indore.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the chemist", href: "tel:+919926778383" },
  places: [
    "Indore from far above",
    "The middle of the city",
    "Around Navratan Bagh",
    "The chemist's door",
  ],
  sections: [
    {
      as: "strip",
      id: "gems",
      menu: "Nine gems",
      on: "deep",
      title: "Your address has nine gems",
      lead: "Navratan means nine gems. Bagh is a garden. Here is the full set, which most gardens cannot manage.",
      chapters: [
        {
          title: "Ruby, for the Sun",
          text: [
            "In nine gem jewellery it usually takes the middle seat, and the other eight arrange themselves.",
          ],
          picture: {
            name: "ruby",
            alt: "A long red ruby crystal set in white rock",
            caption: "Ruby crystal in calcite, from Vietnam",
          },
        },
        {
          title: "Pearl, for the Moon",
          text: ["The only one of the nine that starts life inside a shell."],
          picture: {
            name: "pearl",
            alt: "Pearls of several colors lying in an open shell",
            caption: "Pearls in an oyster shell",
          },
        },
        {
          title: "Coral, for Mars",
          text: ["Red, branched and from the sea, which is a long way from Indore."],
          picture: {
            name: "coral",
            alt: "Bright red branching coral",
            caption: "Red coral in a museum at Karlsruhe, Germany",
          },
        },
        {
          title: "Emerald, for Mercury",
          text: ["Green enough to pass for the garden part of the address."],
          picture: {
            name: "emerald",
            alt: "Green emerald crystals in brown rock",
            caption: "Emerald crystals from China",
          },
        },
        {
          title: "For Jupiter",
          text: ["Yellow sapphire. The sunny one, though the Sun is already taken."],
          picture: {
            name: "yellow-sapphire",
            alt: "A square cut yellow stone set in a silver ring",
            caption: "A yellow sapphire",
          },
        },
        {
          title: "Diamond, for Venus",
          text: ["Shown here before anyone has cut it, still sitting on its rock."],
          picture: {
            name: "diamond",
            alt: "An uncut diamond crystal on a piece of rock",
            caption: "A diamond crystal from South Africa",
          },
        },
        {
          title: "Blue sapphire, for Saturn",
          text: ["Second sapphire of the set. Nobody has complained."],
          picture: {
            name: "blue-sapphire",
            alt: "A rough blue sapphire crystal",
            caption: "A rough sapphire from China",
          },
        },
        {
          title: "Hessonite, for Rahu",
          text: ["The honey brown garnet, known in Hindi as gomed."],
          picture: {
            name: "hessonite",
            alt: "Brown hessonite garnet crystals on rock",
            caption: "Hessonite garnet",
          },
        },
        {
          title: "Cat's eye, for Ketu",
          text: [
            "The stone is usually chrysoberyl, which may call itself cat's eye without further explanation.",
          ],
          picture: {
            name: "chrysoberyl",
            alt: "A yellowish green chrysoberyl crystal",
            caption: "A chrysoberyl crystal from Brazil, uncut",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Shree comes first",
      lead: "Shree means radiance and good fortune, and goes politely before names. Behind this one is a chemist.",
      offers: [
        { name: "Medicines", detail: "The plain business of a chemist. No gemstones dispensed." },
        {
          name: "Your prescription",
          detail: "Bring the paper. A tablet described as small and white could be anything.",
        },
        { name: "Sunday mornings", detail: "Open from 9 until 2, by its map listing." },
        { name: "A telephone", detail: "99267 78383. Ring to ask whether it is on the shelf." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "ground",
      title: "Nine gems, and nine hospitals",
      lead: "The map marks nine places as hospitals within five hundred metres of the door. Each arrow points the true way.",
      stops: [
        "Suyash Hospital",
        "MGM Medical College",
        ["G.P.O. Indore", "General Post Office"],
        "Shivaji Vatika",
        ["Government Autonomous College Of Dentistry And Hospital", "Dental College"],
        ["Jawaharlal Nehru Stadium", "Nehru Stadium"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "When the counter is lit",
      lead: "G-14, Regency Arcade, Navratan Bagh.",
      note: "Hours are from the shop's map listing. Ring 99267 78383 before a late trip.",
    },
  ],
  ending: { as: "roof", line: "Nine gems and one chemist" },
  address: ["G-14 Regency Arcade, Navratan Bagh", "Indore, Madhya Pradesh 452001"],
  phone: { label: "99267 78383", href: "tel:+919926778383" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/6207129596" },
    { label: "Wikipedia on the nine gems", href: "https://en.wikipedia.org/wiki/Navaratna" },
    { label: "Wikipedia on chrysoberyl", href: "https://en.wikipedia.org/wiki/Chrysoberyl" },
    {
      label: "Wiktionary on shri",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B6%E0%A5%8D%E0%A4%B0%E0%A5%80",
    },
    {
      label: "Wiktionary on bagh",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AC%E0%A4%BE%E0%A4%97%E0%A4%BC",
    },
  ],
};

export default story;
