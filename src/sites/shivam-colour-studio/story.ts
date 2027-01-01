import type { Story } from "@/story/story";

const story: Story = {
  theme: "orchid",
  photos: "natural",
  opening: "window",
  name: ["Shivam Colour", "Studio"],
  town: "Harni, Vadodara",
  title: "Shivam Colour Studio, a paint shop in Harni, Vadodara",
  description:
    "A paint shop in Harni, Vadodara, with a studio in its name, in the city where a Maharaja built a painter one.",
  intro: "A paint shop in Harni, Vadodara. Its listing puts it at Shop 8, Aranya Tower.",
  action: { label: "Call the paint shop", href: "tel:+917600810241" },
  places: ["Vadodara and its fields", "North-east Vadodara", "Around Harni", "The shop's spot"],
  sections: [
    {
      as: "lit",
      id: "studio",
      menu: "Studio",
      on: "deep",
      title: "Vadodara has form with studios",
      text: "Maharaja Sayajirao III had Ravi Varma paint for him, and built the painter a studio on the palace estate. A shop that calls itself a Colour Studio is in good company.",
      picture: {
        name: "palace",
        alt: "A long palace with towers and domes beyond a wide paved forecourt under a cloudy sky",
        caption: "Laxmi Vilas Palace, Vadodara",
      },
    },
    {
      as: "sheets",
      id: "before",
      menu: "Before tins",
      title: "Colour, before it came in tins",
      lead: "Painting a wall is now a matter of choosing. Making the colour used to be the hard part.",
      chapters: [
        {
          title: "Blue from a leaf",
          text: [
            "India was the first great home of indigo. The Greek name for the dye simply meant Indian.",
            "The flower is pink, which is no help at all.",
          ],
          picture: {
            name: "indigo-plant",
            alt: "A stalk of small pink and dark red flowers in front of green leaves",
            caption: "Indigofera tinctoria, the indigo plant, grown in Florida",
          },
        },
        {
          title: "Sarkhej was famous for it",
          text: [
            "In the 17th century the village of Sarkhej, by Ahmedabad, was so well known for indigo that the Dutch set up a factory there in 1620.",
          ],
          picture: {
            name: "sarkhej",
            alt: "Old photograph of long stone buildings and palm trees reflected in a wide tank",
            caption: "Sarkhej across its tank, photographed in 1865",
          },
        },
        {
          title: "Shine from an insect",
          text: [
            "Lac is made by a tiny insect. It gave India a red dye, and the world shellac for varnish.",
            "The word lacquer goes back to it too.",
          ],
          picture: {
            name: "shellac",
            alt: "Five small heaps of thin glassy flakes, from pale amber to dark red-brown",
            caption: "Shellac flakes in five shades",
          },
        },
      ],
    },
    {
      as: "spread",
      id: "shelf",
      menu: "The shelf",
      on: "paper",
      title: "Now it comes ready mixed",
      lead: "No leaves to soak and no insects to ask. This is what the shop's own listing names.",
      offers: [
        { name: "Asian Paints", detail: "Named in the shop's listing." },
        { name: "Birla Opus", detail: "Named there too. Bring your wall and your doubts." },
        { name: "Accessories", detail: "For the part where the paint has to leave the tin." },
      ],
      picture: {
        name: "pigments",
        alt: "Cones of brightly coloured powder in square wooden trays",
        caption: "Coloured powders on a market stall in Goa",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way to the water",
      lead: "Each arrow points the true way from the shop's spot on the map.",
      stops: [
        "Fabsscoop",
        "Vishwamitri",
        ["Harni Motnath Lake Zone", "Motnath Lake"],
        "Harni Talav",
        "Shivam Park",
        "Harni Primary School",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Bring the colour you mean",
      lead: "Shop 8, Aranya Tower, Sama-Harni Link Road, before Ambe School.",
      note: "The map has it at 8 Saraswati Marg, and listings disagree about the hours. Ring 76008 10241 before setting out.",
    },
  ],
  ending: { as: "roof", line: "Your colour, their studio" },
  address: ["Shop 8, Aranya Tower, Sama-Harni Link Road", "Harni, Vadodara 390024"],
  phone: { label: "76008 10241", href: "tel:+917600810241" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13647220601" },
    {
      label: "The shop's Sulekha listing",
      href: "https://www.sulekha.com/shivam-colour-studio-chhani-road-vadodara-contact-address",
    },
    {
      label: "ThePrint on Ravi Varma in Baroda",
      href: "https://theprint.in/feature/how-the-maharaja-of-baroda-helped-make-raja-ravi-varma-an-artist-of-the-masses/3080231/",
    },
    {
      label: "History of Vadodara on the studio",
      href: "https://historyofvadodara.in/raja-ravi-varma-at-baroda/",
    },
    { label: "Wikipedia on indigo", href: "https://en.wikipedia.org/wiki/Indigo_dye" },
    { label: "Wikipedia on Sarkhej Roza", href: "https://en.wikipedia.org/wiki/Sarkhej_Roza" },
    { label: "Wikipedia on lac", href: "https://en.wikipedia.org/wiki/Lac_(resin)" },
  ],
};

export default story;
