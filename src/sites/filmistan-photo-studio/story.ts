import type { Story } from "@/story/story";

const story: Story = {
  theme: "marquee",
  photos: "natural",
  opening: "panel",
  name: ["Filmistan", "Photo Studio"],
  town: "Model Basti, Delhi",
  title: "Filmistan Photo Studio, Rani Jhansi Road, Delhi",
  description:
    "A photo studio in Model Basti, Delhi, that shares its name with the old cinema beside it. The screen went dark. The camera next door did not.",
  intro: "A photo studio on Rani Jhansi Road in Model Basti, beside the old Filmistan cinema.",
  action: { label: "Call the studio", href: "tel:+919268572241" },
  places: [
    "Delhi and the Yamuna",
    "North and central Delhi",
    "Around Model Basti",
    "The studio's door",
  ],
  sections: [
    {
      as: "years",
      id: "reel",
      menu: "The name",
      on: "deep",
      title: "The show goes on next door",
      lead: "Filmistan means, near enough, the land of film. The name has had quite a run.",
      chapters: [
        {
          year: "1943",
          title: "A studio in Bombay",
          text: [
            "Filmistan began as a film studio in Goregaon. It made pictures that moved, which was the fashion.",
          ],
          picture: {
            name: "negative",
            alt: "Loops of black and white movie film negative curling off a wound reel",
            caption: "A 35 mm movie negative",
          },
        },
        {
          year: "1957",
          title: "A cinema in Delhi",
          text: [
            "The film company opened its only cinema here, with 854 seats, a corner tower and curves in orange and blue. It lent the house its own name.",
            "The studio's sign gives its opening year too. The Delhi Walla reports that it matches the cinema's.",
          ],
        },
        {
          year: "Today",
          title: "One of them still shoots",
          text: [
            "The cinema closed in the early 2000s, and a side wall still says “Now Showing”. The photo studio beside it carries the name on.",
          ],
          picture: {
            name: "contact-sheet",
            alt: "Black and white contact sheet with rows of small frames of motorcycles, some marked in blue pen",
            caption: "A contact sheet from Surrey, England: one roll, every frame",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "programme",
      menu: "The programme",
      on: "paper",
      title: "Today's programme",
      lead: "The short feature comes first. The Delhi Walla reports a visa photo in two minutes.",
      picture: {
        name: "folding-camera",
        alt: "A folding camera with its black bellows pulled out and a silver top",
        caption: "A folding Agfa camera of an older school",
      },
      offers: [
        { name: "Visa photos", detail: "Two minutes. Shorter than any interval." },
        { name: "Weddings", detail: "The long feature, with a large cast." },
        {
          name: "Birthdays and events",
          detail: "Candles do not wait, so the camera should be ready.",
        },
        { name: "Video shooting", detail: "For moments that refuse to hold still." },
        { name: "Film processing", detail: "Listed on IndiaMART. Ring before bringing a roll." },
      ],
    },
    {
      as: "row",
      id: "screens",
      menu: "Other screens",
      on: "deep",
      title: "Other names in lights",
      lead: "Delhi's other single screen cinemas, open or shut, wear their names out front like a film title.",
      stops: [
        {
          picture: {
            name: "imperial",
            alt: "A red corner cinema with a tall Imperial sign, a man crossing the street and a handcart",
          },
          name: "Imperial",
          away: "Paharganj",
        },
        {
          picture: {
            name: "regal",
            alt: "White columned front of the Regal cinema with a blue name board, posters and people outside",
          },
          name: "Regal",
          away: "Connaught Place",
        },
        {
          picture: {
            name: "westend",
            alt: "A green cinema front with a tall Westend sign, film posters and a busy street",
          },
          name: "Westend, dating from 1935",
          away: "Sadar Bazar",
        },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Look for the blue wall",
      lead: "On Rani Jhansi Road in Model Basti. The map puts the old cinema about sixty metres away.",
      note: "Ring before setting out, on 92685 72241 or 92685 72242.",
    },
  ],
  ending: { as: "roof", line: "Still in the picture" },
  address: ["86-87 Model Basti, Rani Jhansi Road", "Delhi"],
  phone: { label: "92685 72241", href: "tel:+919268572241" },
  sources: [
    { label: "The studio's map listing", href: "https://www.openstreetmap.org/node/11849811732" },
    {
      label: "The Delhi Walla on Filmistan",
      href: "https://thedelhiwalla.blog/2026/12/09/city-landmark-filmistan-cinema-model-basti/",
    },
    { label: "Cinema Treasures", href: "https://cinematreasures.org/theaters/63704" },
    { label: "Deco in Delhi", href: "https://decoindelhi.com/building/filmistan-cinema/" },
    { label: "Wikipedia on Filmistan", href: "https://en.wikipedia.org/wiki/Filmistan" },
    { label: "The studio on IndiaMART", href: "https://www.indiamart.com/filmstan-photo-studio/" },
    { label: "Wiktionary on -stan", href: "https://en.wiktionary.org/wiki/-stan" },
  ],
};

export default story;
