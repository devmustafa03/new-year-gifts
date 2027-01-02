import type { Story } from "@/story/story";

const story: Story = {
  theme: "orchid",
  photos: "natural",
  opening: "panel",
  name: ["Reshama's", "Ladies Tailor"],
  town: "Karve Nagar, Pune",
  title: "Reshama's Ladies Tailor, Vithal Mandir Road, Karve Nagar",
  description:
    "A ladies' tailor on Vithal Mandir Road in Karve Nagar, Pune. Resham is silk, so the page follows the thread from the cocoon to the door.",
  intro: "A ladies' tailor on Vithal Mandir Road in Karve Nagar, Pune.",
  action: { label: "Find the shop", href: "#visit" },
  places: [
    "Pune and its rivers",
    "Karve Nagar by the Mutha",
    "Around Vithal Mandir Road",
    "The tailor's door",
  ],
  sections: [
    {
      as: "beside",
      id: "silk",
      menu: "Silk",
      on: "paper",
      title: "A name with silk in it",
      lead: "Resham is the Hindi word for silk. Reshama may simply be somebody's name, but what a name for a tailor.",
      chapters: [
        {
          title: "It starts very small",
          text: [
            "A silkworm wraps itself in one thread, 300 to about 900 metres long. Nobody asks it to take in the waist.",
          ],
          picture: {
            name: "cocoons",
            alt: "Engraving of two fuzzy silkworm cocoons",
            caption: "Silkworm cocoons, from a nineteenth century magazine",
          },
        },
        {
          title: "Then someone unwinds it",
          text: [
            "The thread is reeled off the cocoon. The word resham came to Hindi from Persian, and has held on well.",
          ],
          picture: {
            name: "reeling",
            alt: "Old engraving of women working at silk reels beside a furnace",
            caption: "Reeling silk, engraved in Europe around 1595",
          },
        },
      ],
    },
    {
      as: "years",
      id: "karve",
      menu: "Karve Nagar",
      on: "deep",
      title: "A suburb named for a teacher",
      lead: "Karve Nagar was once Hingne. It took its new name from Dhondo Keshav Karve, who opened doors for women.",
      chapters: [
        {
          year: "1896",
          title: "A home for widows",
          text: [
            "Karve set up a home for widows and girls. Its first student was Parvatibai Athavale, his sister-in-law. Hingne became its address.",
          ],
        },
        {
          year: "1907",
          title: "A school for women",
          text: ["It opened at Hingne too. The suburb was getting used to the idea."],
          picture: {
            name: "karve-statue",
            alt: "Statue of a man in a red cap holding a stick, before a curved green wall",
            caption: "Karve's statue on Karve Road, Pune",
          },
        },
        {
          year: "1916",
          title: "A university",
          text: ["He founded what became SNDT, described as India's first university for women."],
          picture: {
            name: "convocation",
            alt: "Old group photograph of women in saris and men, posed in rows",
            caption: "A convocation of the Women's University, 1940",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The shop",
      on: "paper",
      title: "What the sign promises",
      lead: "The name on the map says the trade plainly enough.",
      offers: [
        {
          name: "Tailoring",
          detail: "Cloth goes in flat and is expected to come out with opinions.",
        },
        { name: "For ladies", detail: "It is the middle word of the name." },
        { name: "Shop No. 1", detail: "First in the numbering at Marygold Apartments." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "field",
      title: "Threads from Shop No. 1",
      lead: "Each arrow points the true way from the door. The snacks are alarmingly close.",
      stops: [
        "Anand Pav Bhaji",
        ["Pune People's Bank", "Pune People's Bank"],
        ["Karve Nagar", "Karve Nagar"],
        "GR Palkar Primary School",
        ["Shabda Sneha Library", "Shabda Sneha Library"],
        ["Chhatrapati Rajaram Maharaj Bridge", "Rajaram Bridge"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Bring the cloth here",
      lead: "Shop No. 1, Marygold Apartments, Shreeman Society, Vithal Mandir Road.",
      note: "Opposite IndusInd Bank, by the map listing. No hours or telephone are listed, so call in.",
    },
  ],
  ending: { as: "wall", line: "Smooth as resham" },
  address: ["Shop No. 1, Marygold Apartments", "Vithal Mandir Road, Karve Nagar", "Pune 411052"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/5839779137" },
    {
      label: "Wiktionary on resham",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B0%E0%A5%87%E0%A4%B6%E0%A4%AE",
    },
    { label: "Wikipedia on the silkworm", href: "https://en.wikipedia.org/wiki/Bombyx_mori" },
    { label: "Wikipedia on Karve", href: "https://en.wikipedia.org/wiki/Dhondo_Keshav_Karve" },
    { label: "Wikipedia on Karve Nagar", href: "https://en.wikipedia.org/wiki/Karvenagar" },
  ],
};

export default story;
