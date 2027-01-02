import type { Story } from "@/story/story";

const story: Story = {
  theme: "quarry",
  photos: "natural",
  opening: "window",
  name: ["R.K. Color", "Studio"],
  town: "Camp, Pune",
  title: "R.K. Color Studio on Sadhu Vaswani Path, Pune",
  description:
    "A copy shop and studio on Sadhu Vaswani Path, Pune, a short walk from the stone the city's distances were measured from.",
  intro: "A copy shop and colour studio on Sadhu Vaswani Path in Pune, by the GPO.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now. By its map listing, opens {when} at {opens}.",
  },
  action: { label: "Call the studio", href: "tel:+918262852529" },
  places: [
    "Pune and its rivers",
    "From the river to the racecourse",
    "Around Sadhu Vaswani Path",
    "The studio's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "zero",
      menu: "Zero",
      on: "paper",
      title: "Next door to kilometre zero",
      lead: "Pune's road distances were set out from a stone at the General Post Office, close by.",
      chapters: [
        {
          title: "The Zero Stone",
          text: [
            "It was set up in 1872 or 1873. The names cut into it are roads out of Poona, from Bangalore to Paud.",
            "Every road on it starts about where the copies do.",
          ],
          picture: {
            name: "zero-stone",
            alt: "Grey stone slab against a wall, cut with gilded words Zero Stone and a list of Poona roads",
            caption: "The Zero Stone at Pune's General Post Office",
          },
        },
        {
          title: "Eight ways out",
          text: [
            "A signpost by the stone repeats the list, with arms for Nasik, Alandi, Sinhgad and the rest. None of them says R.K. Color Studio. An oversight.",
          ],
          picture: {
            name: "stone-markers",
            alt: "Black signpost with white lettered arms pointing to Sholapur, Nasik, Alandi and other places",
            caption: "Direction markers at the Zero Stone",
          },
        },
      ],
    },
    {
      as: "beside",
      id: "survey",
      menu: "The survey",
      on: "deep",
      title: "Before anyone said cheese",
      lead: "About 80 such stones went up after the Great Trigonometrical Survey, which measured India with triangles.",
      chapters: [
        {
          title: "Holding still",
          text: [
            "The survey began in 1802 and ended in 1871. Compare that with a passport photograph.",
          ],
          picture: {
            name: "survey-index",
            alt: "Old map of India covered with a net of fine lines",
            caption: "An index map of the survey to 1860",
          },
        },
        {
          title: "Getting the angle",
          text: [
            "Surveyors climbed towers to see from one point to the next. Photographers have been standing on chairs ever since.",
          ],
          picture: {
            name: "survey-towers",
            alt: "Technical drawing of tall survey towers, in elevation, section and plan",
            caption: "Towers used in the survey, drawn in 1903",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "On paper, and in colour",
      lead: "The map files it as a copy shop. The name says studio.",
      offers: [
        {
          name: "Copies",
          detail: "The map's word for the shop. One original, as many as you need.",
        },
        { name: "Colour", detail: "It is in the name, spelled the short way." },
        {
          name: "Photographs",
          detail: "A directory lists an R K studio on Sadhu Vaswani Road for these.",
        },
        { name: "Video", detail: "Listed there too. Weddings move, after all." },
        { name: "Six days", detail: "Monday to Saturday, 9.30 to 7.30, by the map listing." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Your own signpost",
      lead: "The stone has its arrows. Here are the studio's, each pointing the true way from the door.",
      stops: [
        ["Pune General Post Office", "General Post Office"],
        ["Sadhu Vaswani Statue", "Sadhu Vaswani statue"],
        ["Sasoon Hospital", "Sassoon Hospital"],
        ["Ohel David Synagogue", "Ohel David Synagogue"],
        ["Pune Railway Station Bus Depot", "Station bus depot"],
        ["Lemon Tree Premier Pune", "Lemon Tree hotel"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Distance from zero: short",
      lead: "Sadhu Vaswani Path, Pune 411001.",
      note: "Coming from Bangalore? Ring 82628 52529 first.",
    },
  ],
  ending: { as: "roof", line: "Start from zero" },
  address: ["Sadhu Vaswani Path", "Pune, Maharashtra 411001"],
  phone: { label: "82628 52529", href: "tel:+918262852529" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13954126590" },
    {
      label: "The board at the Zero Stone",
      href: "https://commons.wikimedia.org/wiki/File:Information_board_about_history_of_Pune_Zero_Stone.jpg",
    },
    {
      label: "Rangan Datta on the Zero Stone",
      href: "https://rangandatta.wordpress.com/2023/07/12/pune-zero-stone-a-failed-conservation-and-landscaping-project/",
    },
    {
      label: "Justdial on an R K studio",
      href: "https://www.justdial.com/Pune/R-K-Studio-Opposite-G-P-O-Camp/020PXX20-XX20-000699810020-N9F1_BZDET",
    },
  ],
};

export default story;
