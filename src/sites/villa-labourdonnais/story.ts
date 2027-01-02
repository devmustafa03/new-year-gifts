import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  photos: "natural",
  opening: "window",
  name: ["Villa", "Labourdonnais"],
  town: "White Town, Puducherry",
  title: "Villa Labourdonnais, a guest house on Rue Labourdonnais",
  description:
    "A guest house at 25 Rue Labourdonnais in Puducherry's White Town, on a street named for a sailor from Saint-Malo.",
  intro: "A guest house, or pension de famille, at 25 Rue Labourdonnais in White Town.",
  action: { label: "Call the villa", href: "tel:+914132229596" },
  places: ["Puducherry and the sea", "The town along the shore", "Around White Town", "Number 25"],
  sections: [
    {
      as: "years",
      id: "sailor",
      menu: "The sailor",
      on: "paper",
      title: "The sailor on the street sign",
      lead: "The house and its street share a name. It belonged to a man who was seldom at home.",
      chapters: [
        {
          year: "1699",
          title: "Born by the water",
          text: [
            "Bertrand-François Mahé de La Bourdonnais was born at Saint-Malo, a port in Brittany. He went to sea while still a boy.",
          ],
          picture: {
            name: "saint-malo",
            alt: "Engraving of a harbour with ships, a walled town across the water and people on the near shore",
            caption: "The port of Saint-Malo, drawn in 1776",
          },
        },
        {
          year: "1718",
          title: "East with the Company",
          text: [
            "He joined the French India Company as a lieutenant. In 1723 he wrote a treatise on how to mast a ship, a subject few guests will raise at breakfast.",
          ],
          picture: {
            name: "portrait",
            alt: "Oval portrait of a man in a curled grey wig and a dark coat, above lines of French text",
            caption: "La Bourdonnais, in a print from the Rijksmuseum",
          },
        },
        {
          year: "1746",
          title: "Off to Madras",
          text: [
            "He sailed against Madras and took it, then quarrelled about it with Dupleix, the governor at Pondicherry. He died in Paris in 1753.",
          ],
          picture: {
            name: "ships",
            alt: "Drawing of three sailing ships named Le Phenix, l'Achille and Le Bourbon",
            caption: "Three of his ships before Madras, drawn in 1746",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "pension",
      on: "deep",
      title: "A pension began as a weighing",
      text: "The Latin pensio meant a payment, weighed out. In French, a pension de famille came to mean a simple hotel, usually with one shared table. Ring to ask about meals here.",
      picture: {
        name: "street",
        alt: "A narrow street under a large leafy tree, with parked motorbikes along a wall",
        caption: "A tree-shaded street in Puducherry",
      },
    },
    {
      as: "ledger",
      id: "rooms",
      menu: "The rooms",
      on: "paper",
      title: "What a sailor never had",
      lead: "A room that stays where you left it. Guests and listings describe these.",
      offers: [
        {
          name: "Simple rooms",
          detail: "With or without air conditioning, by one guest's account.",
        },
        { name: "Hot water", detail: "Not a standard fitting on ships of the line." },
        {
          name: "A small fridge",
          detail: "Listed with the rooms. The ship's biscuit can stay out.",
        },
        { name: "The rooftop", detail: "One guest reported a glimpse of the sea from up there." },
      ],
    },
    {
      as: "beside",
      id: "town",
      menu: "The town",
      on: "deep",
      title: "The town then, the sea now",
      lead: "An old plan, and the shore as it looked not so long ago.",
      chapters: [
        {
          title: "Drawn with a ruler",
          text: [
            "A plan shows Pondicherry as it stood in 1741, five years before the Madras voyage, with the sea along one side.",
          ],
          picture: {
            name: "plan",
            alt: "Old engraved plan of a walled town with a grid of streets beside the sea",
            caption: "Plan of Pondicherry in 1741, from the Rijksmuseum",
          },
        },
        {
          title: "Along the front",
          text: [
            "Goubert Avenue runs by the shore, about two hundred metres from number 25. No mast required.",
          ],
          picture: {
            name: "seafront",
            alt: "A wide walk of red earth beside the sea, with people sitting at the edge and buildings beyond",
            caption: "The seafront at Puducherry in 2011",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Short voyages from the door",
      lead: "One arrow points to Dupleix's statue. Best not to mention it to the name on the house.",
      stops: [
        ["Alliance française Pondichéry", "Alliance française"],
        ["Goubert Avenue (East Boulevard)", "Goubert Avenue"],
        "Parc Dupleix",
        ["Joseph François Dupleix", "Dupleix's statue"],
        "Grand Canal",
        "Bussy Street",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Where to drop anchor",
      lead: "25 Rue Labourdonnais, White Town, Puducherry.",
      note: "Ring before you set out, to ask about a room: 0413 222 9596.",
    },
  ],
  ending: { as: "roof", line: "Ashore at number 25" },
  address: ["25 Rue Labourdonnais", "White Town, Puducherry 605001"],
  phone: { label: "0413 222 9596", href: "tel:+914132229596" },
  sources: [
    { label: "The house's map listing", href: "https://www.openstreetmap.org/node/4361190089" },
    {
      label: "Wanderlog on the guest house",
      href: "https://wanderlog.com/place/details/12367274/villa-labourdonnais-guest-house",
    },
    {
      label: "Britannica, 1911, on La Bourdonnais",
      href: "https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/La_Bourdonnais,_Bertrand_Fran%C3%A7ois,_Count_Mah%C3%A9_de",
    },
    {
      label: "Wikipedia on La Bourdonnais",
      href: "https://en.wikipedia.org/wiki/Bertrand-Fran%C3%A7ois_Mah%C3%A9_de_La_Bourdonnais",
    },
    { label: "Pondy Guide on White Town", href: "https://www.pondyguide.com/discover/white-town" },
    { label: "CNRTL on the word pension", href: "https://www.cnrtl.fr/definition/pension" },
  ],
};

export default story;
