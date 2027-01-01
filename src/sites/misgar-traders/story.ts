import type { Story } from "@/story/story";

const story: Story = {
  theme: "walnut",
  photos: "natural",
  opening: "panel",
  name: ["Misgar", "Traders"],
  town: "Noorpora, Tral",
  title: "Misgar Traders, hardware at Check Noorpora, Tral",
  description:
    "A hardware shop at Check Noorpora near Tral. Misgar is a Persian word for coppersmith, so this page begins with a hammer and an anvil.",
  intro: "A hardware shop at Check Noorpora, on the Tral side of Awantipora.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Back {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919622540676" },
  places: ["The valley floor and its snow", "Around Noorpora", "Check Noorpora", "The shop's door"],
  sections: [
    {
      as: "sheets",
      id: "name",
      menu: "The name",
      on: "deep",
      title: "Read the signboard again",
      lead: "Misgar is a Persian word for coppersmith. It may just be a family name, but it suits a hardware shop.",
      chapters: [
        {
          title: "Copper, then maker",
          text: [
            "The word comes in two parts. Mis is copper, and gar is the one who works it. In Kashmir, copper work still ends up pouring the tea.",
          ],
          picture: {
            name: "samovar",
            alt: "An engraved metal samovar with a curved handle, standing outdoors",
            caption: "A samovar at a tea stall in Anantnag district",
          },
        },
        {
          title: "The coppersmith's shopping list",
          text: [
            "A hammer, called draz. Stakes, called mekh. An anvil, called yandrewah. Then chisels, punches, files and a compass.",
            "Half of it would sit happily in a hardware shop.",
          ],
          picture: {
            name: "smithy",
            alt: "A coppersmith's workshop with anvils, a brick hearth and racks of hammers",
            caption: "A coppersmith's shop of about 1900, museum in Gütersloh, Germany",
          },
        },
        {
          title: "One pot, many hands",
          text: [
            "In Kashmir one smith shapes the vessel and another casts its handle and rim. An engraver cuts the pattern, a polisher brings up the shine, and a coat of tin goes on last.",
          ],
          picture: {
            name: "samovar-stand",
            alt: "A tall engraved samovar on a carved wooden stand",
            caption: "A Kashmiri style samovar on its stand",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Less copper, more drill",
      lead: "Today the name stands over a hardware counter.",
      offers: [
        { name: "Hardware", detail: "The trade the shop is mapped under." },
        {
          name: "Power tools",
          detail: "Justdial lists the shop among dealers. The old coppersmith had only his arm.",
        },
        { name: "Nine to nine", detail: "Every day of the week, by its listing." },
        { name: "One phone call", detail: "96225 40676. Ask before you set out for a part." },
      ],
    },
    {
      as: "lit",
      id: "stone",
      menu: "Nearby",
      on: "deep",
      title: "Older work, down the road",
      text: "Awantipora takes its name from King Avantivarman, who reigned from 855. The stone temple of Avantiswami there was built for Vishnu, and its columns still show what patient tools can do.",
      picture: {
        name: "avantiswami",
        alt: "Carved stone columns and walls of a ruined temple court, with houses and trees behind",
        caption: "The Avantiswami temple enclosure, Awantipora",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from the counter",
      lead: "Each arrow points the true way from the door.",
      stops: [
        "Hanafia Jamia Masjid",
        ["Islamic University Of Science & Technology (IUST)", "Islamic University"],
        "Awantipora",
        "Pandav Lari",
        ["All India Institute of Medical Sciences Awantipora", "AIIMS Awantipora"],
        "Tral",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Where the hammer is sold",
      lead: "27 Check Noorpora, open nine to nine.",
      note: "Bring the broken part with you. It explains itself better than any description.",
    },
  ],
  ending: { as: "roof", line: "Well made, well met" },
  address: ["27 Check Noorpora", "Tral, Jammu and Kashmir 192122"],
  phone: { label: "96225 40676", href: "tel:+919622540676" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/9547412241" },
    {
      label: "Justdial's list of tool dealers",
      href: "https://www.justdial.com/Anantnag/Power-Tool-Dealers-in-Awantipora/nct-10385039",
    },
    {
      label: "Wiktionary on misgar",
      href: "https://en.wiktionary.org/wiki/%D9%85%D8%B3%DA%AF%D8%B1",
    },
    {
      label: "Gaatha on Kashmir's copperware",
      href: "https://gaatha.com/copperware-craft-kashmir/",
    },
    { label: "Wikipedia on Awantipora", href: "https://en.wikipedia.org/wiki/Awantipora" },
  ],
};

export default story;
