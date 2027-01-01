import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  photos: "natural",
  opening: "window",
  name: ["Haribhakt", "Printers"],
  town: "Mandawali, Delhi",
  title: "Haribhakt Printers, a copy shop on Buddha Marg, Delhi",
  description:
    "A copy shop at 675 Buddha Marg, Mandawali. The oldest printed book with a date on it is a Buddhist one, made to be copied and given away.",
  intro: "A printing and copying shop at 675 Buddha Marg, Mandawali, in east Delhi.",
  action: { label: "Call the printers", href: "tel:+919811546154" },
  places: ["Delhi and the Yamuna", "East of the river", "Mandawali", "The printers' door"],
  sections: [
    {
      as: "beside",
      id: "first",
      menu: "The first",
      on: "paper",
      title: "A dated page on Buddha's path",
      lead: "Marg means path. The oldest printed book that carries a date is a Buddhist text.",
      chapters: [
        {
          title: "11 May 868",
          text: [
            "The Diamond Sutra was printed from carved blocks on a scroll about five metres long. It is the earliest block print known to bear its date.",
          ],
          picture: {
            name: "sutra-scroll",
            alt: "A long printed scroll with a picture of the Buddha teaching, followed by columns of Chinese text",
            caption: "The opening of the Diamond Sutra of 868",
          },
        },
        {
          title: "Made to be given",
          text: [
            "Its closing lines say Wang Jie had it made for his two parents, “for universal free distribution”. Carve the block once and it prints for everybody. Copies were the whole point.",
          ],
          picture: {
            name: "carved-blocks",
            alt: "Two dark wooden blocks with handles, carved with columns of raised characters",
            caption: "Carved printing blocks in a museum in Daejeon, Korea",
          },
        },
      ],
    },
    {
      as: "strip",
      id: "copies",
      menu: "Copies",
      on: "deep",
      title: "Then everybody wanted copies",
      chapters: [
        {
          title: "1556, a press lands",
          text: [
            "India's first printing press was set up in Goa. It was a long way to come for a print job.",
          ],
          picture: {
            name: "goa-press",
            alt: "An old iron printing machine with a large wheel in a museum",
            caption: "A printing press in the Goa State Museum",
          },
        },
        {
          title: "1907, the photostat",
          text: [
            "Oscar Gregory of Kansas City invented a camera that copied papers. Its trade name, Photostat, became the word for the copy itself.",
            "The copy came out white on black. Things have improved.",
          ],
          picture: {
            name: "old-press",
            alt: "A weathered black printing press on a stand",
            caption: "An old press kept in a museum, an elder of the trade",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Bring one, leave with several",
      lead: "The map lists the shop as a copy shop.",
      offers: [
        { name: "Printing", detail: "It is in the name, which saves asking." },
        { name: "Photocopies", detail: "For the form that wants itself in triplicate." },
        { name: "Two telephone numbers", detail: "98115 46154 and 98115 46152." },
      ],
    },
    {
      as: "lit",
      id: "name",
      on: "deep",
      title: "What the name carries",
      text: "Haribhakt means a devotee of Hari, and it may be a family name. Bhakt grows from a Sanskrit root that means to share out.",
      picture: {
        name: "sanjay-lake",
        alt: "Still water of a lake with trees along the bank",
        caption: "Sanjay Lake, east Delhi",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from the press",
      lead: "Each arrow points the true way from the door. There is a library close by, for reading what others printed.",
      stops: [
        ["Wisteria Play Way School", "Wisteria play school"],
        "Pratap Library",
        "Urdu Study Centre",
        ["Buddh Bazar", "Buddh Bazar market"],
        "DDA Park",
        ["Government Coeducational Senior Secondary School", "Government school"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "The path ends at the counter",
      lead: "675 Buddha Marg, Mandawali.",
      note: "Ring before you come, on 98115 46154.",
    },
  ],
  ending: { as: "roof", line: "Made to be passed on" },
  address: ["675 Buddha Marg", "Mandawali, Delhi 110092"],
  phone: { label: "98115 46154", href: "tel:+919811546154" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12718990591" },
    {
      label: "Wikipedia on the Diamond Sutra",
      href: "https://en.wikipedia.org/wiki/Diamond_Sutra",
    },
    {
      label: "Wikipedia on the printing press",
      href: "https://en.wikipedia.org/wiki/Printing_press",
    },
    {
      label: "Wikipedia on the Photostat",
      href: "https://en.wikipedia.org/wiki/Photostat_machine",
    },
    {
      label: "Wiktionary on bhakt",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AD%E0%A4%95%E0%A5%8D%E0%A4%A4",
    },
  ],
};

export default story;
