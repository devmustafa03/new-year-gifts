import type { Story } from "@/story/story";

const story: Story = {
  theme: "slate",
  photos: "natural",
  opening: "window",
  name: ["Ladakh Travel", "Point"],
  town: "Padum, Zanskar",
  title: "Ladakh Travel Point, travel agency in Padum, Zanskar",
  description:
    "A travel agency on the Padum Kargil Road, in a valley where snow shuts the pass and the frozen river has long been the winter way.",
  intro: "A travel agency on the Padum Kargil Road in Padum, the chief town of Zanskar.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the agency", href: "tel:+919419233031" },
  places: [
    "Zanskar and its snow",
    "Padum beside the river",
    "Around the Kargil road",
    "The agency's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "road",
      menu: "The road",
      title: "An address that is a road",
      lead: "Kargil is 235 kilometres up it. Getting there depends on the month.",
      chapters: [
        {
          title: "Over Pensi La",
          text: [
            "The road leaves Zanskar over a pass 4,400 metres up. It is open for six or seven months of the year, and snow has it for the rest.",
          ],
          picture: {
            name: "pensi-la",
            alt: "Strings of coloured prayer flags against a blue sky above snowy mountains",
            caption: "Prayer flags at Pensi La",
          },
        },
        {
          title: "Beside a glacier",
          text: [
            "By the pass lies the Drang Drung glacier. Its water runs down to the Padum valley and helps to make the Zanskar river.",
          ],
          picture: {
            name: "glacier",
            alt: "A long curving glacier between rocky slopes and snow peaks",
            caption: "The Drang Drung glacier from Pensi La",
          },
        },
        {
          title: "Then the river",
          text: [
            "In the hard months the frozen Zanskar has long been the way through. It is called the chadar, a word for a bed sheet. Nobody recommends lying in.",
          ],
          picture: {
            name: "frozen-gorge",
            alt: "A frozen river covered in snow between steep dark rock walls",
            caption: "The Zanskar gorge, frozen",
          },
        },
      ],
    },
    {
      as: "years",
      id: "ways",
      menu: "The years",
      on: "deep",
      title: "Getting here, a short history",
      lead: "Before anything else in Zanskar, there is the matter of getting there.",
      chapters: [
        {
          year: "1823",
          title: "A scholar stays on",
          text: [
            "Csoma de Kőrös, from Hungary, settled at Zangla to study Tibetan and stayed until the next autumn. His dictionary came out in 1834.",
          ],
          picture: {
            name: "zangla",
            alt: "A village with green fields at the foot of bare brown mountains",
            caption: "Zangla, seen in 2024",
          },
        },
        {
          year: "1979",
          title: "A road arrives",
          text: [
            "The first road into Zanskar came over from the Kargil side. The books say 1979 or 1980, so allow a year for traffic.",
          ],
        },
        {
          year: "2024",
          title: "A bus from the south",
          text: [
            "A trial bus came from Keylong to Padum over the Shinku La road in nine hours. That road is not yet one for all weathers.",
          ],
        },
        {
          year: "2026",
          title: "Padum heads a district",
          text: ["On 27 April Zanskar became a district of its own, run from Padum."],
          picture: {
            name: "padum",
            alt: "A wide valley with scattered houses and fields, rivers and mountains behind",
            caption: "Padum from Stakrimo monastery",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "ask",
      menu: "Ask first",
      on: "paper",
      title: "Questions worth a phone call",
      lead: "A travel agency is where a plan meets the weather. Bring both to the counter.",
      offers: [
        {
          name: "Which road is open?",
          detail: "Kargil one way, Shinku La the other. Ask before you pack.",
        },
        {
          name: "What about the ice?",
          detail: "Chadar walks fall in January and February. The river has the last word.",
        },
        {
          name: "How long will it take?",
          detail: "Mountain hours are their own unit. Leave a spare day.",
        },
        {
          name: "94192 33031",
          detail: "The listed number. Easier than walking to the pass to look.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Easy ones from the door",
      lead: "The map puts the district hospital 45 metres off. No snow report needed.",
      stops: [
        ["District Hospital Zanskar", "District Hospital"],
        "Kailash Restaurant",
        "Ibex Guest House",
        "Mentckling Hotel",
        ["JK Bank", "J&K Bank"],
        "Jama Masjid",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Start at this point",
      lead: "On the Padum Kargil Road, Padum. Listed as open daily, 9 in the morning to 7.30.",
      note: "In winter, ring before you come a long way. The number is 94192 33031.",
    },
  ],
  ending: {
    as: "picture",
    line: "May your road be open",
    picture: {
      name: "frozen-river",
      alt: "A partly frozen river with snow on its banks below brown cliffs",
      caption: "The Zanskar near Nerak, in winter",
    },
  },
  address: ["Padum Kargil Road", "Padum, Ladakh 194302"],
  phone: { label: "94192 33031", href: "tel:+919419233031" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/5567529321" },
    { label: "Wikipedia on Padum", href: "https://en.wikipedia.org/wiki/Padum" },
    { label: "Wikipedia on Pensi La", href: "https://en.wikipedia.org/wiki/Pensi_La" },
    { label: "Wikipedia on the Chadar trek", href: "https://en.wikipedia.org/wiki/Chadar_trek" },
    {
      label: "Wiktionary on chadar",
      href: "https://en.wiktionary.org/wiki/%E0%A4%9A%E0%A4%BE%E0%A4%A6%E0%A4%B0",
    },
    {
      label: "Wikipedia on Csoma de Kőrös",
      href: "https://en.wikipedia.org/wiki/S%C3%A1ndor_K%C5%91r%C3%B6si_Csoma",
    },
    { label: "Wikipedia on Zanskar", href: "https://en.wikipedia.org/wiki/Zanskar" },
    {
      label: "Wikipedia on the Darcha road",
      href: "https://en.wikipedia.org/wiki/Nimmu%E2%80%93Padum%E2%80%93Darcha_road",
    },
    {
      label: "Wikipedia on Zanskar district",
      href: "https://en.wikipedia.org/wiki/Zanskar_district",
    },
  ],
};

export default story;
