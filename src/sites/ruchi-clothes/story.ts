import type { Story } from "@/story/story";

const story: Story = {
  theme: "linen",
  photos: "natural",
  opening: "window",
  name: ["Ruchi", "Clothes"],
  town: "Bajajkhana, Jaora",
  title: "Ruchi Clothes, readymade garments in Bajajkhana, Jaora",
  description:
    "A clothes shop at 32 Bajajkhana, Jaora. Ruchi means taste, and bajaj is an old word for a cloth seller.",
  intro: "A shop for readymade clothes at 32 Bajajkhana, Jaora.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+918103665489" },
  places: ["Jaora and the fields of Malwa", "Jaora town", "Around Bajajkhana", "The shop's roof"],
  sections: [
    {
      as: "beside",
      id: "street",
      menu: "The street",
      on: "paper",
      title: "A street named for cloth",
      lead: "Bazzaz, often said bajaj, is an old word for a draper. A bazzaz khana is the drapers' bazaar.",
      chapters: [
        {
          title: "Bajajkhana",
          text: [
            "So the address already says what is sold here. Ruchi Clothes sells it ready stitched, which saves a trip to the tailor.",
          ],
          picture: {
            name: "red-lining",
            alt: "A long red cloth printed with rows of small flowers in blue, white and yellow",
            caption: "A printed lining made in India in the 17th century",
          },
        },
        {
          title: "Twenty six quarters",
          text: [
            "In 1908 the Imperial Gazetteer counted twenty six quarters in Jaora, with bazaars selling different things. A town that liked to know where to go for what.",
          ],
          picture: {
            name: "agency-map",
            alt: "Old printed map of the states of Central India in yellow",
            caption: "Central India and its states, an Imperial Gazetteer map",
          },
        },
        {
          title: "Cotton next door",
          text: [
            "The same book found cotton sharing first place with jowar in the fields of Jaora State. The cloth sellers never had to explain what it was.",
          ],
          picture: {
            name: "tree-cotton",
            alt: "Coloured etching of a tree cotton stem with leaves, yellow flowers and open bolls",
            caption: "Tree cotton, an etching of about 1807",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "name",
      menu: "The name",
      on: "deep",
      title: "Ruchi means taste",
      text: "It is also a name people give their daughters. Go back to Sanskrit and it grows from a word for shining, with light and colour among its meanings. Handy things to have on a clothes rack.",
      picture: {
        name: "painted-hanging",
        alt: "An old Indian cloth covered edge to edge in a repeating flower pattern",
        caption: "An 18th century hanging from the Coromandel Coast",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The shop",
      on: "paper",
      title: "Taste, ready to wear",
      lead: "The long name for it is readymade garments. The short one is clothes.",
      offers: [
        { name: "Readymade garments", detail: "Already stitched. The tailor may rest." },
        {
          name: "Six days a week",
          detail: "Monday to Saturday, half past eight to half past eight.",
        },
        { name: "Number 32", detail: "In Bajajkhana, where an address doubles as a description." },
        { name: "A call ahead", detail: "81036 65489. Ask before you cross town." },
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Twelve hours of good taste",
      lead: "32 Bajajkhana, Jaora.",
      note: "These are the hours on the map listing. On a festival or a Sunday, ring first: 81036 65489.",
    },
  ],
  ending: { as: "roof", line: "In very good taste" },
  address: ["32 Bajajkhana", "Jaora, Madhya Pradesh 457226"],
  phone: { label: "81036 65489", href: "tel:+918103665489" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/way/513971342" },
    {
      label: "Justdial on the shop",
      href: "https://www.justdial.com/Ratlam/Ruchi-Clothes-Near-Jaora-Jaora/9999P7412-7412-170928203716-T6F4_BZDET",
    },
    {
      label: "Rekhta Dictionary on bazzaz",
      href: "https://www.rekhtadictionary.com/meaning-of-bazzaaz",
    },
    {
      label: "Wiktionary on ruchi",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B0%E0%A5%81%E0%A4%9A%E0%A4%BF",
    },
    {
      label: "Imperial Gazetteer of India, 1908, volume 14",
      href: "https://www.burmalibrary.org/docs20/Imperial_Gazetteer_of_India-Vol.14-1908-ia-to.pdf",
    },
  ],
};

export default story;
