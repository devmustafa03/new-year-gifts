import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "window",
  name: ["Hamza Textiles", "And Readymades"],
  town: "Karumbil, Malappuram",
  title: "Hamza Textiles And Readymades, on the Calicut highway at Karumbil",
  description:
    "A cloth and readymades shop on the Calicut highway in Karumbil, Malappuram. Its address starts with the city that gave calico its name.",
  intro: "Textiles and readymades on the Calicut highway at Karumbil, Malappuram.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+914942480230" },
  places: [
    "Malappuram and the sea",
    "The highway and a river",
    "Around Karumbil",
    "The shop's door",
  ],
  sections: [
    {
      as: "years",
      id: "calico",
      menu: "Calico",
      on: "deep",
      title: "The address starts with a cloth",
      lead: "This is the Calicut highway. Say Calicut slowly to an Englishman and you may get calico.",
      chapters: [
        {
          year: "1572",
          title: "A busy shore",
          text: [
            "A book of city views printed in Europe shows Calicut with ships offshore. The port's fine cotton travelled, and took the port's name along: calico.",
          ],
          picture: {
            name: "calicut-1572",
            alt: "Coloured engraving of a long shoreline town with hills behind and sailing ships in front",
            caption: "Calicut, from Braun and Hogenberg's city views, 1572",
          },
        },
        {
          year: "1700",
          title: "England objects",
          text: [
            "Parliament passed a law against wearing the printed cottons that came from the East.",
          ],
        },
        {
          year: "1721",
          title: "England objects harder",
          text: [
            "A second law banned the wearing of printed and dyed calicoes, with a few exceptions. A lot of trouble to take over some cloth.",
          ],
        },
        {
          year: "1774",
          title: "Cloth wins",
          text: [
            "Parliament lifted the ban for cottons made in Britain. The word calico had never left.",
          ],
        },
      ],
    },
    {
      as: "sheets",
      id: "cotton",
      menu: "The cotton",
      title: "What the fuss was about",
      lead: "One plant, some dye and very patient hands.",
      chapters: [
        {
          title: "It starts in a pod",
          text: [
            "Cotton arrives wrapped round its own seeds. Somebody has to get it out, spin it and weave it before anybody can complain about it.",
          ],
          picture: {
            name: "cotton-plant",
            alt: "Watercolour of a stem with broad green leaves and a pink bud",
            caption: "A cotton stem, watercolour, Wellcome Collection",
          },
        },
        {
          title: "Then the colour",
          text: [
            "This one was painted and dyed on India's Coromandel coast in the early 1700s. England was busy banning cloth like it.",
          ],
          picture: {
            name: "chintz-branch",
            alt: "Painted cotton cloth with a curling red branch bearing large red and blue flowers",
            caption: "Painted cotton from the Coromandel coast, Met Museum",
          },
        },
        {
          title: "Down to the border",
          text: [
            "A whole hill at the foot, a tree growing out of it and a border round the lot. Nobody could call it plain.",
          ],
          picture: {
            name: "chintz-hill",
            alt: "Painted cotton with a rocky mound, a red trunk, many flowers and a red border",
            caption: "The foot of a painted cotton hanging, Met Museum",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The shop",
      on: "paper",
      title: "Perfectly legal",
      lead: "Cloth and ready clothes, on the road that still carries the city's name.",
      offers: [
        { name: "Textiles", detail: "The first promise in the shop's name. Cloth." },
        { name: "Readymades", detail: "Already stitched. No tailor, no waiting." },
        {
          name: "All seven days",
          detail: "9:30 in the morning to 8:30 at night, by the map listing.",
        },
        {
          name: "0494 2480230",
          detail: "Looking for one particular thing? Ring and ask first.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the counter",
      lead: "Each one points the true way from the door.",
      stops: [
        ["Parappan Square Auditorium", "Parappan Square"],
        "State Bank of India",
        ["Al Warda Women's College", "Al Warda College"],
        "Juma Masjid",
        ["GM Upper Primary School Venniyur", "GM School, Venniyur"],
        "Agathi Kulam",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Stop before Calicut",
      lead: "Calicut-Valanchery-Kuttipuram Highway, Karumbil.",
      note: "Hours are from the map listing. On a holiday, ring 0494 2480230 before setting out.",
    },
  ],
  ending: { as: "roof", line: "Good cloth travels" },
  address: ["Calicut-Valanchery-Kuttipuram Highway", "Karumbil, Kerala 676508"],
  phone: { label: "0494 2480230", href: "tel:+914942480230" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4628957796" },
    { label: "Wiktionary on calico", href: "https://en.wiktionary.org/wiki/calico" },
    { label: "Wikipedia on the Calico Acts", href: "https://en.wikipedia.org/wiki/Calico_Acts" },
    { label: "Wikipedia on Kozhikode", href: "https://en.wikipedia.org/wiki/Kozhikode" },
  ],
};

export default story;
