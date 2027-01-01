import type { Story } from "@/story/story";

const story: Story = {
  theme: "tangerine",
  photos: "natural",
  opening: "window",
  name: ["Korner Shope"],
  late: 1,
  town: "Rohini, Delhi",
  title: "Korner Shope, stationery in Sector 11, Rohini",
  description:
    "A stationery shop on Guru Nanak Dev Road in Rohini, spelling its name its own way, as English did for centuries.",
  intro: "A stationery shop on Guru Nanak Dev Road, Sector 11, Rohini, Delhi.",
  action: { label: "Call the shop", href: "tel:+918860838577" },
  places: ["North west Delhi", "Rohini by the canal", "Sector 11", "The shop's roof"],
  sections: [
    {
      as: "years",
      id: "spelling",
      menu: "Spelling",
      on: "paper",
      title: "Shope was a perfectly good word",
      lead: "In Middle English it was one of several ways to write shop. Nobody lost marks.",
      chapters: [
        {
          year: "1386",
          title: "A cook and a shoppe",
          text: [
            "Around this year Chaucer wrote “shoppe” in The Cook's Tale. Writers of Middle English also had shope, schopp, schoop and even ssoppe.",
            "The one over this door is in old company.",
          ],
          picture: {
            name: "chaucer-cook",
            alt: "Painting from a manuscript of a man in a red tunic on horseback, holding a long hook",
            caption: "Chaucer's Cook, from the Ellesmere manuscript",
          },
        },
        {
          year: "1616",
          title: "Even Shakespeare varied",
          text: [
            "Six of his signatures survive, and they do not agree with one another. He wrote Shaksper, Shakspere and Shakspeare, and sometimes cut the name short.",
          ],
          picture: {
            name: "signature-will",
            alt: "The name William Shakspeare handwritten in brown ink on old paper",
            caption: "A signature from his will",
          },
        },
        {
          year: "1755",
          title: "Then came Johnson",
          text: [
            "Printing wanted one spelling for each word, and Samuel Johnson's Dictionary arrived with 42,773 words. Shop won. Shope kept its nerve.",
          ],
          picture: {
            name: "johnson",
            alt: "Engraved portrait of Samuel Johnson sitting in a chair beside a desk",
            caption: "Samuel Johnson, who settled many arguments",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "Paper, spelled any way",
      lead: "Paper things and writing things are the trade. For any one thing, ring first.",
      offers: [
        {
          name: "Stationery",
          detail: "What the shop is listed for. Correct spelling of your order is not required.",
        },
        {
          name: "Three mobile numbers",
          detail: "88608 38577, 82878 71750 and 98717 85721. Somebody should hear one.",
        },
        {
          name: "Ground floor",
          detail: "So the map listing says. No stairs between a forgotten notebook and you.",
        },
        {
          name: "A K and an E",
          detail: "Ask for Korner Shope by name. Say it as usual. Write it as they do.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Nearby",
      on: "paper",
      title: "Spelling tests all around",
      lead: "The map marks kindergartens, schools and colleges close by. Each arrow points the true way.",
      stops: [
        "Footprints",
        "LR College of Advanced Studies",
        "Delhi International Junior School",
        ["VSPK International School (Juniors)", "VSPK Juniors"],
        "Ryan International School",
        "House of Happiness",
        ["Bhagwan Parshuram Institute of Technology", "Parshuram Institute"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Turn the korner",
      lead: "Guru Nanak Dev Road, Sector 11, Rohini.",
      note: "The map has no opening hours for the shop, so ring before you set out: 88608 38577.",
    },
  ],
  ending: {
    as: "picture",
    line: "Keep your own spelling",
    picture: {
      name: "copybook",
      alt: "An old handwritten copy book lying open, its pages filled with lines of script",
      caption: "A copy book of the 1840s, kept in Concord, Massachusetts",
    },
  },
  address: ["Guru Nanak Dev Road, Sector 11", "Rohini, Delhi 110085"],
  phone: { label: "88608 38577", href: "tel:+918860838577" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11446011926" },
    {
      label: "Grammarphobia on shoppe",
      href: "https://grammarphobia.com/blog/2016/06/shoppe.html",
    },
    {
      label: "Wikipedia on Shakespeare's spellings",
      href: "https://en.wikipedia.org/wiki/Spelling_of_Shakespeare%27s_name",
    },
    {
      label: "Wikipedia on Johnson's Dictionary",
      href: "https://en.wikipedia.org/wiki/A_Dictionary_of_the_English_Language",
    },
  ],
};

export default story;
