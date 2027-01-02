import type { Story } from "@/story/story";

const story: Story = {
  theme: "linen",
  photos: "natural",
  opening: "sill",
  name: ["Europ-Asian", "Center"],
  town: "Bodh Gaya",
  title: "Europ-Asian-Center, a guest house in Miya Bigha, Bodh Gaya",
  description:
    "A guest house in Miya Bigha, Bodh Gaya. Two continents in the name, and the temples of several Asian countries a few minutes from the door.",
  intro: "A guest house in Miya Bigha, Bodh Gaya, with Asia's temples for neighbours.",
  light: {
    open: "Open until {until}, {left} from now, by its map listing.",
    closed: "Shut just now, by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call the guest house", href: "tel:+916312201016" },
  places: ["Gaya and its rivers", "Bodh Gaya beside its river", "The temple lanes", "Miya Bigha"],
  sections: [
    {
      as: "beside",
      id: "europe",
      menu: "Two halves",
      on: "paper",
      title: "How Europe heard the story",
      lead: "The name has two halves. Bodh Gaya, where the Buddha woke, has room for both.",
      chapters: [
        {
          title: "A poem from London",
          text: [
            "In 1879 the English poet Edwin Arnold published The Light of Asia, the life of Prince Siddhartha in verse. It was one of the first books to introduce Buddhism to readers in the West, and it went into more than thirty languages.",
          ],
          picture: {
            name: "edwin-arnold",
            alt: "Portrait of a bearded man in a dark coat",
            caption: "Edwin Arnold, who wrote The Light of Asia",
          },
        },
        {
          title: "Asia builds nearby",
          text: [
            "In 1957 Thailand set up a monastery here. Other countries have temples in town too, each roof in its own manner.",
          ],
          picture: {
            name: "japanese-temple",
            alt: "A wooden temple with a broad curved tiled roof behind clipped shrubs",
            caption: "The Japanese temple, Indosan Nippon, in Bodh Gaya",
          },
        },
        {
          title: "And very large",
          text: [
            "The Great Buddha was consecrated in 1989. It is the neighbour that nobody walks past without looking up.",
          ],
          picture: {
            name: "great-buddha",
            alt: "A huge seated stone Buddha against a blue sky",
            caption: "The Great Buddha statue at Bodh Gaya",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "asia",
      menu: "Next door",
      title: "Asia starts next door",
      lead: "Every arrow points the true way from the door. No passport is checked on the way.",
      stops: [
        ["Taiwanese Temple", "Taiwanese temple"],
        ["Chinese Temple", "Chinese temple"],
        "Shechen Monastery",
        ["Vien-Giak Vietnamese Temple", "Vietnamese temple"],
        "Bangladesh Monastery",
        ["Thai Temple", "Thai temple"],
      ],
    },
    {
      as: "ledger",
      id: "stay",
      menu: "The house",
      on: "field",
      title: "A base between two worlds",
      lead: "Come from either half of the name. The beds do not ask for directions.",
      picture: {
        name: "bhutan-gate",
        alt: "A richly painted doorway with a golden wheel above, up a flight of steps",
        caption: "The Royal Bhutan Monastery, another of the town's doors",
      },
      offers: [
        { name: "A room", detail: "It is a guest house in Miya Bigha." },
        { name: "Ten to ten", detail: "The hours its map listing gives, all seven days." },
        { name: "A landline", detail: "Ring before you set out from far away." },
        { name: "Temples on foot", detail: "Bring shoes that come off easily." },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Miya Bigha, among the temples",
      lead: "In Miya Bigha, Bodh Gaya, a few minutes from several countries.",
      note: "Arriving outside the listed hours? Ring first, from whichever continent.",
    },
  ],
  ending: { as: "roof", line: "And Asia is next door" },
  address: ["Miya Bigha", "Bodh Gaya, Bihar 824231"],
  phone: { label: "0631 220 1016", href: "tel:+916312201016" },
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/3941370727" },
    {
      label: "Wikipedia on The Light of Asia",
      href: "https://en.wikipedia.org/wiki/The_Light_of_Asia",
    },
    {
      label: "Wikipedia on Wat Thai",
      href: "https://en.wikipedia.org/wiki/Wat_Thai_Buddhagaya",
    },
    {
      label: "Wikipedia on the Great Buddha",
      href: "https://en.wikipedia.org/wiki/Great_Buddha_(Bodh_Gaya)",
    },
  ],
};

export default story;
