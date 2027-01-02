import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "banner",
  name: ["Asir", "Store"],
  town: "Moontradaippu",
  title: "Asir Store, hardware at Maruthakulam, Moontradaippu",
  description:
    "Asir Store is a hardware shop on the main road at Maruthakulam, Moontradaippu, in the same countryside where Koonthankulam's birds come to build.",
  intro: "A hardware shop on the main road at Maruthakulam, Moontradaippu.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Find the shop", href: "#visit" },
  places: [
    "Fields and tanks of Tirunelveli",
    "Around Moontradaippu",
    "Maruthakulam and the road",
    "By the shop",
  ],
  sections: [
    {
      as: "beside",
      id: "birds",
      menu: "The birds",
      on: "paper",
      title: "Building season next door",
      lead: "At Koonthankulam, about twelve kilometres south, water birds come in great numbers to nest.",
      chapters: [
        {
          title: "First, a tank",
          text: [
            "Kulam is the Tamil word for a pond or tank. The sanctuary is made of two irrigation tanks, Koonthankulam and Kadankulam.",
          ],
          picture: {
            name: "tank",
            alt: "Brown water with low green islands under a grey sky",
            caption: "Koonthankulam Bird Sanctuary in November",
          },
        },
        {
          title: "Then the arrivals",
          text: [
            "Migrants start coming by December and stay into the summer to breed. Pelicans and painted storks are among them, and neither travels with a toolbox.",
          ],
          picture: {
            name: "pelican",
            alt: "A pelican with a long pouched bill, wings half open, on top of a tree",
            caption: "A spot-billed pelican at Kokkarebellur, Karnataka",
          },
        },
        {
          title: "Good neighbours",
          text: [
            "Villagers count a bird in the yard as good luck, and painted storks have nested even on roofs. The village skips Diwali crackers so the birds will stay.",
          ],
          picture: {
            name: "drowned-trees",
            alt: "Bare branches and green trees standing in flood water",
            caption: "Trees in the water at Koonthankulam",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "nest",
      on: "deep",
      title: "Self-built, sticks only",
      text: "A painted stork's nest starts with sticks, high in a tree. No hinges, no latch, no second coat. People usually ask a little more of a house, which is where a hardware shop comes in.",
      picture: {
        name: "storks",
        alt: "Several storks standing together on nests of sticks in the treetops",
        caption: "Painted storks at their nests in West Bengal",
      },
    },
    {
      as: "spread",
      id: "counter",
      menu: "The shop",
      on: "paper",
      title: "For builders without beaks",
      lead: "The trade is hardware: the small firm things that hold the larger things together.",
      offers: [
        { name: "Hardware", detail: "For the job that a stick and some hope will not finish." },
        { name: "On the main road", detail: "At Maruthakulam, in Moontradaippu." },
        {
          name: "Six days a week",
          detail: "Monday to Saturday, eight to six, by its map listing.",
        },
        { name: "Bring the old one", detail: "The surest way to ask for a part nobody can name." },
      ],
      picture: {
        name: "nails",
        alt: "A heap of nails and tacks of many sizes, in steel, brass and copper colours",
        caption: "Nails of several kinds",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "As the stork points",
      lead: "Each arrow points the true way from the shop. The sanctuary lies to the south.",
      stops: [
        ["Koonthankulam-Kadankulam WLS", "Koonthankulam sanctuary"],
        "Luke Hospital",
        ["Sengulam", "Sengulam station"],
        ["Nanguneri (town)", "Nanguneri"],
        "Tirunelveli",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Land here, Monday to Saturday",
      lead: "Main road, Maruthakulam, Moontradaippu.",
      note: "Sunday is a day off by the map listing.",
    },
  ],
  ending: {
    as: "picture",
    line: "Happy building",
    picture: {
      name: "colony",
      alt: "Many pelicans and storks crowded on the tops of green trees",
      caption: "Pelicans and painted storks nesting at Garapadu, Andhra Pradesh",
    },
  },
  address: ["Main road, Maruthakulam", "Moontradaippu, Tamil Nadu 627151"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14026115201" },
    {
      label: "Wikipedia on Koonthankulam sanctuary",
      href: "https://en.wikipedia.org/wiki/Koonthankulam_Bird_Sanctuary",
    },
    {
      label: "SNHC Journal on its winged visitors",
      href: "https://snhcjournal.com/june-aug-2022/the-sanctuary-of-winged-visitors/",
    },
    {
      label: "Roaming Owls on Koonthankulam",
      href: "https://roamingowls.com/2019/06/20/koonthankulam-bird-sanctuary-tamilnadu-birding/",
    },
    {
      label: "Wikipedia on the painted stork",
      href: "https://en.wikipedia.org/wiki/Painted_stork",
    },
    {
      label: "Oiseaux-birds on its nest",
      href: "https://www.oiseaux-birds.com/card-painted-stork.html",
    },
    {
      label: "Wiktionary on kulam",
      href: "https://en.wiktionary.org/wiki/%E0%AE%95%E0%AF%81%E0%AE%B3%E0%AE%AE%E0%AF%8D",
    },
  ],
};

export default story;
