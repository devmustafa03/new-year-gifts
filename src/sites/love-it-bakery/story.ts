import type { Story } from "@/story/story";

const story: Story = {
  theme: "orchid",
  photos: "natural",
  opening: "window",
  name: ["Love It", "Bakery"],
  town: "Vijay Nagar, Indore",
  title: "Love It Bakery in Vijay Nagar, Indore",
  description:
    "A bakery in the Rajat Jayanti Complex, Vijay Nagar. Rajat jayanti means silver jubilee, so here are some anniversaries worth a cake.",
  intro: "A bakery at B 96, Rajat Jayanti Complex, in Vijay Nagar, Indore.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}, by its map listing.",
  },
  action: { label: "Call the bakery", href: "tel:+917000833547" },
  places: ["Indore", "Vijay Nagar", "Around the complex", "The bakery's door"],
  sections: [
    {
      as: "years",
      id: "jubilee",
      menu: "The jubilee",
      on: "paper",
      title: "An address that wants cake",
      lead: "Rajat jayanti means silver jubilee. Whose jubilee is anyone's guess. It seems a shame to waste one.",
      chapters: [
        {
          year: "1",
          title: "Paper",
          text: [
            "A first anniversary is traditionally paper. A first birthday is mostly paper too, once the presents are open. Either one can carry a cake.",
          ],
          picture: {
            name: "first-birthday",
            alt: "Painting of a family around a table with a cake and a baby, a cat on a chair and visitors at the door",
            caption: "Baby's Birthday, painted by Frederick Daniel Hardy in 1867",
          },
        },
        {
          year: "10",
          title: "Tin",
          text: [
            "Ten years is tin. Nobody has ever wanted to eat tin, which is where a bakery comes in.",
          ],
          picture: {
            name: "cake-bearer",
            alt: "Painting of a woman in a blue jacket and full skirt carrying a cake on a tray and placing flowers on it",
            caption: "The birthday cake, painted by Pancraz Körle",
          },
        },
        {
          year: "25",
          title: "Silver",
          text: [
            "This is the one in the complex's own name. Rajat is silver, jayanti is the jubilee.",
          ],
          picture: {
            name: "cake-1818",
            alt: "Painting of iced cake wedges on a plate with green grapes, dried fruit, leaves and a glass",
            caption: "Still life with cake, by Raphaelle Peale, 1818",
          },
        },
        {
          year: "50",
          title: "Gold",
          text: [
            "Fifty is gold. The painter here managed it with one yellow apple and saved the icing for the small cakes.",
          ],
          picture: {
            name: "two-cakes",
            alt: "Painting of a yellow apple and small iced cakes on a plate beside a glass and green leaves",
            caption: "Fruit, cakes and wine, by Raphaelle Peale, 1821",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "What to do with a date",
      lead: "The building has supplied the occasion. The rest is a short errand.",
      offers: [
        { name: "Pick a year", detail: "One, ten, twenty-five, fifty. The others count as well." },
        { name: "Ring the bakery", detail: "70008 33547. Ask what can be baked and by when." },
        { name: "Come to B 96", detail: "Rajat Jayanti Complex. Silver is in the address." },
        { name: "Ten till nine", detail: "The listed hours, every day of the week." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Where to take the box",
      lead: "Each arrow points the true way from the door. A park makes a fair party hall.",
      stops: [
        "Anand Park",
        ["Vijaynagar Post Office", "Vijay Nagar post office"],
        "Softvision College",
        ["Chhatpuja Maidaan", "Chhatpuja Maidan"],
        "Meghdoot Garden",
        "Bank of India",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "The party starts at B 96",
      lead: "B 96, Rajat Jayanti Complex, Vijay Nagar.",
      note: "Bringing a big date with you? Ring 70008 33547 first.",
    },
  ],
  ending: { as: "roof", line: "Many happy returns" },
  address: ["B 96 Rajat Jayanti Complex", "Vijay Nagar, Indore 452010"],
  phone: { label: "70008 33547", href: "tel:+917000833547" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/8482987262" },
    {
      label: "Wiktionary on rajat",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B0%E0%A4%9C%E0%A4%A4",
    },
    {
      label: "Wiktionary on jayanti",
      href: "https://en.wiktionary.org/wiki/%E0%A4%9C%E0%A4%AF%E0%A4%82%E0%A4%A4%E0%A5%80",
    },
    {
      label: "Wikipedia on anniversaries",
      href: "https://en.wikipedia.org/wiki/Wedding_anniversary",
    },
  ],
};

export default story;
