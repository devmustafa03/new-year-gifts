import type { Story } from "@/story/story";

const story: Story = {
  theme: "oxblood",
  photos: "natural",
  opening: "banner",
  name: ["Dhyani Jee", "Tent House"],
  town: "IGNOU Road, Delhi",
  title: "Dhyani Jee Tent House, tents and caterers on IGNOU Road",
  description:
    "Tents and caterers on IGNOU Road in south Delhi. Dhyan means attention, which is what a roof and a dinner both need.",
  intro: "A tent house and caterer on IGNOU Road, in south Delhi.",
  action: { label: "Call the tent house", href: "tel:+919311044012" },
  places: ["South Delhi", "Saket and around", "Along IGNOU Road", "The tent house door"],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "deep",
      title: "Somebody has to pay attention",
      lead: "At any function, someone must mind the roof and the dinner. It helps if that is not the host.",
      chapters: [
        {
          title: "Dhyan",
          text: [
            "In Hindi, dhyan means attention, and also meditation. Dhyani is a family name too, so the sign may simply be somebody's own.",
            "Either way, it is a good word to have over a tent house.",
          ],
          picture: {
            name: "marigolds",
            alt: "One orange marigold in full flower beside a dark bud, among toothed green leaves",
            caption: "Attention, paid to one marigold",
          },
        },
        {
          title: "Dhyan rakhna",
          text: [
            "It means to take care. Of the ropes, say, and of whether there is enough for the second helping.",
          ],
          picture: {
            name: "tent",
            alt: "A white tent held up by a pole and ropes on open ground, with a small truck and cattle nearby",
            caption: "A white tent, out in the open",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "roof",
      on: "paper",
      title: "A roof you can take the sides off",
      text: "A shamiana is a ceremonial tent or awning, put up outdoors for weddings, parties and feasts. Poles hold its corners, and the walls are optional.",
      picture: {
        name: "white-canopy",
        alt: "A white cloth canopy stretched on ropes over a stony riverbank below green hills",
        caption: "A canopy with no walls, around Rishikesh and Haridwar",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "On offer",
      on: "deep",
      title: "A roof, then dinner",
      lead: "The map listing puts it in three words: “Tent and caterers”.",
      offers: [
        { name: "Tents", detail: "For when the guest list is longer than the drawing room." },
        { name: "Caterers", detail: "Guests forgive a plain tent sooner than a late dinner." },
        { name: "Three telephones", detail: "93110 44012, 99993 79111 and 96509 29501." },
        {
          name: "A landmark for guests",
          detail: "Bikaner Choice is twenty metres away, so nobody starves looking.",
        },
      ],
    },
    {
      as: "lit",
      id: "road",
      on: "paper",
      title: "The road with an open university",
      text: "IGNOU Road is named for a university, set up in 1985, that teaches at a distance. A tent and a dinner cannot be sent that way. Somebody has to turn up.",
      picture: {
        name: "ignou-gate",
        alt: "A tall concrete gateway and iron gates behind a leafy tree and a white guard booth",
        caption: "The front gate of Indira Gandhi National Open University",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Pay attention to the arrows",
      lead: "Each one points the true way from the door. Bikaner Choice is the one to look for.",
      stops: [
        "Bikaner Choice",
        "Said-ul-Ajaib",
        "Neb Sarai",
        "Hauz Rani City Forest",
        "The Garden of Five Senses",
        ["Saket Metro Station Gate No 1", "Saket metro"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Where the attention is",
      lead: "IGNOU Road, New Delhi 110068, a short walk from Neb Sarai metro.",
      note: "No hours are listed, so ring before setting out. Try 93110 44012 first, and there are two more.",
    },
  ],
  ending: { as: "roof", line: "Consider it looked after" },
  address: ["IGNOU Road", "New Delhi 110068"],
  phone: { label: "93110 44012", href: "tel:+919311044012" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/5903909954" },
    {
      label: "Wiktionary on dhyan",
      href: "https://en.wiktionary.org/wiki/%E0%A4%A7%E0%A5%8D%E0%A4%AF%E0%A4%BE%E0%A4%A8",
    },
    { label: "Wikipedia on the shamiana", href: "https://en.wikipedia.org/wiki/Shamiana" },
    {
      label: "Wikipedia on IGNOU",
      href: "https://en.wikipedia.org/wiki/Indira_Gandhi_National_Open_University",
    },
  ],
};

export default story;
