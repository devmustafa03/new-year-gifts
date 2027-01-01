import type { Story } from "@/story/story";

const story: Story = {
  theme: "slate",
  photos: "natural",
  opening: "window",
  name: ["Aryan", "Photo's"],
  town: "Karve Nagar, Pune",
  title: "Aryan Photo's, the photo shop on Samartha Path in Pune",
  description:
    "A photo shop in Karve Nagar, Pune. It keeps an apostrophe, the mark for belonging, so here is what belongs around it.",
  intro: "A photo shop on Samartha Path, Karve Nagar.",
  action: { label: "Find it", href: "#visit" },
  places: ["Pune and its rivers", "Karve Nagar by the Mutha", "Around Samartha Path", "The shop"],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "The apostrophe stays",
      lead: "An apostrophe says something belongs to somebody. So does a good photograph.",
      chapters: [
        {
          title: "Karve's Nagar",
          text: [
            "This was Hingne. It is now Karve Nagar, in honour of Dhondo Keshav Karve, who opened a home for widows here in 1896 and later a school for women.",
          ],
          picture: {
            name: "karve-hut",
            alt: "A long low stone house with a tiled roof, dark wooden doors and potted plants along its front",
            caption: "Karve Kutir in Pune, the hut where Karve lived",
          },
        },
        {
          title: "The river's view",
          text: [
            "The Mutha runs past. Rajaram Bridge has carried people over it since 2000, and plenty of them must have stopped halfway to take this one.",
          ],
          picture: {
            name: "bridge",
            alt: "A long river bridge on tall pillars with a white steel walkway along one side and street lamps",
            caption: "Rajaram Bridge and its new extension",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "light",
      on: "deep",
      title: "Drawing with light",
      text: "The word photograph is built from Greek for light and for drawing. On a clear day the river hands out the light free. Holding still is still your job.",
      picture: {
        name: "mutha",
        alt: "A narrow river between green banks, with tall buildings and a crane under a blue sky with white clouds",
        caption: "The Mutha from Rajaram Bridge",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Whose photo is it? Yours",
      lead: "What the map and Justdial say about the counter.",
      offers: [
        { name: "Photographs", detail: "It is on the map as a photo shop. Bring a face." },
        {
          name: "Ten years and counting",
          detail: "The business age Justdial gives. That is a lot of people told to look here.",
        },
        { name: "4.4 out of 5", detail: "From 36 ratings on Justdial, when this page was made." },
        {
          name: "Doors from ten",
          detail: "Justdial says it opens at 10 am. Check before you dress up.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Things that belong nearby",
      lead: "Each arrow points the true way from the map spot. The library is four metres off.",
      stops: [
        ["Shabda Sneha Library", "Shabda Sneha Library"],
        "Saraswat Bank",
        ["Major Tathawade Udyan", "Tathawade Udyan"],
        ["Yash Laxmi Numismatic Museum", "Coin museum"],
        "Bhagirathi Children's Hospital",
        ["Chhatrapati Rajaram Maharaj Bridge", "Rajaram Bridge"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Visit",
      on: "deep",
      title: "Come and be developed",
      lead: "Samartha Path is where the map puts the shop.",
      note: "Justdial gives another address: Shop No 5, Girija Shankar Vihar, Karve Nagar Road, next to Mahesh Bank. Ask there if the map's spot has no shop.",
    },
  ],
  ending: { as: "roof", line: "Yours to keep" },
  address: ["Samartha Path", "Karve Nagar, Pune"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/5818757671" },
    {
      label: "Justdial's listing",
      href: "https://www.justdial.com/Pune/Aryan-Photos-Next-to-Mahesh-Bank-Karve-Nagar/020PXX20-XX20-150825120728-H7J8_BZDET/photos",
    },
    {
      label: "Wikipedia on Karve",
      href: "https://en.wikipedia.org/wiki/Dhondo_Keshav_Karve",
    },
    { label: "Wiktionary on photograph", href: "https://en.wiktionary.org/wiki/photograph" },
    {
      label: "The bridge's plaque",
      href: "https://commons.wikimedia.org/wiki/File:Inauguration_plaque_of_Rajaram_Bridge_in_Pune.jpg",
    },
  ],
};

export default story;
