import type { Story } from "@/story/story";

const story: Story = {
  theme: "walnut",
  photos: "natural",
  opening: "window",
  name: ["Asrar Joinery", "Workers"],
  town: "Mujgund, Srinagar",
  title: "Asrar joinery workers, on the Srinagar Bandipora Road at Mujgund",
  description:
    "A joinery at Mujgund, Srinagar. Asrar means secrets, and Kashmir's woodworkers have a good one: a ceiling of small pieces that fit without nails.",
  intro: "A joinery on the Srinagar Bandipora Road at Mujgund.",
  action: { label: "Call the joinery", href: "tel:+919906066123" },
  places: [
    "Srinagar and its wetlands",
    "The Jhelum and Mujgund",
    "Around the road",
    "The joinery's door",
  ],
  sections: [
    {
      as: "beside",
      id: "secret",
      menu: "The secret",
      on: "deep",
      title: "Asrar means secrets",
      lead: "Kashmir's woodworkers keep a good one overhead. It is called khatamband.",
      chapters: [
        {
          title: "Look up",
          text: [
            "A khatamband ceiling is made of small many-sided pieces of walnut or deodar, held by thin strips of beading.",
            "The pieces go together without glue or nails. Each one is called a posh.",
          ],
          picture: {
            name: "ceiling",
            alt: "A hall with pointed wooden arches under a ceiling of small geometric wooden panels",
            caption: "Khatamband ceiling at Hazratbal Shrine, Srinagar",
          },
        },
        {
          title: "More patterns than hands",
          text: [
            "More than 160 designs are counted. Today's makers can manage about a hundred.",
            "A finished ceiling can be taken down and put up again somewhere else. Try that with plaster.",
          ],
          picture: {
            name: "door",
            alt: "A tall double wooden door covered in geometric patterns, under a sign in Arabic script",
            caption: "Mosque doors with khatamband patterns, Anantnag",
          },
        },
      ],
    },
    {
      as: "sheets",
      id: "where",
      menu: "Where to look",
      title: "Nobody agrees who told first",
      lead: "One account says Mirza Haidar brought the craft in 1541. Another says it came two centuries earlier.",
      chapters: [
        {
          title: "By the Jhelum",
          text: [
            "The earlier story credits the followers of Shah-i-Hamdan. The Khanqah in his memory, first built in 1395, has a panelled khatamband ceiling.",
          ],
          picture: {
            name: "khanqah",
            alt: "A tiered wooden building with green roofs and a spire beside a river, with old houses next to it",
            caption: "Khanqah-e-Moula on the Jhelum, Srinagar",
          },
        },
        {
          title: "On the water",
          text: [
            "Dal Lake houseboats are among the places it turns up most today. A boat with a better ceiling than most houses.",
          ],
          picture: {
            name: "houseboat",
            alt: "A tinted old photograph of a long white houseboat with people on board and a frame on its roof",
            caption: "A Srinagar houseboat, from a Swedish mission archive",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "work",
      menu: "The work",
      on: "paper",
      title: "No secret about the trade",
      lead: "Joinery is the work of the joiner: wood cut to meet other wood and stay there.",
      offers: [
        { name: "Joinery", detail: "It is in the name, so nobody has to guess." },
        { name: "Hardware", detail: "The map files the shop under this heading." },
        { name: "Three telephones", detail: "99060 66123, 99060 12163 and 70063 81712." },
        {
          name: "A question worth asking",
          detail: "Thinking of a ceiling? Ask whether they take on khatamband.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Nothing hidden about the way",
      lead: "Each arrow points the true way from the door, as the crow flies.",
      stops: [
        "Shalteng Bridge",
        ["Govt. Unani Hospital", "Unani Hospital"],
        ["J&K Grameen Bank", "Grameen Bank"],
        "Masjid Gousia",
        ["The West Bank Cafe and Restaurant T20", "West Bank Cafe"],
        "Cafe Day Restaurant",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Where the secrets are kept",
      lead: "36 Srinagar Bandipora Road, Mujgund.",
      note: "Closed on Fridays, by its map listing. Ring before setting out: 99060 66123, 99060 12163 or 70063 81712.",
    },
  ],
  ending: { as: "roof", line: "Now look up" },
  address: ["36 Srinagar Bandipora Road", "Mujgund, Srinagar 190012"],
  phone: { label: "99060 66123", href: "tel:+919906066123" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14123126201" },
    {
      label: "Wiktionary on asrar",
      href: "https://en.wiktionary.org/wiki/%D8%A7%D8%B3%D8%B1%D8%A7%D8%B1",
    },
    {
      label: "Rana Safvi on khatamband",
      href: "https://ranasafvi.com/the-art-of-khatamband-or-decorative-ceilings-of-kashmir/",
    },
    {
      label: "Gaatha on the craft",
      href: "https://gaatha.org/Craft-of-India/research-khatamband-craft-srinagar/",
    },
    {
      label: "Village Square on khatamband today",
      href: "https://villagesquare.in/the-limit-for-kashmir-khatamband-ceiling-woodwork-after-years-in-near-hell/",
    },
    {
      label: "Wikipedia on Khanqah-e-Moula",
      href: "https://en.wikipedia.org/wiki/Khanqah-e-Moula",
    },
  ],
};

export default story;
