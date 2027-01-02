import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "window",
  name: ["D-Sketch", "Architecture"],
  town: "Mongam, Malappuram",
  title: "D-Sketch Architecture, architects at Mongam, Malappuram",
  description:
    "An architecture office on the Mongam road in Malappuram, the district where laterite, the building stone, got its name.",
  intro: "An architecture office on the Kanhirathingal to Mongam road in Malappuram.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the office", href: "tel:+919447357775" },
  places: [
    "Malappuram from above",
    "The road through Mongam",
    "Around the Mongam road",
    "The office door",
  ],
  sections: [
    {
      as: "sheets",
      id: "stone",
      menu: "The stone",
      title: "Named in this district",
      lead: "Before a sketch becomes a wall it needs something to be made of. Malappuram has an answer.",
      chapters: [
        {
          title: "Cut from the ground",
          text: [
            "Laterite is the most abundant building stone in Kerala. It is cut out of the earth in blocks, already the colour of a finished wall.",
          ],
          picture: {
            name: "quarry",
            alt: "Deep red cuttings in the ground with young plants growing in them and fields beyond",
            caption: "An old laterite quarry at Angadipuram",
          },
        },
        {
          title: "Latin for brick",
          text: [
            "Francis Buchanan described the stone in 1807 and called it laterite, from the Latin later, a brick. It is a plain name for a plain good idea.",
          ],
          picture: {
            name: "laterite-brick",
            alt: "A reddish brown block of stone with a pitted surface on a black ground",
            caption: "A laterite block from Angadipuram",
          },
        },
        {
          title: "A monument to it",
          text: [
            "At Angadipuram, in this district, a monument built of laterite marks where he first described it. Few building materials get one.",
          ],
          picture: {
            name: "monument",
            alt: "A tall pillar of dark red blocks with a plaque, standing in dry grass before a yellow building",
            caption: "The laterite monument, Malappuram district",
          },
        },
      ],
    },
    {
      as: "beside",
      id: "house",
      menu: "The house",
      on: "paper",
      title: "Drawn around a patch of sky",
      lead: "The old Kerala nalukettu is four halls around a courtyard. The middle is left out on purpose.",
      chapters: [
        {
          title: "Nadumuttam",
          text: [
            "The courtyard is open to the sky, so light and rain arrive without using the door.",
          ],
          picture: {
            name: "courtyard",
            alt: "A sunken courtyard ringed by carved pillars, lit from above in a dark house",
            caption: "The courtyard of Chazhur Kovilakam, a nalukettu",
          },
        },
        {
          title: "A roof with a job",
          text: [
            "Steep tiled roofs send the monsoon on its way. A drawing that forgets the rain is reminded every June.",
          ],
          picture: {
            name: "veranda",
            alt: "A long veranda with wooden pillars, a wooden rail and a sloping tiled roof",
            caption: "The long front veranda of a nalukettu",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "desk",
      menu: "The sketch",
      on: "deep",
      title: "Sketch first, build after",
      lead: "Sketch goes back to a Greek word for off-hand. A house deserves more than that, even if it starts there.",
      offers: [
        {
          name: "Architecture",
          detail: "The trade on the map, and the second half of the name on this page.",
        },
        {
          name: "An old order of work",
          detail:
            "A sixteenth century Kerala treatise covers plot, directions, measure and rafters.",
        },
        {
          name: "Monday to Saturday",
          detail: "Nine to five by the map listing. Sunday is for admiring other people's roofs.",
        },
        {
          name: "A telephone",
          detail: "94473 57775. Ring with the plot in mind, even if it is only a sketch so far.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "A site plan of the neighbours",
      lead: "Each arrow points the true way from the door. The map also marks five ponds close by.",
      stops: [
        "Federal Bank",
        ["A M Upper Primary School, Mongam", "Upper primary school"],
        "Fish Market",
        "State Bank of India",
        ["Mongam Post Office", "Post office"],
        ["Atlantis Football Arena, Hilltop", "Football arena"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "Bring the idea in",
      lead: "Kanhirathingal Mongam Road, Mongam, Malappuram 673642.",
      note: "Hours are from the map listing. For a long trip, ring 94473 57775 first.",
    },
  ],
  ending: { as: "wall", line: "Now draw yours" },
  address: ["Kanhirathingal Mongam Road", "Mongam, Malappuram 673642"],
  phone: { label: "94473 57775", href: "tel:+919447357775" },
  sources: [
    { label: "The office's map listing", href: "https://www.openstreetmap.org/node/14517477501" },
    {
      label: "Yellow Pages listing",
      href: "https://yellowpages.webindia123.com/d-t/Kerala/Malappuram/D-Sketch-Architecture/19721/",
    },
    { label: "Wikipedia on laterite", href: "https://en.wikipedia.org/wiki/Laterite" },
    { label: "Wikipedia on Angadipuram", href: "https://en.wikipedia.org/wiki/Angadipuram" },
    {
      label: "Wikipedia on Kerala architecture",
      href: "https://en.wikipedia.org/wiki/Architecture_of_Kerala",
    },
    { label: "Wikipedia on the nalukettu", href: "https://en.wikipedia.org/wiki/Nalukettu" },
    {
      label: "Wikipedia on Manushyalaya Chandrika",
      href: "https://en.wikipedia.org/wiki/Manushyalaya_Chandrika",
    },
    { label: "Wiktionary on sketch", href: "https://en.wiktionary.org/wiki/sketch" },
  ],
};

export default story;
