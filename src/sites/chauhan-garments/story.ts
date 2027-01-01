import type { Story } from "@/story/story";

const story: Story = {
  theme: "linen",
  photos: "natural",
  opening: "window",
  name: ["Chauhan", "Garments"],
  town: "Ghumarwin, Bilaspur",
  title: "Chauhan Garments, clothes near the bus stand in Ghumarwin",
  description:
    "Readymade clothes and school uniforms near the bus stand in Ghumarwin, in a district whose old painters took great care over what people wore.",
  intro: "Readymade clothes and school uniforms, near the bus stand in Ghumarwin, Bilaspur.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Closed now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919857538458" },
  places: [
    "The hills and the Sutlej",
    "Ghumarwin and the Seer",
    "The middle of town",
    "Near the bus stand",
  ],
  sections: [
    {
      as: "sheets",
      id: "painted",
      menu: "The paintings",
      on: "paper",
      title: "This district dresses carefully",
      lead: "Bilaspur painters were noting who wore what over three hundred years ago. None of it was readymade.",
      chapters: [
        {
          title: "For him, stripes",
          text: [
            "A fine striped coat, fitted at the arms, and a sash at the middle. He has dressed for being looked at, and the horse has made an effort too.",
          ],
          picture: {
            name: "rider-1685",
            alt: "Miniature painting of a man in a striped coat riding a chestnut horse",
            caption: "Desakh Raga, painted at Bilaspur about 1685 to 1690",
          },
        },
        {
          title: "For her, orange",
          text: [
            "An orange veil, a pink striped skirt and a long flowered band down the front. Nothing matches and all of it works.",
          ],
          picture: {
            name: "orange-veil",
            alt: "Painted woman in an orange veil and a pink striped skirt, holding out her hands",
            caption: "Detail of a Bilaspur painting of about 1640",
          },
        },
        {
          title: "For a raja, layers",
          text: [
            "Raja Devi Chand sits on a terrace while someone else holds the fly whisk. The patterned cushion is nearly as well dressed as he is.",
          ],
          picture: {
            name: "raja-coat",
            alt: "Miniature painting of a seated raja in a long coat on a terrace, with an attendant behind",
            caption: "Raja Devi Chand of Bilaspur, about 1750",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "The whole house, one counter",
      lead: "By the shop's own listing, it deals in all types of readymade garments, and in school uniforms.",
      offers: [
        { name: "Men", detail: "Readymade. No sittings with a court painter required." },
        { name: "Women", detail: "Readymade too. Orange is a matter for you." },
        {
          name: "Children",
          detail: "Who may have outgrown the last one since you started reading.",
        },
        {
          name: "School uniforms",
          detail: "The one outfit where matching everybody else is the point.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from the counter",
      lead: "Old Bilaspur went under the Gobind Sagar when Bhakra Dam filled, and a new town rose above it.",
      stops: [
        ["Civil Hospital, Ghumarwin", "Civil Hospital"],
        "Bilaspur",
        "Gobind Sagar",
        "Naina Devi",
        "Sarkaghat",
        "Bhakra Dam",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come before the fair does",
      lead: "Near the bus stand road, Ghumarwin 174021. Closed on Sundays.",
      note: "Ghumarwin's summer fair fills the banks of the Seer Khad in early April. Sensible people buy their clothes first.",
    },
  ],
  ending: {
    as: "picture",
    line: "Wear it well, Ghumarwin",
    picture: {
      name: "sutlej",
      alt: "The Sutlej river winding between green hills at Bilaspur",
      caption: "The Sutlej, from Bilaspur",
    },
  },
  address: ["Near bus stand road", "Ghumarwin, Himachal Pradesh 174021"],
  phone: { label: "98575 38458", href: "tel:+919857538458" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11273243122" },
    {
      label: "LACMA's Bilaspur paintings on Wikimedia Commons",
      href: "https://commons.wikimedia.org/wiki/Category:Bilaspur_painting",
    },
    {
      label: "Bilaspur district on its old town",
      href: "https://hpbilaspur.nic.in/history/",
    },
    {
      label: "The Tribune on Ghumarwin's summer festival",
      href: "https://www.tribuneindia.com/news/himachal/ghumarwin-summer-festival-kicks-off/",
    },
    {
      label: "Amar Ujala on the fair's April dates",
      href: "https://www.amarujala.com/himachal-pradesh/bilaspur/summer-festival-today-bilaspur-news-c-92-1-ssml1001-157306-2026-04-04",
    },
  ],
};

export default story;
