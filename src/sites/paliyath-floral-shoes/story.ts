import type { Story } from "@/story/story";

const story: Story = {
  theme: "orchid",
  photos: "natural",
  opening: "panel",
  name: ["Paliyath", "Floral Shoes"],
  town: "Kunnamkulam",
  title: "Paliyath Floral Shoes on Guruvayur Road, Kunnamkulam",
  description:
    "A shoe shop on Guruvayur Road, Kunnamkulam. Its name says floral, and there is a flower shaped like a shoe.",
  intro: "A shoe shop on Guruvayur Road in Kunnamkulam.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shoe shop", href: "tel:+914885210606" },
  places: [
    "Kunnamkulam country",
    "The town and its roads",
    "Around Guruvayur Road",
    "The shoe shop's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "flower",
      menu: "The flower",
      on: "paper",
      title: "A flower that wears a shoe",
      lead: "Floral comes from the Latin for flower. Some flowers took up footwear long ago.",
      chapters: [
        {
          title: "The slipper orchid",
          text: [
            "One petal folds into a pouch shaped like a slipper. This yellow kind, Paphiopedilum druryi, is a southern Indian original.",
          ],
          picture: {
            name: "golden-slipper",
            alt: "A yellow orchid with dark stripes and a deep rounded pouch, on black",
            caption: "Paphiopedilum druryi, photographed at Kew Gardens",
          },
        },
        {
          title: "One address in the wild",
          text: [
            "It grows wild only in the Agasthyamalai hills, and it is in flower for only part of the year. The rest of the time it keeps its shoes to itself.",
          ],
          picture: {
            name: "whole-plant",
            alt: "An orchid plant with long green leaves and one yellow flower on a tall hairy stem",
            caption: "The whole plant: a cultivated Paphiopedilum druryi",
          },
        },
        {
          title: "Not a shoe to try on",
          text: [
            "An insect that drops into the pouch has to climb out past the pollen, and carries some off. A strict way to treat a visitor.",
          ],
          picture: {
            name: "pouch",
            alt: "Close view of the glossy yellow middle of an orchid, beside the rim of its pouch",
            caption: "The flower up close",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "name",
      on: "deep",
      title: "Even the Latin says slipper",
      text: "Paphiopedilum joins Paphos, a city in Cyprus sacred to Aphrodite, to the Greek word for slipper. None of them grows in Cyprus. Names travel.",
      picture: {
        name: "alpine-plate",
        alt: "Old botanical painting of a slipper orchid with a yellow pouch and long maroon petals",
        caption: "A European lady's slipper, from an alpine flora of 1882",
      },
    },
    {
      as: "ledger",
      id: "shoes",
      menu: "The shop",
      on: "paper",
      title: "The kind you can walk home in",
      lead: "On Guruvayur Road, for feet rather than insects.",
      offers: [
        { name: "Shoes", detail: "The last word of the name, and the point of the visit." },
        { name: "Every day", detail: "9 in the morning to 9 at night, by the map listing." },
        { name: "04885 210606", detail: "Hunting a particular size? Ring before you set out." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Where to walk the new pair",
      lead: "Each arrow points the true way from the door.",
      stops: [
        ["Kunnamkulam Municipal Town Hall", "Town Hall"],
        ["Kunnamkulam New Bus Stand", "New Bus Stand"],
        ["Municipal Childrens Park", "Children's Park"],
        ["Muncipal Library And Reading Room", "Municipal Library"],
        ["jawaharlal indoor stadium,", "Indoor Stadium"],
        "Madhura Kulam",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Step this way",
      lead: "Guruvayur Road, Kunnamkulam.",
      note: "Hours are from the map listing. Ring 04885 210606 before a long trip.",
    },
  ],
  ending: { as: "roof", line: "In full bloom, shoes and all" },
  address: ["Guruvayur Road", "Kunnamkulam, Kerala 680503"],
  phone: { label: "04885 210606", href: "tel:+914885210606" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4332890690" },
    {
      label: "Wikipedia on Paphiopedilum druryi",
      href: "https://en.wikipedia.org/wiki/Paphiopedilum_druryi",
    },
    {
      label: "Wikipedia on slipper orchids",
      href: "https://en.wikipedia.org/wiki/Paphiopedilum",
    },
    { label: "Wiktionary on floral", href: "https://en.wiktionary.org/wiki/floral" },
  ],
};

export default story;
