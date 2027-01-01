import type { Story } from "@/story/story";

const story: Story = {
  theme: "oxblood",
  photos: "natural",
  opening: "sill",
  name: ["Alishan", "Ghar"],
  town: "Silpukhuri, Guwahati",
  title: "Alishan Ghar, home furnishings at Silpukhuri in Guwahati",
  description:
    "Mattresses, curtains, bedsheets and sofa covers at Silpukhuri in Guwahati. Aalishan ghar means a grand house, and this shop furnishes it.",
  intro: "A home furnishing shop at Silpukhuri, Guwahati.",
  light: {
    open: "Listed as open until {until}, {left} from now.",
    closed: "Closed just now. Listed to open {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919707575927" },
  places: [
    "Guwahati and the Brahmaputra",
    "Around Silpukhuri",
    "The streets around",
    "The shop's roof",
  ],
  sections: [
    {
      as: "ledger",
      id: "rooms",
      menu: "The rooms",
      on: "paper",
      title: "A grand house, room by room",
      lead: "Aalishan means magnificent. Ghar means house. The house you bring. The shop does the inside.",
      offers: [
        { name: "Bedroom", detail: "Cotton mattresses, pillows and double bedsheets." },
        { name: "Windows", detail: "Curtains and curtain fabric. The view is your own affair." },
        { name: "Sitting room", detail: "Sofa covers and cushion covers, for sofas with a past." },
        { name: "Floor", detail: "Mats, by the door and elsewhere." },
        { name: "Guests", detail: "Plywood folding beds, for relatives who said one night." },
        { name: "The smallest member", detail: "Baby mosquito nets." },
      ],
    },
    {
      as: "beside",
      id: "grounds",
      menu: "The grounds",
      title: "The pond with nine corners",
      lead: "A grand house needs grounds. These begin with a pond, a few minutes from the door.",
      chapters: [
        {
          title: "Dug in 1753",
          text: [
            "King Rajeswar Singha had the tank at Silpukhuri dug with nine corners, and people called it Na-Konia, the nine cornered pond. A local committee later gave it eight. No sofa cover has that problem.",
          ],
        },
        {
          title: "The nine on the hill",
          text: [
            "The Navagraha temple, of the nine planets, went up around the same time. The name Silpukhuri may come from a stone inscription found on the bank.",
          ],
          picture: {
            name: "temple-gate",
            alt: "The entrance of the Navagraha temple with steps and a red gate",
            caption: "The entrance of the Navagraha Temple",
          },
        },
        {
          title: "An island in the river",
          text: [
            "Out on the Brahmaputra is Umananda, often called the smallest island on a river that people live on.",
          ],
          picture: {
            name: "umananda",
            alt: "A small wooded island in a wide calm river",
            caption: "Umananda island, 2006",
          },
        },
        {
          title: "And a lift across",
          text: [
            "Since 2020 a ropeway 1.82 kilometres long has carried people over the river. Most grand houses stop at a staircase.",
          ],
          picture: {
            name: "ropeway",
            alt: "A red ropeway cabin high over a wooded island in the river",
            caption: "The Guwahati ropeway over the Brahmaputra",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Nearby",
      on: "paper",
      title: "Out of the front door",
      lead: "Every arrow points the true way from the shop.",
      stops: [
        ["Silphukuri", "The Silpukhuri pond"],
        "Silpukhuri Park",
        "Navagraha Temple",
        "Gandhi Mandap",
        "Nehru Stadium",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "The way to the grand house",
      lead: "At Silpukhuri, open every day from nine in the morning.",
      note: "Closing time: the map says ten, a trade directory says half past nine. Late visitors, go early.",
    },
  ],
  ending: { as: "roof", line: "Make yourself at home" },
  address: ["Silpukhuri", "Guwahati, Assam 781003"],
  phone: { label: "97075 75927", href: "tel:+919707575927" },
  sources: [
    { label: "The shop on Facebook", href: "https://www.facebook.com/share/1C2o1avhvv/" },
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12776788879" },
    {
      label: "IndiaOnline directory",
      href: "https://www.indiaonline.in/guwahati/business/alishan-ghar-34094",
    },
    { label: "The shop on IndiaMART", href: "https://www.indiamart.com/alishan-ghar/aboutus.html" },
    {
      label: "Wiktionary on aalishan",
      href: "https://en.wiktionary.org/wiki/%E0%A4%86%E0%A4%B2%E0%A5%80%E0%A4%B6%E0%A4%BE%E0%A4%A8",
    },
    {
      label: "The Assam Tribune on Guwahati's tanks",
      href: "https://assamtribune.com/guwahati-had-300-tanks-during-british-rule",
    },
    { label: "Wikipedia on Umananda", href: "https://en.wikipedia.org/wiki/Umananda_Island" },
    {
      label: "Onmanorama on the ropeway",
      href: "https://www.onmanorama.com/travel/travel-news/2020/08/25/india-longest-river-ropeway-service-launched-guwahati.html",
    },
  ],
};

export default story;
