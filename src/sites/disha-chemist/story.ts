import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "sill",
  name: ["Disha", "Chemist"],
  town: "Lal Darwaja, Surat",
  title: "Disha Chemist, medicines at Lal Darwaja in Surat",
  description:
    "A chemist on Lal Darwaja Main Road in Surat, open day and night by its listing. Disha means direction, so here is the true way to everything around it.",
  intro: "A chemist on Lal Darwaja Main Road in Surat, a short walk from the railway station.",
  light: { open: "Open now, and by its listing at every other hour too." },
  action: { label: "Call the chemist", href: "tel:+919510739077" },
  places: [
    "Surat and the Tapi",
    "The old city and the station",
    "Lal Darwaja",
    "The chemist's door",
  ],
  sections: [
    {
      as: "signpost",
      id: "way",
      menu: "The way",
      on: "paper",
      title: "Disha means direction",
      lead: "It is a girl's name, and the word for which way to go. Every arrow here points the true way from the door.",
      stops: [
        ["Param Orthopedic Hospital and Joint Replacement Centre", "Param Hospital"],
        "Nice Children Hospital",
        "Surat City Bus Station (Sitilink)",
        ["Surat", "Surat railway station"],
        "Delhi Gate",
        "Lal Darwaja Flyover",
      ],
    },
    {
      as: "sheets",
      id: "gate",
      menu: "The gate",
      title: "The gate that isn't there",
      lead: "Lal Darwaja means red gate. There is no gate. There is a flyover, and it is doing its best.",
      chapters: [
        {
          title: "Two walls, twelve gates",
          text: [
            "Old Surat stood behind two walls. One was called the shelter of the city, the other the shelter of the world. The city had twelve gates, and this one was the red one.",
          ],
          picture: {
            name: "harbour-1670",
            alt: "Oil painting of sailing ships on a broad river in front of a walled city",
            caption: "The walled city across the water, painted in Holland around 1670",
          },
        },
        {
          title: "The names stayed",
          text: [
            "All twelve gates are gone, and the neighbourhoods still answer to them. Delhi Gate is four hundred metres from the counter. Nobody has seen it lately either.",
          ],
          picture: {
            name: "fort-from-the-bridge",
            alt: "Old photograph of a fort's round tower and walls above a river",
            caption: "Surat Fort from the river bridge, in a book of 1920",
          },
        },
        {
          title: "Then came the trains",
          text: [
            "The railway station was built in 1860. It is a few minutes from here on foot, and its name is written three times, for anyone still unsure.",
          ],
          picture: {
            name: "station-board",
            alt: "Yellow station board reading Surat in Gujarati, Hindi and English",
            caption: "The board at Surat railway station",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Medicine, at any hour",
      lead: "The map marks twenty hospitals within two hundred metres. Somebody has to read the prescriptions.",
      offers: [
        {
          name: "Medicines",
          detail: "It is a chemist. That was the easiest direction on the page.",
        },
        {
          name: "Day and night",
          detail: "Fevers keep no office hours. By its listing, neither does the shop.",
        },
        {
          name: "Your prescription",
          detail: "Bring the paper. Doctors' handwriting is a language they read here daily.",
        },
        {
          name: "A phone that saves a trip",
          detail: "95107 39077. Ask whether it is on the shelf.",
        },
      ],
    },
    {
      as: "row",
      id: "further",
      title: "Three directions, further out",
      stops: [
        {
          picture: {
            name: "breton-tomb",
            alt: "A domed stone tomb with arches and small towers among trees",
          },
          name: "The English cemetery",
          away: "1.1 km north-west",
        },
        {
          picture: {
            name: "fort-today",
            alt: "Stone fort walls under trees on a river bank",
          },
          name: "Surat Castle",
          away: "2.3 km south-west",
        },
        {
          picture: {
            name: "gopi-talav",
            alt: "A round lake with a fountain in the middle of the city, seen from the air",
          },
          name: "Gopi Talav, dug around 1510",
          away: "2.1 km south",
        },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "And this is the door",
      lead: "On Lal Darwaja Main Road, by the flyover.",
      note: "Coming from far, or very late? Ring first, and let the phone do the walking.",
    },
  ],
  ending: { as: "roof", line: "Now you know the way" },
  address: ["1 Lal Darwaja Main Road", "Surat, Gujarat 395003"],
  phone: { label: "95107 39077", href: "tel:+919510739077" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13681970301" },
    {
      label: "Wiktionary on disha",
      href: "https://en.wiktionary.org/wiki/%E0%A4%A6%E0%A4%BF%E0%A4%B6%E0%A4%BE",
    },
    {
      label: "Ashleshaa Khurana on Surat's gates",
      href: "https://ashindia-ashlesha.blogspot.com/2011/04/history-of-surats-geography.html",
    },
    { label: "Wikipedia on Surat", href: "https://en.wikipedia.org/wiki/Surat" },
    { label: "Wikipedia on Gopi Talav", href: "https://en.wikipedia.org/wiki/Gopi_Talav" },
  ],
};

export default story;
