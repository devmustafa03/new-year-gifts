import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "sill",
  name: ["New Sea Palace", "Houseboats"],
  town: "Dal Lake, Srinagar",
  title: "New Sea Palace Houseboats at Ghat No. 12, Dal Lake",
  description:
    "Houseboats at Ghat No. 12 on Dal Lake, Srinagar: a sea palace with its nearest sea over a thousand kilometres off, doing well without.",
  intro: "Houseboats for guests at Ghat No. 12, on Dal Lake in Srinagar.",
  action: { label: "Call the houseboats", href: "tel:+917006124700" },
  places: [
    "Srinagar and Dal Lake",
    "The city meets the lake",
    "The water by Boulevard Road",
    "The Sea Palace mooring",
  ],
  sections: [
    {
      as: "beside",
      id: "sea",
      menu: "No sea",
      on: "paper",
      title: "A sea palace with no sea",
      lead: "The nearest coast is over a thousand kilometres off. The palace has stayed calm about it.",
      chapters: [
        {
          title: "Sea level, and then some",
          text: [
            "Dal Lake lies about 1,583 metres above the sea. A sailor would need to climb to get here.",
          ],
          picture: {
            name: "open-water",
            alt: "Still blue water reflecting white clouds, with mountains beyond",
            caption: "Open water on Dal Lake",
          },
        },
        {
          title: "Mountains for a horizon",
          text: [
            "The lake has 18 square kilometres of open water. Where a sea would end in sky, this one ends in hills.",
          ],
          picture: {
            name: "evening-hills",
            alt: "Dark calm water running up to steep green hills under an evening sky",
            caption: "Hills at the edge of Dal Lake",
          },
        },
        {
          title: "Lotus, not seaweed",
          text: ["The lake grows lotus, which blooms in July and August. Seaweed was not invited."],
          picture: {
            name: "lotus",
            alt: "Hundreds of round green leaves floating on a lake under low cloud",
            caption: "Leaves spread across Dal Lake",
          },
        },
      ],
    },
    {
      as: "years",
      id: "water",
      menu: "The water",
      on: "deep",
      title: "Even the gardens float",
      lead: "On this lake a boat is not the only thing that can change its address.",
      chapters: [
        {
          year: "1895",
          title: "Vegetables, afloat",
          text: [
            "Floating gardens are mats of plants and earth that can be moved and anchored. Tomatoes, cucumbers and melons grow on them.",
          ],
          picture: {
            name: "floating-garden",
            alt: "Old photograph of three people tending leafy plants beside a narrow wooden boat",
            caption: "Floating gardens on Dal Lake, 1895",
          },
        },
        {
          year: "1981",
          title: "A street of houseboats",
          text: [
            "Houseboats line the far side under the hills, and a shikara waits in front. Each houseboat keeps one to take guests ashore.",
          ],
          picture: {
            name: "shore-1981",
            alt: "A row of houseboats under green hills, seen past a tree, a railing and small boats",
            caption: "Houseboats on Dal Lake, 1981",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "aboard",
      menu: "Aboard",
      on: "paper",
      title: "What the palace comes with",
      lead: "No throne room is listed. These are.",
      offers: [
        {
          name: "A bed on the lake",
          detail: "Houseboats that take guests, moored at Ghat No. 12.",
        },
        {
          name: "Free wifi",
          detail: "By the map listing. Send home a picture of the sea you didn't find.",
        },
        {
          name: "Smoking outside",
          detail: "The map listing says so, and outside here is rather large.",
        },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Make port at Ghat No. 12",
      lead: "Boulevard Road, Dal Lake, Srinagar.",
      note: "Ring 70061 24700 before setting out, to ask about a room and where the shikara meets you.",
    },
  ],
  ending: { as: "roof", line: "Sea or no sea, come aboard" },
  address: ["Ghat No. 12, Boulevard Road", "Dal Lake, Srinagar 190001"],
  phone: { label: "70061 24700", href: "tel:+917006124700" },
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/5393879032" },
    {
      label: "The houseboats' Facebook page",
      href: "https://www.facebook.com/p/New-Sea-Palace-Houseboats-100048997615374/",
    },
    {
      label: "Houseboat Owners Association list",
      href: "https://khboa.com/houseboat-kashmir/?varname=Dal+Lake",
    },
    { label: "Wikipedia on Dal Lake", href: "https://en.wikipedia.org/wiki/Dal_Lake" },
    { label: "Wikipedia on Srinagar", href: "https://en.wikipedia.org/wiki/Srinagar" },
    { label: "Wikipedia on Karachi", href: "https://en.wikipedia.org/wiki/Karachi" },
  ],
};

export default story;
