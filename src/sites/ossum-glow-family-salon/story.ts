import type { Story } from "@/story/story";

const story: Story = {
  theme: "sky",
  photos: "natural",
  opening: "banner",
  name: ["Ossum Glow"],
  town: "Kakkanad, Kochi",
  title: "Ossum Glow Family Salon on Seaport Airport Road, Kochi",
  description:
    "A family salon on Seaport Airport Road in Kochi, in a city whose backwaters have a glow of their own.",
  intro: "A family salon on Seaport Airport Road in Kakkanad, Kochi.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the salon", href: "tel:+919746594259" },
  places: [
    "Kochi and its backwaters",
    "The eastern side of the city",
    "Around Seaport Airport Road",
    "The salon's address",
  ],
  sections: [
    {
      as: "lit",
      id: "water",
      menu: "The water",
      title: "Round here, even water glows",
      text: "On some nights the backwaters at Kumbalangi light up blue. The local word for it is kavaru.",
      picture: {
        name: "kavaru",
        alt: "Dark backwater at night with a blue glow near the bottom and palm trees on the far bank",
        caption: "Kavaru at Kumbalangi",
      },
    },
    {
      as: "beside",
      id: "kavaru",
      menu: "Kavaru",
      on: "paper",
      title: "Small things, doing the work",
      lead: "No switch and no filter. The light is alive, and it likes a little movement.",
      chapters: [
        {
          title: "One cell at a time",
          text: [
            "Sea sparkle is one of the things that does it. Each is a single cell, around a millimetre or less, and it flashes when the water pushes it about.",
          ],
          picture: {
            name: "sea-sparkle",
            alt: "A bright patch of blue light on dark harbour water at night, with boats behind",
            caption: "Sea sparkle in a harbour at Zeebrugge, Belgium",
          },
        },
        {
          title: "Where to look",
          text: [
            "Kumbalangi is an island village about twelve kilometres from the middle of the city. March and April are the months. The rains mostly put it out.",
          ],
          picture: {
            name: "nets",
            alt: "Chinese fishing nets standing over water at sunset under an orange sky",
            caption: "Fishing nets at Kumbalangi",
          },
        },
        {
          title: "Already on screen",
          text: [
            "The 2019 Malayalam film Kumbalangi Nights is set in the village. The water was there first.",
          ],
          picture: {
            name: "island",
            alt: "A small island thick with palm trees in blue water under a clear sky",
            caption: "Palms in Kumbalangi",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "chair",
      menu: "The chair",
      on: "field",
      title: "A glow with an appointment",
      lead: "From the salon's InfoNLive directory listing. Ring to ask what is on today.",
      offers: [
        { name: "Facials", detail: "The indoor answer to a moonlit backwater." },
        { name: "Keratin treatment", detail: "Also listed: hair smoothening." },
        { name: "Colouring", detail: "And styling. Whether to go backwater blue is your call." },
        { name: "Body polishing", detail: "Listed alongside the facials." },
        { name: "Make-up", detail: "With grooming, for days that end in photographs." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Out of the chair, then where?",
      lead: "Each arrow points the true way from the salon's pin on the map.",
      stops: [
        "Paul's Creamery",
        "Chittethukara Auto Stand",
        "CSI Church",
        ["Magic Frames Cinemas, Kakkanad", "Magic Frames Cinemas"],
        ["Kakkanad", "Kakkanad post office"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Ten in the morning till nine",
      lead: "Seaport Airport Road, Kakkanad. One listing puts it above Lenscart Opticals.",
      note: "A Facebook page of this name says Thrippunithura. The map says here. Ring +91 97465 94259 first.",
    },
  ],
  ending: { as: "roof", line: "Off you go, glowing" },
  address: ["Seaport Airport Road", "Kakkanad, Kochi 682037"],
  phone: { label: "+91 97465 94259", href: "tel:+919746594259" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13389622648" },
    { label: "Kaam listing", href: "https://kaam.com/b/ossum-glow-family-salon-kochi" },
    {
      label: "InfoNLive listing",
      href: "https://www.infonlive.com/ernakulam/kakkanad/9132/ossum-glow-family-salon",
    },
    {
      label: "magicpin listing",
      href: "https://magicpin.in/Ernakulam/Mather-Esperanza/Restaurant/Ossum-Glow-Family-Salon/store/1b96a05",
    },
    {
      label: "Onmanorama on kavaru",
      href: "https://www.onmanorama.com/travel/travel-news/2020/03/20/kumbalangi-ernakulam-kochi-bioluminescence.html",
    },
    {
      label: "Wikipedia on sea sparkle",
      href: "https://en.wikipedia.org/wiki/Noctiluca_scintillans",
    },
    { label: "Wikipedia on Kumbalangi", href: "https://en.wikipedia.org/wiki/Kumbalangi" },
  ],
};

export default story;
