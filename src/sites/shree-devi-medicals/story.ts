import type { Story } from "@/story/story";

const story: Story = {
  theme: "sky",
  photos: "natural",
  opening: "sill",
  name: ["Shree Devi", "Medicals"],
  town: "Triplicane, Chennai",
  title: "Shree Devi Medicals, a pharmacy in Triplicane",
  description:
    "A pharmacy on Parthasarathy Street in Triplicane, Chennai, open every day by its listing, in a quarter named for a pond of lilies.",
  intro: "A pharmacy at 6 Parthasarathy Street in Triplicane, Chennai.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Open again {when} at {opens}.",
  },
  action: { label: "Call the pharmacy", href: "tel:+917200935169" },
  places: [
    "Chennai and the sea",
    "Triplicane by the Marina",
    "Around Parthasarathy Street",
    "The pharmacy's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "ponds",
      menu: "The ponds",
      on: "paper",
      title: "Named for a pond",
      lead: "Triplicane is Thiruvallikeni, the sacred lily pond. The story of this quarter keeps coming back to water.",
      chapters: [
        {
          title: "The pond in the name",
          text: [
            "The tank in front of the Parthasarathy temple gave the quarter its name. It is called Kairavani, and it is still there.",
          ],
          picture: {
            name: "pond",
            alt: "A still green temple tank with stone steps down to the water",
            caption: "The pond that Triplicane is named after",
          },
        },
        {
          title: "The lily in the name",
          text: [
            "Alli is the lily in Allikeni. Many such ponds are believed to have stood here once, which is a lot of lilies for one neighbourhood.",
          ],
          picture: {
            name: "lily",
            alt: "A pale water lily with a yellow centre standing above its leaves",
            caption: "A water lily, photographed far away in Ho Chi Minh City",
          },
        },
        {
          title: "Ice from other ponds",
          text: [
            "From 1842 to about 1880 the business of a Boston man, Frederic Tudor, sold Madras ice cut from ponds in New England. Its ice house stands by the shore.",
            "It is now Vivekanandar Illam. The ice did not stay.",
          ],
          picture: {
            name: "ice-house",
            alt: "A pale pink round building with rows of arched windows",
            caption: "Vivekanandar Illam, once the Ice House",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "Nine till ten, daily",
      lead: "Those are the hours in the listing, all seven days. The lilies keep no hours at all.",
      offers: [
        { name: "A pharmacy", detail: "Medicines, over a counter on Parthasarathy Street." },
        { name: "Every day of the week", detail: "Sunday included, by the listing." },
        { name: "Thirteen hours", detail: "From morning to well after supper." },
        { name: "A telephone", detail: "72009 35169. Ask before you walk over." },
      ],
      picture: {
        name: "lane",
        alt: "A narrow wet lane between tall houses, with plants and a painted wall",
        caption: "A residential lane in Triplicane",
      },
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Arrows from the counter",
      lead: "Bharati, the Tamil poet, spent his last years in this quarter. His memorial is on the list.",
      stops: [
        ["Triplicane Government Hospital", "Government Hospital"],
        ["Government Kasthurbai Gandhi Hospital's Blood Bank", "Kasturba Gandhi Hospital"],
        ["MA Chidambaram Stadium", "Chidambaram Stadium"],
        ["Chepauk", "Chepauk station"],
        ["Zam Bazaar Market", "Zam Bazaar"],
        ["Mahakavi Subramania Bharati Memorial", "Bharati Memorial"],
      ],
    },
    {
      as: "lit",
      id: "sea",
      on: "deep",
      title: "Then there is the big water",
      text: "The Marina lies along the same shore as the old Ice House. It is much larger than a lily pond and grows far fewer lilies.",
      picture: {
        name: "catamaran",
        alt: "A log catamaran resting on sand with waves breaking behind it",
        caption: "A catamaran on Marina Beach",
      },
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "The door keeps good hours",
      lead: "6 Parthasarathy Street, Triplicane.",
      note: "Hours come from the shop's map listing and may change on holidays. Ring 72009 35169 to be sure.",
    },
  ],
  ending: { as: "roof", line: "Back by the lily pond" },
  address: ["6 Parthasarathy Street", "Triplicane, Chennai 600005"],
  phone: { label: "72009 35169", href: "tel:+917200935169" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4269972191" },
    { label: "Wikipedia on Triplicane", href: "https://en.wikipedia.org/wiki/Triplicane" },
    {
      label: "Wikipedia on the Parthasarathy temple",
      href: "https://en.wikipedia.org/wiki/Parthasarathy_Temple,_Chennai",
    },
    { label: "Wikipedia on Frederic Tudor", href: "https://en.wikipedia.org/wiki/Frederic_Tudor" },
    {
      label: "Wikipedia on Vivekanandar Illam",
      href: "https://en.wikipedia.org/wiki/Vivekanandar_Illam",
    },
    {
      label: "Wikipedia on Subramania Bharati",
      href: "https://en.wikipedia.org/wiki/Subramania_Bharati",
    },
  ],
};

export default story;
