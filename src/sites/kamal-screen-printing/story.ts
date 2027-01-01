import type { Story } from "@/story/story";

const story: Story = {
  theme: "linen",
  photos: "natural",
  opening: "window",
  name: ["Kamal Screen", "Printing"],
  town: "New Chandrawal, Delhi",
  title: "Kamal Screen Printing in New Chandrawal, Delhi",
  description:
    "A screen printer on Gali Number 7 in New Chandrawal, Delhi. Kamal means lotus, and a lotus leaf and a printing screen are both particular about where liquid goes.",
  intro: "A screen printing shop on Gali Number 7, New Chandrawal, in north Delhi.",
  action: { label: "Call the printer", href: "tel:+919211361972" },
  places: [
    "Delhi and the Yamuna",
    "North Delhi by the Ridge",
    "New Chandrawal",
    "The printer's door",
  ],
  sections: [
    {
      as: "beside",
      id: "lotus",
      menu: "The lotus",
      on: "paper",
      title: "The lotus keeps water out",
      lead: "Kamal is the Hindi word for lotus. It may also simply be somebody's name, but the leaf is too good to pass up.",
      chapters: [
        {
          title: "Nothing sticks",
          text: [
            "A lotus leaf has a very fine texture that water can hardly hold on to. Drops bead up, roll off and take the dust with them.",
          ],
          picture: {
            name: "lotus-leaf",
            alt: "Large round green lotus leaves with beads of water on them and a small pink flower below",
            caption: "Rain on lotus leaves",
          },
        },
        {
          title: "A screen is choosier",
          text: [
            "A screen printer wants the opposite trick, but only in places. Ink goes through where the design is open and stays out everywhere else. A rubber blade, the squeegee, does the persuading.",
          ],
          picture: {
            name: "lotus-plate",
            alt: "Printed botanical plate of an orange-pink lotus flower, a round leaf, a curled leaf and a seed head",
            caption: "The lotus as Sacred Bean, from a garden book of 1896",
          },
        },
      ],
    },
    {
      as: "sheets",
      id: "stencil",
      menu: "The stencil",
      title: "Before the screen, the knife",
      lead: "In Japan, patterns for cloth were cut into paper. The paper is called on to do a great deal.",
      chapters: [
        {
          title: "Paper that takes a soaking",
          text: [
            "Katagami stencils are made from mulberry bark paper treated with persimmon juice. The result is strong, bends well and shrugs off water. A lotus would approve.",
          ],
          picture: {
            name: "water-stencil",
            alt: "Dark brown paper stencil cut into tight swirling bands like moving water",
            caption: "A Japanese stencil with a water pattern",
          },
        },
        {
          title: "Threads to hold it",
          text: [
            "Where a design is too delicate to hold itself together, fine silk threads are sometimes added. Screens for printing were traditionally silk too. Today they are mostly polyester.",
          ],
          picture: {
            name: "ise-stencil",
            alt: "Brown paper stencil cut in the shape of an open folding fan",
            caption: "A folding fan, cut in an Ise stencil",
          },
        },
        {
          title: "Or a few hairs",
          text: [
            "The museum in Honolulu lists this one as paper and human hair. Somebody was very committed to those chrysanthemums.",
          ],
          picture: {
            name: "hair-stencil",
            alt: "Stencil of round many-petalled flowers and stepped brown shapes over a pale blue ground",
            caption: "A 19th century stencil, Honolulu Museum of Art",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "shop",
      menu: "The shop",
      on: "deep",
      title: "Ink on Gali Number 7",
      lead: "The listing is short. The name says the important part.",
      offers: [
        { name: "Screen printing", detail: "It is in the name. Ask what it can go on." },
        {
          name: "Your design",
          detail: "Bring it along. The stencil can only be as sharp as the drawing.",
        },
        { name: "One call first", detail: "92113 61972. Say how many, what colour and by when." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from the screen",
      lead: "Kamla Nagar next door stands on the old village of Chandrawal. Each arrow here points the true way.",
      stops: [
        ["Community Hall Jawahar Centre", "Jawahar community hall"],
        ["kamla market", "Kamla Market"],
        ["Gouri Hospital Ltd", "Gouri Hospital"],
        "ICICI Bank",
        ["Municipal Corporation of Delhi Primary School", "Primary school"],
        "Canara Bank",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Where the ink gets through",
      lead: "5802, Gali Number 7, New Chandrawal.",
      note: "No opening hours are listed, so ring 92113 61972 before setting out.",
    },
  ],
  ending: { as: "roof", line: "Only where it should" },
  address: ["5802 Gali Number 7", "New Chandrawal, Delhi 110007"],
  phone: { label: "92113 61972", href: "tel:+919211361972" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14292547972" },
    {
      label: "Wiktionary on kamal",
      href: "https://en.wiktionary.org/wiki/%E0%A4%95%E0%A4%AE%E0%A4%B2",
    },
    { label: "Wikipedia on the lotus effect", href: "https://en.wikipedia.org/wiki/Lotus_effect" },
    {
      label: "Wikipedia on screen printing",
      href: "https://en.wikipedia.org/wiki/Screen_printing",
    },
    {
      label: "Cooper Hewitt on katagami",
      href: "https://www.cooperhewitt.org/2019/04/01/martial-iris/",
    },
    {
      label: "Wikipedia on Kamla Nagar",
      href: "https://en.wikipedia.org/wiki/Kamla_Nagar,_New_Delhi",
    },
  ],
};

export default story;
