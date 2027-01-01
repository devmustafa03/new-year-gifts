import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "banner",
  name: ["Ramakrishna", "Medicine Shop"],
  town: "Bidhan Road, Siliguri",
  title: "Ramakrishna Medicine Shop on Bidhan Road, Siliguri",
  description:
    "A medicine shop on Bidhan Road, Siliguri. The road shares its name with Dr Bidhan Chandra Roy, whose birthday India keeps as Doctors' Day.",
  intro: "A medicine shop on Bidhan Road in Siliguri, West Bengal.",
  action: { label: "Call the shop", href: "tel:+919679006888" },
  places: [
    "Siliguri and its rivers",
    "The city by the water",
    "Around Bidhan Road",
    "The medicine shop's door",
  ],
  sections: [
    {
      as: "years",
      id: "doctor",
      menu: "The doctor",
      on: "deep",
      title: "The doctor in the address",
      lead: "Bidhan Road shares its name with Dr Bidhan Chandra Roy, physician. Not bad company on an envelope.",
      chapters: [
        {
          year: "1882",
          title: "Born on the first of July",
          text: ["Bidhan Chandra Roy was born in Patna. Remember the date. It comes back."],
        },
        {
          year: "1901",
          title: "Off to Calcutta",
          text: ["He left Patna to study at Calcutta Medical College, where he later taught."],
        },
        {
          year: "1909",
          title: "Thirty knocks at one door",
          text: [
            "In London the dean of St Bartholomew's Hospital turned him down. He kept applying, and got in after thirty requests.",
          ],
          picture: {
            name: "barts",
            alt: "Engraving of a wide hospital courtyard with people walking across it",
            caption: "St Bartholomew's Hospital, London, engraved in 1752",
          },
        },
        {
          year: "1962",
          title: "The first of July again",
          text: [
            "He died on his eightieth birthday. India now keeps the day as National Doctors' Day, in his memory.",
          ],
          picture: {
            name: "doctor",
            alt: "Old portrait of Dr Bidhan Chandra Roy in white",
            caption: "Dr Roy in his days as Mayor of Calcutta",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "tower",
      on: "paper",
      title: "A clock where two roads cross",
      text: "The Lions clock tower stands at the junction of the two roads, 161 metres from the shop by the map. A good landmark to give a rickshaw, and it tells you how late you are.",
      picture: {
        name: "clock-tower",
        alt: "A tall yellow clock tower at a busy junction lined with shop signs",
        caption: "The Lions clock tower at the junction of Sevoke and Bidhan roads",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "What to bring to Bidhan Road",
      lead: "The doctor writes it. The medicine shop reads it. That is the arrangement.",
      offers: [
        { name: "Your prescription", detail: "The paper itself, or a clear photo to ask about." },
        { name: "Medicines", detail: "The reason for the sign, and for the visit." },
        {
          name: "96790 06888",
          detail: "Ring first and ask whether it is on the shelf. It saves a trip.",
        },
        { name: "Bidhan Road, 734001", detail: "The doctor's first name, then the pin code." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Directions, on prescription",
      lead: "Each arrow points the true way from the shop's door.",
      stops: [
        ["Lions Clock Tower", "Clock tower"],
        ["Gurudwara Sri Guru Singh Sabha", "Gurudwara"],
        ["Maya Sanyal Clinic and Nursing Home", "Maya Sanyal Clinic"],
        ["COFFEE HOUSE", "Coffee House"],
        "Hong Kong Market",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "The counter is this way",
      lead: "On Bidhan Road, Siliguri, pin code 734001.",
      note: "Opening hours aren't listed, so ring 96790 06888 before setting out.",
    },
  ],
  ending: { as: "roof", line: "See you on Bidhan Road" },
  address: ["Bidhan Road", "Siliguri, West Bengal 734001"],
  phone: { label: "96790 06888", href: "tel:+919679006888" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13410264541" },
    { label: "Wikipedia on Dr B. C. Roy", href: "https://en.wikipedia.org/wiki/B._C._Roy" },
    {
      label: "Wikimedia Commons on the clock tower",
      href: "https://commons.wikimedia.org/?curid=43424347",
    },
  ],
};

export default story;
