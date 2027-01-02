import type { Story } from "@/story/story";

const story: Story = {
  theme: "tangerine",
  photos: "natural",
  opening: "panel",
  name: ["Zion Digital", "Press"],
  town: "Kanjirappally, Kottayam",
  title: "Zion Digital Press in Kanjirappally, Kottayam",
  description:
    "A digital press in Kanjirappally, in the district where a printer cut round Malayalam letters two centuries ago.",
  intro: "A digital press in Kanjirappally, Kottayam district.",
  action: { label: "Get directions", href: "#visit" },
  places: [
    "The hills of Kottayam district",
    "Kanjirappally",
    "Around the press",
    "The press's door",
  ],
  sections: [
    {
      as: "years",
      id: "letters",
      menu: "The letters",
      on: "paper",
      title: "Round letters, cut down the road",
      lead: "Kottayam, about 38 kilometres west, is where Benjamin Bailey set up a Malayalam press and shaped its type.",
      chapters: [
        {
          year: "1821",
          title: "A press with no letters",
          text: [
            "A press came from England with English type. Malayalam type was not to be had, so Bailey had it made in Kottayam.",
            "He also built a wooden press with local silversmiths, working from descriptions in an encyclopaedia.",
          ],
          picture: {
            name: "bailey-press",
            alt: "A tall dark wooden hand press standing in a passage with green walls",
            caption: "Shown as Bailey's press, at the CMS Press, Kottayam",
          },
        },
        {
          year: "1824",
          title: "Stories first",
          text: ["The first Malayalam book off the CMS Press was a set of stories for children."],
          picture: {
            name: "cms-press",
            alt: "A two storey building with a bust of a man on a black pillar in front",
            caption: "The CMS Press in Kottayam today, with Bailey's bust",
          },
        },
        {
          year: "1846",
          title: "Then a dictionary",
          text: [
            "His dictionary, Malayalam to English, came out this year. Bailey trimmed the type from 1128 pieces to 500, and today's letters still resemble his round ones.",
          ],
          picture: {
            name: "alphabet-1846",
            alt: "A printed table of Malayalam letters beside their Roman equivalents",
            caption: "The letters, from Bailey's dictionary of 1846",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "work",
      menu: "The work",
      title: "No type to cast today",
      lead: "Digital printing, and screen printing by its listing. Sheets run from A4 up to A2.",
      offers: [{ name: "Digital prints" }, { name: "Screen prints" }, { name: "A4 to A2" }],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the press",
      lead: "Each one points the true way from the door. The bus station is about four minutes on foot.",
      stops: [
        ["Kariyil medicals", "Kariyil Medicals"],
        ["St Dominic's H.S.S", "St Dominic's school ground"],
        ["Kanjirappally Post Office", "Post office"],
        ["Kanjirapally", "Bus station"],
        ["Sahrudaya public library & reading room", "Sahrudaya library"],
        ["Kanjirappally Panchayat Town hall", "Town hall"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Bring the file here",
      lead: "Kanjirappally, Kottayam district.",
      note: "One listing says Puthanangady Road. Follow the pin, and ask if in doubt.",
    },
  ],
  ending: { as: "roof", line: "Fit to print" },
  address: ["Kanjirappally", "Kottayam district, Kerala 686507"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/7463515332" },
    {
      label: "Justdial listing",
      href: "https://www.justdial.com/Kottayam/Zion-Digital-Press-Kanjirappara/9999PX481-X481-180207222046-U2N4_BZDET",
    },
    { label: "Wikipedia on the CMS Press", href: "https://en.wikipedia.org/wiki/CMS_Press" },
    { label: "CMS College on the first type", href: "https://cmscollege.ac.in/a12/" },
    {
      label: "Benjamin Bailey Foundation",
      href: "https://www.benjaminbaileyfoundation.org/Benjamin_Bailey.html",
    },
    {
      label: "Onmanorama on the first press",
      href: "https://www.onmanorama.com/lifestyle/news/2021/10/17/when-kerala-got-its-first-printing-press-200-years-ago.html",
    },
    { label: "Wikipedia on Kanjirappally", href: "https://en.wikipedia.org/wiki/Kanjirappally" },
  ],
};

export default story;
