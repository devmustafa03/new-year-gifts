import type { Story } from "@/story/story";

const story: Story = {
  theme: "orchid",
  photos: "natural",
  opening: "window",
  name: ["New Swastik", "Bakery"],
  town: "Chhindwara",
  title: "New Swastik Bakery, a bakery in Lalbag, Chhindwara",
  description:
    "A bakery on PG College Road in Lalbag, Chhindwara, with a name that comes from an old word for well-being. It is good.",
  intro: "A bakery on PG College Road in Lalbag, Chhindwara, near Bada Talab.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call the bakery", href: "tel:+919424959926" },
  places: [
    "Chhindwara and the country around",
    "The town and its ponds",
    "Around Lalbag",
    "The bakery's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "The name says it is good",
      lead: "Swastik can be read in Hindi as su, good, and asti, it is. A baker could not ask for a shorter review.",
      chapters: [
        {
          title: "Su means good",
          text: [
            "Two letters, and the compliment is already paid. Wheat has been drawn here to receive it, whiskers and all.",
          ],
          picture: {
            name: "wheat",
            alt: "Drawing of two bearded ears of wheat with two grains between them",
            caption: "Bearded autumn wheat, from a French book of wheats",
          },
        },
        {
          title: "Asti means it is",
          text: [
            "Not might be, and not was yesterday. It is. Sugarcane tends to argue the same way, without much need for words.",
          ],
          picture: {
            name: "sugarcane",
            alt: "Coloured plate of a leafy cane plant with thick cut stalks, violet and striped",
            caption: "Sugarcane, from a French book on Caribbean plants",
          },
        },
        {
          title: "Together, well-being",
          text: [
            "The Sanskrit svasti means well-being, fortune and luck. It is also a blessing: may it be well. Not bad for a signboard.",
          ],
          picture: {
            name: "cardamom",
            alt: "Botanical plate of a cardamom plant with long green leaves, flowers and seeds",
            caption: "Cardamom, from Köhler's book of medicinal plants",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "Good things to know",
      lead: "Short answers, from the shop's own corner of the map and the directories.",
      offers: [
        {
          name: "A bakery",
          detail: "The map gives it that one word. It is a very useful word.",
        },
        {
          name: "Photo cakes",
          detail: "Justdial files the shop under these. Ring with the photo in mind and ask.",
        },
        {
          name: "Cake delivery",
          detail: "Also listed on Justdial. Ask how far, before promising anyone.",
        },
        {
          name: "Cash or phone",
          detail: "The map notes cash, Google Pay and payment by app.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Nearby",
      on: "field",
      title: "Good directions, too",
      lead: "Each arrow points the true way from the door. The railway junction is about a kilometre off.",
      stops: [
        "Alka Talkies",
        "Nagpur Hospital",
        ["St. Joseph School", "St. Joseph School"],
        ["PG College Chhindwara", "PG College"],
        "Chhindwara Junction",
        "Vasan Eye Care Hospital",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Where it is good",
      lead: "PG College Road, Lalbag, near Bada Talab.",
      note: "The map says 10 am to 10.30 pm daily. Another listing gives shorter hours, so ring 94249 59926.",
    },
  ],
  ending: { as: "roof", line: "And it is good" },
  address: ["PG College Road, Lalbag", "Chhindwara, Madhya Pradesh 480001"],
  phone: { label: "94249 59926", href: "tel:+919424959926" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11763256457" },
    {
      label: "The shop on Justdial",
      href: "https://www.justdial.com/jdmart/Chhindwara/Shakti-Furniture-Mart-New-Swastik-Bakery-Chhindwara-Ho/9999P7162-7162-140325205845-L5Q7_BZDET/catalogue",
    },
    {
      label: "Justdial on photo cakes",
      href: "https://www.justdial.com/Chhindwara/Photo-Cake/nct-10363961",
    },
    {
      label: "Wiktionary on svasti",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B8%E0%A5%8D%E0%A4%B5%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A4%BF",
    },
    {
      label: "Wiktionary on svastik",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B8%E0%A5%8D%E0%A4%B5%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A4%BF%E0%A4%95",
    },
  ],
};

export default story;
