import type { Story } from "@/story/story";

const story: Story = {
  theme: "spruce",
  photos: "natural",
  opening: "panel",
  name: ["Abdur Rahman", "and Sons"],
  town: "Thuru, Ganderbal",
  title: "Abdur Rahman and Sons, feed wholesaler at Thuru, Ganderbal",
  description:
    "A wholesaler on the Manasbal to Ganderbal road at Thuru, supplying poultry and cattle feed by its Facebook page. Breakfast, in bulk.",
  intro: "A feed wholesaler on the Manasbal to Ganderbal road at Thuru.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call for feed", href: "tel:+919797789489" },
  places: ["Ganderbal and its lakes", "The fields around Thuru", "Thuru", "The wholesaler's door"],
  sections: [
    {
      as: "sheets",
      id: "breakfast",
      menu: "Breakfast",
      on: "deep",
      title: "Breakfast is a serious business",
      lead: "Some of Ganderbal's keenest eaters have feathers. Others have four stomach rooms.",
      chapters: [
        {
          title: "First light",
          text: [
            "A hen counts daylight. To keep laying steadily she needs at least sixteen hours of light, natural or switched on.",
            "What she does not need is to be asked twice to eat.",
          ],
          picture: {
            name: "hen",
            alt: "A painting of a white hen with many chicks around a green dish",
            caption: "Hen with chickens, painted by Henriette Ronner-Knip",
          },
        },
        {
          title: "Second sitting",
          text: [
            "A cow swallows first and chews later. The food waits in the first of four stomach compartments, then comes back up a mouthful at a time.",
            "It is called chewing the cud, and it cannot be hurried.",
          ],
          picture: {
            name: "cow",
            alt: "A loosely brushed painting of a black and white cow lying down",
            caption: "A cow lying down, painted by Anton Mauve",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "feed",
      menu: "The feed",
      on: "paper",
      title: "What goes out of the door",
      lead: "The firm's Facebook page names the brand, Asees Feed.",
      offers: [
        { name: "Poultry feed", detail: "For the early risers." },
        { name: "Cattle feed", detail: "For those who like to think a meal over." },
        { name: "Wholesale", detail: "The map files the firm as a wholesaler." },
        { name: "A telephone", detail: "97977 89489. Ask what is in stock before the trip." },
      ],
    },
    {
      as: "beside",
      id: "lake",
      menu: "The lake",
      on: "deep",
      title: "Where the road is heading",
      lead: "The road is named for Manasbal Lake, thirteen metres at its deepest.",
      chapters: [
        {
          title: "Lotus in high summer",
          text: [
            "The lotus flowers round the edges in July and August. People gather the rootstocks to eat and to sell.",
          ],
          picture: {
            name: "lake",
            alt: "A broad calm lake seen past gardens and trees, with hills behind",
            caption: "Manasbal Lake from Qazi Bagh",
          },
        },
        {
          title: "Birds dine out too",
          text: ["It is a well known place for watching water birds. They bring their own lunch."],
          picture: {
            name: "manasbal-1900",
            alt: "A watercolour of a still lake with a small boat below bare brown mountains",
            caption: "Manasbal Lake around 1900, painted by George Strahan",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way to anywhere",
      lead: "Arrows from the door, as the crow flies. Crows are also keen on breakfast.",
      stops: [
        ["Jamia masjid", "Jamia Masjid"],
        "Kheer Bhawani Temple",
        ["Ganderbal", "Ganderbal town"],
        "Anchar Lake",
        "Manasbal Lake",
        "Sumbal",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "Come before the hens complain",
      lead: "01 Manasbal-Ganderbal road, Thuru.",
      note: "Hours are from the map listing. Ring 97977 89489 before setting out.",
    },
  ],
  ending: { as: "roof", line: "Everybody fed" },
  address: ["01 Manasbal-Ganderbal road", "Thuru, Ganderbal 191131"],
  phone: { label: "97977 89489", href: "tel:+919797789489" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/10908048869" },
    { label: "The firm's Facebook page", href: "https://www.facebook.com/abrahmanandsons/" },
    {
      label: "Mississippi State on laying hens",
      href: "https://extension.msstate.edu/agriculture/livestock/poultry/why-do-hens-stop-laying-eggs",
    },
    { label: "Wikipedia on cattle", href: "https://en.wikipedia.org/wiki/Cattle" },
    { label: "Wikipedia on Manasbal Lake", href: "https://en.wikipedia.org/wiki/Manasbal_Lake" },
    {
      label: "Ganderbal district on the lake",
      href: "https://ganderbal.nic.in/tourist-place/mansbal-lake/",
    },
  ],
};

export default story;
