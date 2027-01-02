import type { Story } from "@/story/story";

const tripadvisor =
  "https://www.tripadvisor.com/Restaurant_Review-g3171875-d11664728-Reviews-Palm_Heaven_Marari_Homely_Food-Mararikulam_Alappuzha_District_Kerala.html";

const story: Story = {
  theme: "slate",
  photos: "natural",
  opening: "window",
  name: ["Palmheaven", "Homely Sea Food"],
  town: "Marari Beach, Mararikulam",
  title: "Palmheaven Homely Sea Food at Marari Beach, Mararikulam",
  description:
    "A seafood restaurant at Marari Beach in Mararikulam, and what the word homely is doing in its name.",
  intro: "A seafood restaurant at Marari Beach, Mararikulam, north of Alappuzha.",
  action: { label: "Ring the kitchen", href: "tel:+919539565056" },
  places: [
    "The coast by sea and backwater",
    "The shore at Mararikulam",
    "Around Marari Beach",
    "The restaurant's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "word",
      menu: "The word",
      title: "Homely, the good kind",
      lead: "One word in the name does a lot of work, and not the same work everywhere.",
      chapters: [
        {
          title: "Ask a dictionary",
          text: [
            "Homely means befitting a home, and cosy. In America it can also mean not much to look at. On a beach at lunchtime, the first meaning wins.",
          ],
          picture: {
            name: "rope",
            alt: "A dark rope slung between two palm trunks on sand, with surf behind",
            caption: "Palms and a slack rope on the shore at Mararikulam",
          },
        },
        {
          title: "Who does the cooking",
          text: [
            "The restaurant's Tripadvisor listing gives every dish to the owner's mother. It is hard to be more homely than that.",
          ],
          picture: {
            name: "palms",
            alt: "A long sandy beach edged with coconut palms under a grey sky, with surf to the right",
            caption: "The beach at Mararikulam under cloud",
          },
        },
        {
          title: "And the sea food",
          text: ["The other half of the name has the Laccadive Sea to draw on, a short walk away."],
          picture: {
            name: "fisherman",
            alt: "A person paddling a small craft on a pink sea under heavy clouds",
            caption: "Setting off at sunset from Marari beach",
          },
        },
      ],
    },
    {
      as: "strip",
      id: "catch",
      menu: "The catch",
      on: "paper",
      title: "Sitting for their portraits",
      lead: "Three things from the sea that diners here talk about, drawn long before anyone fried them.",
      chapters: [
        {
          title: "Tuna",
          text: ["Served here as a steak. It sat for this one whole."],
          picture: {
            name: "tuna",
            alt: "Black and white drawing of a tuna seen from the side",
            caption: "A tuna, from The Fishes of India, 1878",
          },
        },
        {
          title: "Sardine",
          text: ["Small, silver and very thoroughly scaled by the artist."],
          picture: {
            name: "sardine",
            alt: "Fine drawing of a sardine seen from the side, every scale marked",
            caption: "An oil sardine, drawn in 1878",
          },
        },
        {
          title: "Squid",
          text: [
            "Calamari on the plate. This one posed in Massachusetts, which is a long way to come.",
          ],
          picture: {
            name: "squid",
            alt: "Tinted drawing of a squid labelled The Common Squid, plate 253",
            caption: "A common squid, published in America in 1884",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "deep",
      title: "What reaches the table",
      lead: "Gathered from travel listings and diners. The sea has its own ideas, so ask what is in today.",
      offers: [
        { name: "Tuna steak", detail: "Fresh, says the travel site Wanderlog." },
        { name: "Sardines", detail: "See portrait above." },
        { name: "Coconut rice", detail: "On a coast with this many palms, no surprise." },
        { name: "Vegetable curry", detail: "Diners write about it too. Not everything here swam." },
        { name: "Masala tea", detail: "For sitting on after, facing the water." },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "field",
      title: "Follow the sound of the surf",
      lead: "Marari Beach, Mararikulam. The map puts the door just back from the sand.",
      note: "Ring before walking over. Listings give two numbers, 95395 65056 and 95442 97108.",
    },
  ],
  ending: {
    as: "picture",
    line: "Come hungry, feel at home",
    picture: {
      name: "boats",
      alt: "Painted fishing boats drawn up on a sandy beach, with people, palms and kites",
      caption: "Boats drawn up on Marari Beach",
    },
  },
  address: ["Marari Beach Road", "Mararikulam, Kerala 688523"],
  phone: { label: "95395 65056", href: "tel:+919539565056" },
  sources: [
    { label: "The restaurant's map listing", href: "https://www.openstreetmap.org/way/622190610" },
    { label: "Tripadvisor on Palm Heaven", href: tripadvisor },
    {
      label: "Wanderlog on Palm Heaven",
      href: "https://wanderlog.com/place/details/2686354/palm-heaven-marari-homely-seafood",
    },
    { label: "Wiktionary on homely", href: "https://en.wiktionary.org/wiki/homely" },
    { label: "Wikipedia on Marari Beach", href: "https://en.wikipedia.org/wiki/Marari_Beach" },
  ],
};

export default story;
