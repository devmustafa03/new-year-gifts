import type { Story } from "@/story/story";

const story: Story = {
  theme: "walnut",
  photos: "natural",
  opening: "window",
  name: ["Mahaveer Glass", "and Aluminium"],
  town: "Patparganj, Delhi",
  title: "Mahaveer Glass and Aluminium Fabricator, Patparganj",
  description:
    "Aluminium and uPVC windows at Madhu Vihar, Patparganj, a place that went from grain market to apartment blocks full of windows.",
  intro: "A maker of aluminium and uPVC windows and doors at Madhu Vihar, Patparganj.",
  action: { label: "Call the workshop", href: "tel:+919810237622" },
  places: ["Delhi and the Yamuna", "East of the river", "Around Madhu Vihar", "The firm's door"],
  sections: [
    {
      as: "years",
      id: "patparganj",
      menu: "Patparganj",
      on: "deep",
      title: "Patparganj filled up with windows",
      lead: "It used to be known for grain. Then people moved in, and people like to look out.",
      chapters: [
        {
          year: "1700s",
          title: "Sacks, not sashes",
          text: [
            "Patparganj was a busy grain market. Grain was stored here and then ferried over the Yamuna to Delhi.",
          ],
        },
        {
          year: "1990s",
          title: "The blocks go up",
          text: [
            "By now there were apartment blocks all over. Land once set aside for industry went to housing societies. Every flat came with holes in the walls.",
          ],
        },
        {
          year: "1998",
          title: "Someone to fill them",
          text: [
            "That is the year the firm's trade profile gives for its start: glass, metal frames and the knack of making them meet.",
          ],
        },
      ],
    },
    {
      as: "beside",
      id: "jali",
      menu: "Before glass",
      on: "paper",
      title: "Delhi had windows with no glass",
      lead: "A jali is a pierced stone screen. The word means net. It lets in light and air and holds back sun and rain.",
      chapters: [
        {
          title: "Stars at the Qutb",
          text: [
            "The Alai Darwaza of 1305 has some of the earliest carved geometric jalis. No sliding track, and it has managed.",
          ],
          picture: {
            name: "alai-window",
            alt: "An arched window filled with a pale screen of six pointed stars, framed in carved red stone",
            caption: "A window of the Alai Darwaza, Qutb complex",
          },
        },
        {
          title: "Red frame, cool shade",
          text: [
            "A screen like this decides what a room gets. Your glass and aluminium have the same job, with a handle added.",
          ],
          picture: {
            name: "isa-khan-screen",
            alt: "A pierced stone screen set in a red sandstone frame between pale pillars",
            caption: "A screen at Isa Khan's tomb, Delhi",
          },
        },
        {
          title: "Mostly holes",
          text: [
            "This one is sandstone from about 1580. Cleaning it must have been somebody's whole week.",
          ],
          picture: {
            name: "carved-screen",
            alt: "A rectangular stone screen pierced with a fine pattern of small flowers and openings",
            caption: "A Mughal jali, now in a museum at Harvard",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "made",
      menu: "The work",
      on: "deep",
      title: "What goes in the gap today",
      lead: "From the firm's trade listings.",
      offers: [
        { name: "uPVC windows", detail: "And uPVC doors to go with them." },
        { name: "Aluminium windows", detail: "Doors too. The frame is half the window." },
        { name: "Partitions", detail: "One room becomes two without a brick." },
        { name: "Toughened glass", detail: "Glass that has been told to behave." },
        { name: "Glass railings", detail: "Something to lean on with a view through it." },
        { name: "Modular kitchens", detail: "In aluminium." },
      ],
      picture: {
        name: "profile",
        alt: "The cut end of a dark blue metal profile with two rubber seals along its top",
        caption: "A glazing profile, seen end on",
      },
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "The view from Madhu Vihar",
      lead: "No window needed. Every arrow points the true way from the door.",
      stops: [
        "Singla's",
        "Mitra Rangmanch",
        "Bibliotheca",
        "Sai Pyau",
        ["Max Superspeciality Hospital", "Max Hospital"],
        ["IP Extension", "IP Extension metro"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Look one level down",
      lead: "Madhu Vihar, Gali Number 1, near Singla Sweets.",
      note: "The map puts the firm one level below the ground. Ring 98102 37622 if you cannot spot the way in.",
    },
  ],
  ending: { as: "roof", line: "Let the light in" },
  address: ["Gali Number 1, Madhu Vihar", "Near Singla Sweets, Patparganj", "Delhi 110092"],
  phone: { label: "98102 37622", href: "tel:+919810237622" },
  sources: [
    { label: "The firm's map listing", href: "https://www.openstreetmap.org/node/11586192746" },
    {
      label: "The firm on Justdial",
      href: "https://www.justdial.com/Delhi/Mahaveer-Glass-Aluminium-Fabricators-Near-Singla-Sweets-Patparganj/011PXX11-XX11-101005202505-B3N6_BZDET",
    },
    {
      label: "The firm on IndiaMART",
      href: "https://www.indiamart.com/mhaveer-glass/aboutus.html",
    },
    { label: "Wikipedia on Patparganj", href: "https://en.wikipedia.org/wiki/Patparganj" },
    { label: "Wikipedia on the jali", href: "https://en.wikipedia.org/wiki/Jali" },
  ],
};

export default story;
