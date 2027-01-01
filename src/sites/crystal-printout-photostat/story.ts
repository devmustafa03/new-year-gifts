import type { Story } from "@/story/story";

const story: Story = {
  theme: "slate",
  photos: "natural",
  opening: "window",
  name: ["Crystal Printout", "Photostat"],
  town: "University Plaza, Delhi",
  title: "Crystal Printout Photostat at University Plaza, Delhi University",
  description:
    "A printout and photostat shop at University Plaza, Delhi. A page about selenium, named for the Moon, and the copies it helped make.",
  intro: "A printout and photostat shop at University Plaza, by Delhi University.",
  action: { label: "Call the shop", href: "tel:+919811450037" },
  places: ["Delhi and the Yamuna", "North Delhi", "Around University Plaza", "The shop's door"],
  sections: [
    {
      as: "sheets",
      id: "moon",
      menu: "The Moon",
      on: "paper",
      title: "What copies owe to the Moon",
      lead: "The name says Crystal. Older copiers ran on selenium, which has a grey crystal form and a name from the Moon.",
      chapters: [
        {
          title: "Named after a neighbour",
          text: [
            "Selenium was found in 1817 by Jöns Jacob Berzelius and Johan Gottlieb Gahn. It takes its name from selene, the Greek for Moon.",
            "It resembled tellurium, which was already named for the Earth. So the new one got the Moon.",
          ],
          picture: {
            name: "berzelius",
            alt: "A lithograph portrait of a man in a high collar and dark coat, with the name Berzelius below",
            caption: "Berzelius, in a Rijksmuseum print",
          },
        },
        {
          title: "The grey crystal",
          text: [
            "Its steadiest form is a grey crystal, built of atoms wound in long spirals. Light changes how well it carries electricity, as Willoughby Smith found in 1873.",
          ],
          picture: {
            name: "grey-selenium",
            alt: "A computer model in orange of seven spiral chains of atoms, seen end on",
            caption: "A model of grey selenium, looking down the spirals",
          },
        },
        {
          title: "Dark keeps, light lets go",
          text: [
            "The first Xerox drums wore a coat of selenium, the glassy kind. In the dark it held a charge. Where light struck, the charge drained away.",
            "Toner clung to what was left, which was your page. Most drums have since moved on. The Moon has retired gracefully.",
          ],
          picture: {
            name: "moon-face",
            alt: "The full Moon in black and white against a black sky",
            caption: "The near side of the Moon, from spacecraft data",
          },
        },
      ],
    },
    {
      as: "spread",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "Crystal clear, on paper",
      lead: "The name on the map says two things this shop does. Both come out flat and readable.",
      picture: {
        name: "feeder-tray",
        alt: "The paper feeder and trays on top of a large grey photocopier",
        caption: "The feeder on a photocopier, where a stack of pages goes in",
      },
      offers: [
        { name: "Printouts", detail: "The middle name of the shop." },
        { name: "Photostats", detail: "The last name. No moonlight is charged extra." },
        {
          name: "A call first",
          detail: "Ring 98114 50037 with your page count, then walk over.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the Plaza",
      lead: "Each one points the true way from the door. Halls and libraries, all fond of paper.",
      stops: [
        "Tagore Hall",
        "Arts Library",
        "Braille Library",
        ["Vallabhbhai Patel Chest Institute", "The Chest Institute"],
        ["Shri Ram College of Commerce", "SRCC"],
        ["Department of Geology", "Geology, for crystals"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Bring the page to the Plaza",
      lead: "At University Plaza, a few steps from the Arts Library.",
      note: "Hours aren't listed, so ring 98114 50037 before you set out. The Moon keeps its own timetable.",
    },
  ],
  ending: {
    as: "picture",
    line: "Yours, by moonlight",
    picture: {
      name: "moon-from-shuttle",
      alt: "The full Moon low over the blue edge of the Earth, seen from space",
      caption: "The Moon seen from the shuttle Discovery, 1999",
    },
  },
  address: ["University Plaza", "Delhi 110007"],
  phone: { label: "98114 50037", href: "tel:+919811450037" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14064275476" },
    { label: "Wikipedia on selenium", href: "https://en.wikipedia.org/wiki/Selenium" },
    { label: "Wikipedia on xerography", href: "https://en.wikipedia.org/wiki/Xerography" },
  ],
};

export default story;
