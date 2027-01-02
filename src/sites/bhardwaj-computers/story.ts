import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  photos: "natural",
  opening: "window",
  name: ["Bhardwaj", "Computers"],
  town: "Bhudoli, Neem Ka Thana",
  title: "Bhardwaj Computers, a computer shop in Bhudoli",
  description:
    "A computer shop in Bhudoli near Neem Ka Thana, sharing its name with a sage who found that there is always more to learn.",
  intro: "A computer shop in Bhudoli, near Neem Ka Thana in Rajasthan.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919782801657" },
  places: [
    "Bhudoli and the hills",
    "The fields and the village",
    "Around the shop",
    "The shop's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "handful",
      menu: "The sage",
      title: "Three handfuls",
      lead: "Bhardwaj is a family name, and may simply be the owner's. It is also the name of a great student.",
      chapters: [
        {
          title: "Three lifetimes of study",
          text: [
            "The sage Bharadvaja gave three lifetimes to studying the Vedas. Then Indra showed him three heaps like mountains and took a handful from each.",
            "That much, Indra said, had been learnt. The Vedas are endless. The story is told in the Taittiriya Brahmana.",
          ],
          picture: {
            name: "hills",
            alt: "Wooded hills at dusk with houses among the trees below",
            caption: "The Aravalli hills at Mandawar, Rajasthan",
          },
        },
        {
          title: "Memory, ring by ring",
          text: [
            "Early computers remembered in handfuls too. In core memory, every single bit was a tiny ring threaded on wires.",
          ],
          picture: {
            name: "core-memory",
            alt: "A square frame holding a fine green mesh of wires, above rows of stacked frames",
            caption: "Core memory from a Bull computer, in a Paris museum",
          },
        },
        {
          title: "Never quite enough",
          text: [
            "Then came floppy disks, in eight inches, then five and a quarter, then three and a half. The disks got smaller. The files did not.",
          ],
          picture: {
            name: "floppies",
            alt: "Floppy disks in falling sizes laid side by side, black, orange and blue",
            caption: "Floppy disks, large to small",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "shop",
      menu: "The shop",
      on: "deep",
      title: "Seven to seven, all week",
      lead: "भारद्वाज कंप्यूटर्स on the map. A computer shop at number 004, Bhudoli.",
      offers: [
        { name: "Computers", detail: "It is in the name, in both scripts." },
        { name: "Wi-Fi", detail: "The map listing marks it. No handfuls, just signal." },
        { name: "Twelve hours", detail: "By the listing, 7 am to 7 pm, Sunday included." },
        { name: "A telephone", detail: "97828 01657. Faster than three lifetimes of guessing." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "The rest is out there",
      lead: "Each arrow points the true way from the door.",
      stops: [
        ["Government Hospital, Bhudoli", "Government Hospital"],
        ["Bhoodoli", "Bhudoli village"],
        "Neem Ka Thana",
        ["Nim Ka Thana", "Neem Ka Thana station"],
        ["Dohan river", "Dohan River"],
        "Khandela",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Bring your handful",
      lead: "004 Bhudoli, Neem Ka Thana 332736.",
      note: "A stubborn computer? Ring 97828 01657 before carrying it over.",
    },
  ],
  ending: { as: "wall", line: "There is always more to learn" },
  address: ["004 Bhudoli", "Neem Ka Thana, Rajasthan 332736"],
  phone: { label: "97828 01657", href: "tel:+919782801657" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4458986491" },
    {
      label: "Taittiriya Brahmana 3.10.11, quoted",
      href: "https://jayasreesaranathan.blogspot.com/2012/09/vedics-roots-of-modern-mathematics-part_5.html",
    },
    {
      label: "Wikipedia on core memory",
      href: "https://en.wikipedia.org/wiki/Magnetic-core_memory",
    },
  ],
};

export default story;
