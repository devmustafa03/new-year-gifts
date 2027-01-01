import type { Story } from "@/story/story";

const story: Story = {
  theme: "tangerine",
  photos: "natural",
  opening: "panel",
  name: ["Tadka n", "Tapas"],
  town: "Piplod, Surat",
  title: "Tadka n Tapas, an Indian and Spanish kitchen on Dumas Road, Surat",
  description:
    "A restaurant on Dumas Road in Surat with a name from two kitchens, and the story of what sailed between them.",
  intro: "A restaurant on Dumas Road in Piplod, Surat, with India and Spain in its name.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the restaurant", href: "tel:+912614004321" },
  places: [
    "Surat and the Tapi",
    "Piplod, by the river",
    "Around Dumas Road",
    "The restaurant's door",
  ],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "Hot oil meets a lid",
      lead: "Half the name is Indian and half is Spanish. Neither half is, strictly speaking, a dish.",
      chapters: [
        {
          title: "Tadka",
          text: [
            "Spices wake up for a moment in hot oil or ghee, and the lot is poured into the pot. With dal it often goes on last, just before serving.",
            "It is the only part of dinner that announces itself from the kitchen.",
          ],
          picture: {
            name: "chaunk",
            alt: "Seeds and slivers of red chilli sizzling in oil in a saucepan",
            caption: "A tadka in the making, in olive oil of all things",
          },
        },
        {
          title: "Tapas",
          text: [
            "The word comes from the Spanish for to cover. One story has a waiter in Cádiz laying a slice of ham over a glass to keep the sand out.",
            "The sand lost. So, eventually, did the ham.",
          ],
          picture: {
            name: "tapas-cadiz",
            alt: "Two glasses of pale sherry on a bar with small plates of food",
            caption: "Two glasses and their tapas at a bar in Cádiz",
          },
        },
      ],
    },
    {
      as: "sheets",
      id: "ships",
      menu: "The ships",
      on: "deep",
      title: "The ships got there first",
      lead: "Long before anyone put both words in one name, India and Spain were swapping vegetables the slow way.",
      chapters: [
        {
          title: "Chilli",
          text: [
            "It came from the Americas, and Portuguese traders very likely carried it to India in the sixteenth century.",
            "It settled in so well that a German herbal of 1543 called it Calicut pepper.",
          ],
          picture: {
            name: "calicut-pepper",
            alt: "Old coloured woodcut of a chilli plant hung with red pods",
            caption: "Calicut pepper, as Fuchs labelled the chilli in 1543",
          },
        },
        {
          title: "Tomato",
          text: [
            "The Spanish took it to Europe first. Europeans then introduced it to India, where it slipped into the curry and stayed.",
            "Try telling a tadka to do without it now.",
          ],
          picture: {
            name: "tomatoes",
            alt: "Painting of tomato plants with ribbed red and yellow fruit",
            caption: "Tomatoes, painted on vellum for the Gottorf Codex",
          },
        },
        {
          title: "Potato",
          text: [
            "The Spanish brought it to Europe in the second half of the sixteenth century.",
            "Both kitchens in the name now behave as if they had always had it.",
          ],
          picture: {
            name: "potato",
            alt: "Old watercolour of a potato plant with flowers and tubers",
            caption: "A drawing of a potato plant from 1588, kept in Antwerp",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "field",
      title: "Both halves, one table",
      lead: "Surat was a great seaport by 1514. Trying something from across the sea is an old local habit.",
      offers: [
        {
          name: "Indo Spanish",
          detail: "That is how its own Facebook page puts it: fine dining on a friendly budget.",
        },
        { name: "Lunch", detail: "Every day from 11:30 to 3:30, by its map listing." },
        { name: "Supper", detail: "From 6:30 until midnight. Late enough for either kitchen." },
        { name: "A table by telephone", detail: "0261 400 4321. No ship required." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Landfall on Dumas Road",
      lead: "Each arrow points the true way from the door. The last one points to the Tapi, which knows about ships.",
      stops: [
        "Sunshine Global Hospital",
        "Lancer Army School",
        "Lalbhai Contractor Stadium",
        "PVR Cinema",
        "Rajhans Cinema",
        ["Tapi", "The Tapi"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "Two sittings, every day",
      lead: "G-06 Dumas Road, Surat.",
      note: "Hours are from its map listing. Ring 0261 400 4321 before crossing town.",
    },
  ],
  ending: { as: "roof", line: "Put a lid on it" },
  address: ["G-06 Dumas Road", "Piplod, Surat 395007"],
  phone: { label: "0261 400 4321", href: "tel:+912614004321" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4436381093" },
    { label: "Tadka n Tapas on Facebook", href: "https://www.facebook.com/ckfoodwork/" },
    { label: "Wikipedia on tadka", href: "https://en.wikipedia.org/wiki/Tempering_(spices)" },
    { label: "Wikipedia on tapas", href: "https://en.wikipedia.org/wiki/Tapas" },
    { label: "Wikipedia on the chilli", href: "https://en.wikipedia.org/wiki/Chili_pepper" },
    { label: "Wikipedia on the tomato", href: "https://en.wikipedia.org/wiki/Tomato" },
    { label: "Wikipedia on the potato", href: "https://en.wikipedia.org/wiki/Potato" },
    { label: "Wikipedia on Surat", href: "https://en.wikipedia.org/wiki/Surat" },
  ],
};

export default story;
