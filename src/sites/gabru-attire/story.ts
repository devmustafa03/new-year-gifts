import type { Story } from "@/story/story";

const story: Story = {
  theme: "marquee",
  photos: "natural",
  opening: "window",
  name: ["Gabru", "Attire"],
  town: "Batala",
  title: "Gabru Attire, a clothes shop in Batala",
  description:
    "A clothes shop on Thatth Batth in Batala. A gabru is a young man, so here he is dressed from the turban down to the jutti.",
  intro: "A clothes shop on Thatth Batth in Batala, open every day.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919779409928" },
  places: ["The fields around Batala", "Batala", "Around Thatth Batth", "The shop's door"],
  sections: [
    {
      as: "beside",
      id: "dress",
      menu: "Head to toe",
      on: "paper",
      title: "One gabru, from the top",
      lead: "Gabru is Punjabi for a young man. Here are four things Punjab might put on him.",
      chapters: [
        {
          title: "The turban",
          text: [
            "Punjabi men traditionally wear it. It goes on first in this list and gets looked at first in any room.",
          ],
          picture: {
            name: "turban",
            alt: "Drawing of two bearded riders in tall wrapped turbans, one horse in front of the other",
            caption: "Sikh riders drawn by Egron Lundgren, about 1857",
          },
        },
        {
          title: "The kurta",
          text: [
            "The traditional Punjabi one is wide, cut straight and falls to the knees. Muktsar's newer cut is slim.",
            "Batala counts cotton ginning and weaving among its trades, so here is the plant.",
          ],
          picture: {
            name: "cotton",
            alt: "Painted botanical plate of a cotton plant with broad leaves and an open boll",
            caption: "A cotton plant, from the Brasiliana Iconográfica",
          },
        },
        {
          title: "The tehmat",
          text: [
            "The Punjabi dhoti: one colour, no border. Give it a border and more colours and it answers to laacha.",
          ],
          picture: {
            name: "waist-wrap",
            alt: "The end of a length of checked red cloth with a striped border",
            caption: "A nobleman's lungi from Sindh, a cousin from down the river",
          },
        },
        {
          title: "The jutti",
          text: ["A pair usually has no left and no right. The feet settle the matter over time."],
          picture: {
            name: "juttis",
            alt: "A pair of red embroidered juttis, one turned over to show the stitched sole",
            caption: "Punjabi juttis at the Bata Shoe Museum, Toronto",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "shop",
      menu: "The shop",
      on: "deep",
      title: "Young man, grand style",
      lead: "The shop is named for the young man. The map names the road beside it Thatth Batth.",
      offers: [
        {
          name: "Gabru",
          detail: "A young man. The same Punjabi word also does for a husband and a bridegroom.",
        },
        {
          name: "Thaath baath",
          detail:
            "Said in Hindi of splendour and grandeur. A fine thing to have outside a clothes shop.",
        },
        {
          name: "Clothes",
          detail: "That is what the map lists here. For sizes and colours, ring.",
        },
        {
          name: "Ten to half past nine",
          detail: "Every day of the week, by the map listing. Late starters are covered.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the door",
      lead: "The map marks eleven hospitals within 400 metres. Should a head turn too fast, help is close.",
      stops: [
        ["Sandhu Hospital and Diabetes Care Centre", "Sandhu Hospital"],
        "Parminder Hospital",
        "Narang Children Hospital",
        ["K.D. Sanan Eye Hospital", "Sanan Eye Hospital"],
        ["Batala", "Middle of Batala"],
        "Dera Baba Nanak Road",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Arrive, then dress",
      lead: "Thatth Batth, Batala. Open daily, ten in the morning to half past nine at night.",
      note: "Looking for one thing in particular? Ring 97794 09928 before setting out.",
    },
  ],
  ending: { as: "wall", line: "Now that is thaath baath" },
  address: ["Thatth Batth", "Batala, Punjab 143505"],
  phone: { label: "97794 09928", href: "tel:+919779409928" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/way/1524886540" },
    {
      label: "Wiktionary on gabhru",
      href: "https://en.wiktionary.org/wiki/%E0%A8%97%E0%A9%B1%E0%A8%AD%E0%A8%B0%E0%A9%82",
    },
    {
      label: "Rekhta on thaat baat",
      href: "https://www.rekhtadictionary.com/meaning-of-thaat-baat",
    },
    {
      label: "Wikipedia on Punjabi clothing",
      href: "https://en.wikipedia.org/wiki/Punjabi_clothing",
    },
    { label: "Wikipedia on the jutti", href: "https://en.wikipedia.org/wiki/Jutti" },
    { label: "Wikipedia on Batala", href: "https://en.wikipedia.org/wiki/Batala" },
  ],
};

export default story;
