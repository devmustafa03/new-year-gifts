import type { Story } from "@/story/story";

const story: Story = {
  theme: "quarry",
  photos: "natural",
  opening: "panel",
  name: ["Uma", "Computer"],
  town: "Mandawali, Delhi",
  title: "Uma Computer, a copy shop on Gurudwara Road, Mandawali, Delhi",
  description:
    "A copy shop on Gurudwara Road in Mandawali Fazalpur, whose name leads to the first computer to measure Everest, who was a man with a pencil.",
  intro: "A copy shop on Gurudwara Road in Mandawali Fazalpur, Delhi.",
  action: { label: "Call the shop", href: "tel:+918506889090" },
  places: ["Delhi and the Yamuna", "East Delhi", "Mandawali Fazalpur", "The shop's door"],
  sections: [
    {
      as: "years",
      id: "computer",
      menu: "Computers",
      on: "paper",
      title: "A computer used to eat lunch",
      lead: "The word meant a person who worked out sums. It was in use for people by 1613.",
      chapters: [
        {
          year: "1831",
          title: "A computer is hired",
          text: [
            "Radhanath Sikdar joined the Great Trigonometrical Survey of India as a computer. The job was to do the sums. No plug required.",
          ],
          picture: {
            name: "baseline",
            alt: "Old print of men, instruments on stands and a long row of tents beside a tall tower",
            caption: "Measuring a survey base line at Calcutta, 1832",
          },
        },
        {
          year: "1852",
          title: "Peak XV",
          text: [
            "Sikdar, by then Chief Computer, is credited with first working out the height of a mountain listed as Peak XV. The answer was 8,839 metres.",
          ],
          picture: {
            name: "sikdar",
            alt: "A round bronze relief of a man in a cap on a post above a lettered plaque, beside a road",
            caption: "Radhanath Sikdar, remembered on a street in Pune",
          },
        },
        {
          year: "1856",
          title: "The world is told",
          text: [
            "The height was announced in March. It was the highest mountain on Earth, and it is now called Everest.",
          ],
          picture: {
            name: "everest",
            alt: "A dark rocky summit streaked with snow, with cloud blowing off it into a blue sky",
            caption: "Everest, seen from Nepal",
          },
        },
      ],
    },
    {
      as: "beside",
      id: "sums",
      menu: "The sums",
      on: "deep",
      title: "Done with triangles",
      lead: "The Survey crossed the land in triangles, and somebody had to calculate them.",
      chapters: [
        {
          title: "Look, then reckon",
          text: ["A theodolite measures angles. The computer turns angles into distances."],
          picture: {
            name: "theodolite",
            alt: "Engraving of a large surveying instrument with a telescope above a wide graduated circle",
            caption: "A great theodolite, used to survey England",
          },
        },
        {
          title: "A country in mesh",
          text: [
            "By 1870 the chart of the work looked like this. Nobody is asking for a photocopy.",
          ],
          picture: {
            name: "survey-chart",
            alt: "Printed map of India covered with chains of small triangles",
            caption: "Index chart of the Great Trigonometrical Survey, 1870",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "name",
      on: "ground",
      title: "Uma, the mountain's daughter",
      text: "In Hindu tradition Uma is a name of Parvati, daughter of Himavan, who is the Himalaya itself. So the two words of this shop's name meet on a mountain.",
      picture: {
        name: "evening",
        alt: "A ridge of snowy Himalayan peaks lit orange by a low sun",
        caption: "Everest and Lhotse at sunset",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "Today the job is copies",
      lead: "Uma Computer is on the map as a copy shop.",
      offers: [
        { name: "Copies", detail: "One original in, as many as you need out." },
        { name: "Bring the paper", detail: "Flat, and the right way up if you are feeling kind." },
        { name: "Ring first", detail: "85068 89090. Ask if your job can be done." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Worked out from the door",
      lead: "Each arrow points the true way from the counter. No theodolite needed.",
      stops: [
        ["Shri Gaurishankar Mandir", "Gaurishankar Mandir"],
        "Masjid Alfatah",
        ["Gurudwara Shri Guru Singh Sabha", "Gurudwara Singh Sabha"],
        "Buddh Bazar",
        "Pratap Library",
        "DDA Park",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Your coordinates",
      lead: "Gurudwara Road, Mandawali Fazalpur, Delhi 110091.",
      note: "No opening hours are listed, so ring 85068 89090 before setting out.",
    },
  ],
  ending: { as: "roof", line: "Worked out to the door" },
  address: ["Gurudwara Road, Mandawali Fazalpur", "Delhi 110091"],
  phone: { label: "85068 89090", href: "tel:+918506889090" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/9677555364" },
    {
      label: "Wikipedia on human computers",
      href: "https://en.wikipedia.org/wiki/Computer_(occupation)",
    },
    {
      label: "Wikipedia on Radhanath Sikdar",
      href: "https://en.wikipedia.org/wiki/Radhanath_Sikdar",
    },
    { label: "Wikipedia on Parvati", href: "https://en.wikipedia.org/wiki/Parvati" },
  ],
};

export default story;
