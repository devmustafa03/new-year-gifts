import type { Story } from "@/story/story";

const story: Story = {
  theme: "carmine",
  photos: "natural",
  opening: "window",
  name: ["Sree Kamakshi", "Silk House"],
  town: "Royapuram, Chennai",
  title: "Sree Kamakshi Silk House, silk sarees in Royapuram",
  description:
    "A saree shop on West Kalmandapam Road, Royapuram, named like the goddess of Kanchipuram, whose town weaves silk.",
  intro: "A silk saree shop on West Kalmandapam Road in Royapuram, Chennai.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now. By its map listing, opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919840856807" },
  places: [
    "Chennai on the Bay of Bengal",
    "North Chennai and the harbour",
    "Around West Kalmandapam Road",
    "The shop's door",
  ],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "The name comes with a town",
      lead: "Kamakshi has a great temple in Kanchipuram, and Kanchipuram has looms.",
      chapters: [
        {
          title: "Her temple",
          text: [
            "The Kamakshi Amman Temple stands in Kanchipuram. People there call it the Kamatchi Amman Koil.",
            "A temple of the same name is on the map 213 metres from the shop's door.",
          ],
          picture: {
            name: "temple",
            alt: "Temple towers, one of them golden, above a stone wall and a water tank",
            caption: "The Kamakshi Amman Temple in Kanchipuram",
          },
        },
        {
          title: "Her town's trade",
          text: [
            "Weaving silk sarees is a major traditional occupation in and around Kanchipuram. An estimate in 2008 put about 5,000 families in the work.",
          ],
          picture: {
            name: "thread",
            alt: "Hands sorting a large hank of golden yellow silk thread",
            caption: "Weavers with silk thread at Kanchipuram",
          },
        },
      ],
    },
    {
      as: "sheets",
      id: "loom",
      menu: "The weave",
      title: "Woven apart, joined to stay",
      lead: "In a true Kanchipuram saree the body and the border begin as separate pieces of weaving.",
      chapters: [
        {
          title: "First the silk",
          text: [
            "It is pure mulberry silk, and it arrives in no shy colours. The gold thread has its own name, zari.",
          ],
          picture: {
            name: "yarn",
            alt: "Shelves of silk hanks in red, pink, turquoise, green and yellow",
            caption: "Silk yarn waiting to be woven, Kanchipuram",
          },
        },
        {
          title: "Three shuttles",
          text: [
            "The weaver works one side and a helper works the other. Nobody gets to daydream.",
          ],
          picture: {
            name: "loom",
            alt: "Red and white threads stretched across a hand loom",
            caption: "A silk saree on a hand loom, Kanchipuram",
          },
        },
        {
          title: "Then the join",
          text: [
            "Border and body are interlocked. The join is said to be so strong that a torn saree still keeps its border.",
          ],
          picture: {
            name: "sari-on-loom",
            alt: "Deep red silk with a patterned gold band, still on the loom",
            caption: "A silk saree in the making at Kanchipuram",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "What the shop is listed for",
      lead: "Gathered from its listings. Ring to ask what is on the shelf today.",
      offers: [
        { name: "Kanchipuram silk", detail: "Named on the shop's own Facebook page." },
        { name: "Silk cotton", detail: "Also from that page. Silk with company." },
        { name: "Silk polishing", detail: "For the saree already in the cupboard." },
        { name: "Dhotis and lungis", detail: "Listed on IndiaMART as Sree Kamakshi Silks." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Arrows from the shop door",
      lead: "Each one points the true way. The first goes to Kamatchi, which saves explaining.",
      on: "paper",
      stops: [
        ["Arlumigu Kamatchi Amman Temple", "Kamatchi temple"],
        ["Angala Parameshwari Koil Kulam", "Temple tank"],
        "Adyar Ananda Bhavan",
        "Grace Garden",
        "Sir Theagaraya College",
        ["Arignar Anna Park, Royapuram", "Anna Park"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Six days, ten to ten",
      lead: "30/60 West Kalmandapam Road, Royapuram.",
      note: "These hours are from the map listing, which shows Sunday shut. Ring 98408 56807 first.",
    },
  ],
  ending: { as: "roof", line: "Joined to stay" },
  address: ["30/60 West Kalmandapam Road", "Royapuram, Chennai"],
  phone: { label: "98408 56807", href: "tel:+919840856807" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4170915221" },
    {
      label: "The shop's Facebook page",
      href: "https://www.facebook.com/SreeKamakshiSilkHouse/",
    },
    {
      label: "Justdial's listing",
      href: "https://www.justdial.com/Chennai/Sree-Kamakshi-Silk-House-Near-BSNL-Office-Royapuram/044PXX44-XX44-160630152144-E6T3_BZDET",
    },
    {
      label: "IndiaMART on Sree Kamakshi Silks",
      href: "https://www.indiamart.com/sree-kamakshi-silks-chennai/aboutus.html",
    },
    {
      label: "Wikipedia on the Kanchipuram silk sari",
      href: "https://en.wikipedia.org/wiki/Kanchipuram_silk_sari",
    },
    { label: "Wikipedia on Kanchipuram", href: "https://en.wikipedia.org/wiki/Kanchipuram" },
    {
      label: "Wikipedia on the Kamakshi Amman Temple",
      href: "https://en.wikipedia.org/wiki/Kamakshi_Amman_Temple",
    },
  ],
};

export default story;
