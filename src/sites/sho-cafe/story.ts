import type { Story } from "@/story/story";

const story: Story = {
  theme: "carmine",
  photos: "natural",
  opening: "sill",
  name: ["SHO"],
  town: "Mandrem, Goa",
  title: "SHO, a Ukrainian cafe on the Ashvem road in Mandrem",
  description:
    "A Ukrainian cafe in Mandrem whose short name is how parts of Ukraine say what. Borscht, dumplings and the way there.",
  intro: "A Ukrainian cafe on the road from Ashvem to Mandrem, in the north of Goa.",
  light: {
    open: "Open until {until} by its listings, {left} from now.",
    closed: "Shut just now. By its listings it opens {when} at {opens}.",
  },
  action: { label: "Call the cafe", href: "tel:+917385559560" },
  places: [
    "North Goa and the sea",
    "The shore at Mandrem",
    "Around the Ashvem road",
    "The cafe's door",
  ],
  sections: [
    {
      as: "lit",
      id: "word",
      menu: "The name",
      on: "deep",
      title: "Sho means what",
      text: "In parts of Ukraine, “sho” is the everyday way to say “what”. A cafe with that name gets asked a good question all day. The answer is mostly soup.",
      picture: {
        name: "sunset",
        alt: "A low orange sun over a calm sea, with dark palms and bushes below",
        caption: "Sunset at Ashwem",
      },
    },
    {
      as: "sheets",
      id: "kitchen",
      menu: "The soup",
      title: "Sho is cooking",
      lead: "Two things from underground do much of the work.",
      chapters: [
        {
          title: "Beetroot, in the red corner",
          text: [
            "In 2022 UNESCO put the culture of Ukrainian borscht cooking on its heritage list. Few soups have papers.",
            "Borscht takes its name from hogweed, which the pot has since politely dropped.",
          ],
          picture: {
            name: "beet",
            alt: "A printed seed catalogue page with a long red beetroot and its green leaves",
            caption: "The Century Beet, from a seed catalogue of 1926",
          },
        },
        {
          title: "Potato, folded in",
          text: [
            "Ukrainian dumplings are called varenyky, and potato is a favourite thing to put in them.",
            "Tradition likens their curve to a young moon. They do not last a whole month.",
          ],
          picture: {
            name: "potato-plant",
            alt: "Coloured drawing of a potato plant in flower with its tubers at the roots",
            caption: "A potato plant, from a French book of 1871",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "paper",
      title: "Sho will you have?",
      lead: "What people who have eaten here write about.",
      offers: [
        {
          name: "Borscht",
          detail: "With meat or without, by one review. Sour cream is its usual company.",
        },
        { name: "Potato dumplings", detail: "Reviewers bring them up. So would you." },
        { name: "Pelmeni", detail: "More dumplings, in case the first ones left any doubt." },
        { name: "Chicken cutlets", detail: "Praised by name in reviews." },
        { name: "Olivier salad", detail: "The potato salad that dresses for parties." },
        { name: "The Sho cocktail", detail: "Rum and port wine, by one listing. Sho indeed." },
      ],
    },
    {
      as: "row",
      id: "outside",
      title: "Sho else is around",
      stops: [
        {
          picture: {
            name: "boat",
            alt: "A white boat with an orange flag pulled up on a sandy beach with low buildings behind",
            caption: "Mandrem Beach",
          },
          name: "A boat on the sand",
          away: "Mandrem Beach",
        },
        {
          picture: {
            name: "bridge",
            alt: "A narrow wooden footbridge over still water leading into palms and trees",
            caption: "A bridge to Mandrem Beach",
          },
          name: "Over the footbridge",
          away: "Beach 420 m from the cafe",
        },
        {
          picture: {
            name: "dawn",
            alt: "Still water between banks of dense trees and palms under a pale sky",
            caption: "Dawn in Mandrem",
          },
          name: "Early, before it opens",
          away: "Mandrem",
        },
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "field",
      title: "Sho time",
      lead: "Afternoons and evenings, with Tuesday off, as its listings have it.",
      note: "The map says eleven at night, other listings say ten. Ring first: +91 73855 59560, or +91 96230 07839 on the map.",
    },
  ],
  ending: { as: "roof", line: "Sho are you waiting for?" },
  address: ["170 Ashvem Mandrem Road", "Mandrem, Goa 403527"],
  phone: { label: "73855 59560", href: "tel:+917385559560" },
  sources: [
    { label: "The cafe's map listing", href: "https://www.openstreetmap.org/node/6117641685" },
    {
      label: "Restaurant Guru and its reviews",
      href: "https://restaurant-guru.in/SHO-CAFE-Mandrem",
    },
    {
      label: "Google reviews of the cafe",
      href: "https://www.google.com/maps/place/SHO+CAFE,+Ashwem,+Mandrem,+Goa+403527,+India/@15.6585339,73.717351,16z",
    },
    { label: "Wiktionary on sho", href: "https://en.wiktionary.org/wiki/%D1%88%D0%BE" },
    { label: "Wikipedia on borscht", href: "https://en.wikipedia.org/wiki/Borscht" },
    { label: "Wikipedia on varenyky", href: "https://en.wikipedia.org/wiki/Varenyky" },
  ],
};

export default story;
