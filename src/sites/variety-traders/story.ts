import type { Story } from "@/story/story";

const story: Story = {
  theme: "walnut",
  photos: "natural",
  opening: "window",
  name: ["Variety", "Traders"],
  town: "Bhiwandi",
  title: "Variety Traders, laminated doors in Bhiwandi",
  description:
    "Variety Traders lists laminated doors and plywood in Bhiwandi. Marathi dār and English door are old cousins, and this page knocks on both.",
  intro: "A seller of laminated doors in Bhiwandi, mapped at Babla compound.",
  action: { label: "Call about a door", href: "tel:+918691831668" },
  places: [
    "Bhiwandi between its rivers",
    "The town and its green lake",
    "Around Babla compound",
    "The mapped spot",
  ],
  sections: [
    {
      as: "beside",
      id: "word",
      menu: "The word",
      on: "paper",
      title: "Say door, say dār",
      lead: "This shop deals in a thing whose name has been in the family for thousands of years.",
      chapters: [
        {
          title: "Dār",
          text: [
            "The Marathi दार comes down from the Sanskrit dvāra. It dropped a v on the way and still shuts properly.",
          ],
          picture: {
            name: "blue-wall-door",
            alt: "A carved wooden double door under a stone ledge, set in a bright blue wall",
            caption: "A door at Singhoda Tanda, Kinwat, Maharashtra",
          },
        },
        {
          title: "Door",
          text: [
            "English door and Sanskrit dvāra go back to one Indo-European ancestor. So does the Persian dar. Nobody has had to change the hinges.",
          ],
          picture: {
            name: "gujarat-door",
            alt: "A tall arched double door with pierced panels and pale inlay on a red frame",
            caption: "Probably from Gujarat, now in the Aga Khan Museum, Toronto",
          },
        },
      ],
    },
    {
      as: "spread",
      id: "doors",
      menu: "The doors",
      on: "deep",
      title: "Doors, in some variety",
      lead: "From the firm's own trade listing. An old museum door stands beside it, not for sale.",
      offers: [
        { name: "3D lamination doors", detail: "Listed with a plywood filling." },
        { name: "CNC doors", detail: "The pattern is cut by a machine that takes instructions." },
        { name: "Designer and printed", detail: "For a door that wants to be looked at first." },
        { name: "Laminate plywood", detail: "Plywood too, for whatever is not yet a door." },
        { name: "Every size", detail: "So says the listing. Bring your measurements." },
      ],
      picture: {
        name: "inlaid-pair",
        alt: "A narrow pair of doors with a scalloped top, covered in a grid of small inlaid flowers",
        caption: "Doors from northern India, 19th century",
      },
    },
    {
      as: "lit",
      id: "looms",
      on: "paper",
      title: "Outside, the town is weaving",
      text: "Bhiwandi has one of India's largest clusters of power looms, and warehouses by the acre. All those rooms need a way in.",
      picture: {
        name: "loom",
        alt: "Close view of pale threads on a loom above yellow wooden beams and a red patterned band",
        caption: "A power loom and its bordered cloth",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Out of the door, which way",
      lead: "Each arrow points the true way from the spot on the map.",
      stops: [
        ["Flyover", "The flyover"],
        ["Shree Krupa Hospital, Thane", "Shree Krupa Hospital"],
        ["Bhiwandi", "Bhiwandi centre"],
        ["Bhivandi Road", "Bhiwandi Road station"],
        "Kalyan Junction",
        "Thane",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Knock at Babla compound",
      lead: "Babla compound, Bhiwandi 421302.",
      note: "Ring first, on 86918 31668 or 84529 57470. Listings differ on the address, so ask the way and today's hours.",
    },
  ],
  ending: { as: "roof", line: "Do close it behind you" },
  address: ["Babla compound", "Bhiwandi, Maharashtra 421302"],
  phone: { label: "86918 31668", href: "tel:+918691831668" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13739719801" },
    { label: "The firm on IndiaMART", href: "https://www.indiamart.com/variety-traders-thane/" },
    {
      label: "Wiktionary on dār",
      href: "https://en.wiktionary.org/wiki/%E0%A4%A6%E0%A4%BE%E0%A4%B0",
    },
    { label: "Wiktionary on door", href: "https://en.wiktionary.org/wiki/door" },
    { label: "Wikipedia on Bhiwandi", href: "https://en.wikipedia.org/wiki/Bhiwandi" },
  ],
};

export default story;
