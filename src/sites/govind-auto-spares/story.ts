import type { Story } from "@/story/story";

const story: Story = {
  theme: "quarry",
  opening: "banner",
  name: ["Govind", "Auto Spares"],
  town: "Ulloor, Thiruvananthapuram",
  title: "Govind Auto Spares on Akkulam Road, Ulloor",
  description:
    "Car parts and batteries on Akkulam Road at Thuruvikkal, Ulloor, and the long road a Bosch spark took to reach it.",
  intro: "Car parts and batteries on Akkulam Road at Thuruvikkal, Ulloor.",
  action: { label: "Call the shop", href: "tel:+914712446586" },
  places: [
    "Thiruvananthapuram and the sea",
    "Ulloor and Akkulam",
    "Around Akkulam Road",
    "The shop's door",
  ],
  sections: [
    {
      as: "years",
      id: "spark",
      menu: "The spark",
      on: "paper",
      title: "The long way to Akkulam Road",
      lead: "By the shop's own posts it sells Bosch. That name began small, with bells and a spark.",
      chapters: [
        {
          year: "1886",
          title: "Two helpers",
          text: [
            "Robert Bosch opened a workshop in Stuttgart with one trained hand and an errand boy. Early jobs included fitting telephones and electric bells.",
          ],
          picture: {
            name: "workshop",
            alt: "Drawing of a narrow paved yard between tall buildings with many windows",
            caption: "Bosch's first workshop in Stuttgart, 1886",
          },
        },
        {
          year: "1897",
          title: "A spark on three wheels",
          text: [
            "His magneto, which makes an engine's spark, went onto a De Dion-Bouton three-wheeler. It took a lot of testing. Anyone who has chased a starting fault will understand.",
          ],
          picture: {
            name: "tricycle",
            alt: "An early motor tricycle with a leather saddle and thin spoked wheels on a museum stand",
            caption: "A De Dion-Bouton tricycle of 1900, in a Dutch museum",
          },
        },
        {
          year: "1902",
          title: "Enter the plug",
          text: [
            "Gottlob Honold, who had joined as an apprentice and become chief engineer, presented a high voltage magneto with a spark plug.",
          ],
          picture: {
            name: "plug-drawing",
            alt: "Engraving of five spark plugs, some whole and some cut through to show the inside",
            caption: "Kinds of spark plug, from an army transport manual of 1911",
          },
        },
        {
          year: "1992",
          title: "Govind Auto Spares",
          text: [
            "One listing dates the shop to this year. Its counter is on Akkulam Road, near the Idiyadikodu temple.",
          ],
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "What is on the shelf",
      lead: "This list comes from the shop's own Facebook posts. Ring to check your part is in.",
      offers: [
        { name: "Bosch parts", detail: "The spark's family, some generations on." },
        { name: "Batteries", detail: "For the morning when the key gets only a click." },
        { name: "Inverter batteries", detail: "For the house, when the power goes." },
        { name: "Oils", detail: "GS Caltex among them." },
        { name: "Filters", detail: "Sofima among them. The dull part that saves the dear one." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Take a bearing",
      lead: "Every arrow points the true way from the shop's door, should the satnav lose its spark.",
      stops: [
        ["Thuruvakulam (thuruvakkal temple kulam)", "Thuruvakulam pond"],
        ["Centre For Development Studies", "Development Studies"],
        ["prasanth nagar football ground", "Football ground"],
        ["prasanth nagar post office", "Post office"],
        ["Medical College, Thiruvananthapuram", "Medical College"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Pull in here",
      lead: "Akkulam Road, near the Idiyadikodu temple, Thuruvikkal.",
      note: "Ring before setting out, on 0471 2446586 or 0471 2440988.",
    },
  ],
  ending: { as: "roof", line: "The spark got here" },
  address: ["TC 96/2550(1), Akkulam Road", "Thuruvikkal, Ulloor 695011"],
  phone: { label: "0471 2446586", href: "tel:+914712446586" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/way/801024527" },
    { label: "The shop's Facebook page", href: "https://www.facebook.com/GovindAutoSpares/" },
    {
      label: "Justdial's listing",
      href: "https://www.justdial.com/Thiruvananthapuram/Govind-Auto-Spares-Near-Idiyadikodu-Temple-Ulloor/0471PX471-X471-130719171715-A7F1_BZDET",
    },
    {
      label: "Bosch on its first years",
      href: "https://www.bosch.com/stories/1886-1905-from-first-workshop-to-factory/",
    },
  ],
};

export default story;
