import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  photos: "natural",
  opening: "banner",
  name: ["Janyta", "Photographers"],
  town: "Connaught Place, New Delhi",
  title: "Janyta Photographers, B-6 Connaught Place, New Delhi",
  description:
    "A photo shop at B-6, Connaught Place. A film forum listed it for medium format, 35 mm and slides, so this page follows a roll from counter to envelope.",
  intro: "A photo shop at B-6, Connaught Place, New Delhi.",
  action: { label: "Call about a roll", href: "tel:+919811269234" },
  places: ["Delhi and the Yamuna", "New Delhi around the circle", "Connaught Place", "B-6"],
  sections: [
    {
      as: "poster",
      id: "formats",
      menu: "The film",
      on: "paper",
      title: "Three kinds of film, one counter",
      lead: "A film forum in 2010 said this shop processes and scans all three. Ring before bringing a roll.",
      offers: [
        { name: "Medium format", detail: "The wide roll, backed with paper." },
        { name: "35 mm", detail: "The one with holes down both edges." },
        { name: "Slides", detail: "The picture comes out the right way round, in colour." },
      ],
    },
    {
      as: "sheets",
      id: "roll",
      menu: "The roll",
      title: "What is in your pocket",
      lead: "Before it reaches the counter, a roll keeps to itself.",
      chapters: [
        {
          title: "Eight holes a picture",
          text: [
            "On still cameras, each frame of 35 mm film takes eight perforations and measures 24 by 36 millimetres. The full roll holds 36 of them.",
          ],
          picture: {
            name: "perforations",
            alt: "Strip of black and white film with square holes along both edges, showing houses, trees and a tall building",
            caption: "Two frames of 35 mm film and their perforations",
          },
        },
        {
          title: "Paper for a coat",
          text: [
            "Medium format usually means 120 film, which Kodak brought out in 1901. Paper runs behind it to keep the light off. At six by six, a roll gives about twelve pictures.",
          ],
          picture: {
            name: "rollfilm",
            alt: "A roll of 120 film with brown backing paper printed with three frame sizes",
            caption: "The backing paper of a 120 roll",
          },
        },
        {
          title: "Small windows",
          text: [
            "A slide is the film itself made into a positive, then set in a mount. Hold it to the light and there is the afternoon.",
          ],
          picture: {
            name: "slides",
            alt: "White, yellow and grey slide mounts spread on a pale table, some empty and some holding dark film",
            caption: "Slide mounts for 35 mm film",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "minutes",
      menu: "The minutes",
      on: "paper",
      title: "Twenty four minutes wet",
      lead: "The standard recipe for colour negative film, known as C-41. Slides follow a different one.",
      offers: [
        {
          name: "Developer, 3 min 15 s",
          detail: "At 37.8 degrees. The hidden picture on the film turns into a real one.",
        },
        { name: "Bleach, 6 min 30 s", detail: "Changes the silver so that it can be removed." },
        { name: "Wash, 3 min 15 s", detail: "A bath between baths." },
        { name: "Fixer, 6 min 30 s", detail: "Clears away what light could still spoil." },
        { name: "Wash, 3 min 15 s", detail: "Again. Chemistry is fussy about leftovers." },
        {
          name: "Stabiliser, 1 min 30 s",
          detail: "Then it hangs to dry, and only then the envelope.",
        },
      ],
    },
    {
      as: "lit",
      id: "circle",
      on: "deep",
      title: "Columns, frame after frame",
      text: "Robert Tor Russell designed Connaught Place, built from 1929 to 1933 as circles with open colonnades. Walk round and the columns pass like holes along a strip of film.",
      picture: {
        name: "colonnade",
        alt: "A white two storey building with tall arched windows and shop banners between a long row of columns",
        caption: "A colonnade of Connaught Place",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "While the film is in the dark",
      lead: "Each arrow points the true way from B-6.",
      stops: [
        ["Rajiv Chowk Metro Gate No 1", "Metro gate 1"],
        "Wenger's Deli",
        "Museum of Illusions",
        "Dhoomimal Gallery",
        "India Post",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Bring the roll to B-6",
      lead: "B-6, Connaught Place. The map puts Rajiv Chowk gate 1 sixty metres away.",
      note: "Hours are not listed, and the word on film dates from 2010. Ring 98112 69234 first.",
    },
  ],
  ending: { as: "roof", line: "Collect them at B-6" },
  address: ["B-6, Connaught Place", "New Delhi 110001"],
  phone: { label: "98112 69234", href: "tel:+919811269234" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13834324580" },
    { label: "Directory listing at B-6", href: "https://cypwebtech.com/area/photographers" },
    {
      label: "Film forum on Flickr, 2010",
      href: "https://www.flickr.com/groups/1343327@N24/discuss/72157623507411433",
    },
    { label: "Wikipedia on 135 film", href: "https://en.wikipedia.org/wiki/135_film" },
    { label: "Wikipedia on 120 film", href: "https://en.wikipedia.org/wiki/120_film" },
    { label: "Wikipedia on C-41", href: "https://en.wikipedia.org/wiki/C-41_process" },
    { label: "Wikipedia on E-6 and slides", href: "https://en.wikipedia.org/wiki/E-6_process" },
    {
      label: "Wikipedia on Connaught Place",
      href: "https://en.wikipedia.org/wiki/Connaught_Place,_New_Delhi",
    },
  ],
};

export default story;
