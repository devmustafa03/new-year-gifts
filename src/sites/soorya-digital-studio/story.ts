import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "sill",
  name: ["Soorya", "Digital Studio"],
  town: "Balaramapuram",
  title: "Soorya Digital Studio at Vedivachankovil, Balaramapuram",
  description:
    "A photo studio on the Nagercoil highway near Balaramapuram, named like the sun, which did the printing for an early photograph book.",
  intro: "A photo studio on the Nagercoil highway at Vedivachankovil, near Balaramapuram.",
  action: { label: "Call the studio", href: "tel:+919387466678" },
  places: [
    "Thiruvananthapuram and the coast",
    "Towards Balaramapuram",
    "Around Vedivachankovil",
    "The studio's door",
  ],
  sections: [
    {
      as: "beside",
      id: "sun",
      menu: "The sun",
      on: "paper",
      title: "A book the sun printed",
      lead: "Soorya is the sun. Photograph is Greek for drawing with light. The two have worked together from early on.",
      chapters: [
        {
          title: "Seaweed, 1843",
          text: [
            "Anna Atkins laid seaweed straight on treated paper and let light do the rest. Hers is often counted as the first book illustrated with photographs.",
          ],
          picture: {
            name: "seaweed-print",
            alt: "A white branching seaweed printed on a bright blue page",
            caption: "Seaweed by Anna Atkins, from her book on British algae",
          },
        },
        {
          title: "Then ferns",
          text: [
            "The process is called cyanotype. Sunlight turns the paper a deep blue, and whatever lies on top stays pale. No one had to ask the fern to smile.",
          ],
          picture: {
            name: "fern-print",
            alt: "White fern fronds printed on a pale blue sheet",
            caption: "Ferns by Anna Atkins, a cyanotype",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "tower",
      on: "deep",
      title: "The sun takes five poses",
      text: "In Thiruvananthapuram, around each equinox, the setting sun shows in the windows of the Padmanabhaswamy temple tower, one after another, top to bottom.",
      picture: {
        name: "tower",
        alt: "A tall golden temple tower with a column of openings up its middle, under a grey sky",
        caption: "The eastern face of the temple tower",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The studio",
      on: "paper",
      title: "Your turn in the light",
      lead: "The sun poses twice a year. Everyone else can ring ahead.",
      offers: [
        {
          name: "Photographs",
          detail: "It is a studio, and the name of the job is light.",
        },
        {
          name: "Digital",
          detail: "No seaweed, no waiting for the sun to finish.",
        },
        {
          name: "A number to ring",
          detail: "9387466678. Ask what the studio takes on, and when to come.",
        },
      ],
      picture: {
        name: "junction",
        alt: "A wide road junction with a red signal, shops, palm trees and a hazy sun",
        caption: "Vedivachankovil junction, with the sun on duty",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the studio",
      lead: "Each one points the true way from the door. The nearest goes only 38 metres.",
      stops: [
        ["vedivachan koil", "Vedivachan Kovil"],
        ["E S I Dispensary Balaramapuram", "ESI Dispensary"],
        ["Pallichal Cooperative Bank", "Cooperative Bank"],
        ["Rajeev Gandhi Swimming Pool", "Swimming pool"],
        ["Vedivechankovil Post Office", "Post office"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "The frame is this one",
      lead: "On the Thiruvananthapuram to Nagercoil highway, Balaramapuram.",
      note: "No opening hours are listed. Ring 9387466678 before setting out.",
    },
  ],
  ending: { as: "roof", line: "Hold that pose" },
  address: ["Thiruvananthapuram to Nagercoil Highway", "Balaramapuram, Kerala 695501"],
  phone: { label: "9387466678", href: "tel:+919387466678" },
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/12833696631" },
    {
      label: "Wiktionary on surya",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B8%E0%A5%82%E0%A4%B0%E0%A5%8D%E0%A4%AF",
    },
    { label: "Wiktionary on photograph", href: "https://en.wiktionary.org/wiki/photograph" },
    { label: "Wikipedia on Anna Atkins", href: "https://en.wikipedia.org/wiki/Anna_Atkins" },
    { label: "Wikipedia on the cyanotype", href: "https://en.wikipedia.org/wiki/Cyanotype" },
    {
      label: "ETV Bharat on the temple tower",
      href: "https://www.etvbharat.com/english/bharat/padmanabha-swamy-temple-marvel-when-the-sun-passes-through-all-the-temple-tower-windows-during-sun-set/na20220923203559675675625",
    },
  ],
};

export default story;
