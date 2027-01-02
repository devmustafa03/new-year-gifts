import type { Story } from "@/story/story";

const story: Story = {
  theme: "mustard",
  photos: "natural",
  opening: "panel",
  name: ["Rizwan Hotel", "& Restaurant"],
  town: "Khliehriat, Meghalaya",
  title: "Rizwan Hotel & Restaurant on NH6 at Khliehriat",
  description:
    "A hotel and restaurant on NH6 at Khliehriat in the East Jaintia Hills. Its name is an Arabic word for being content.",
  intro: "A hotel and restaurant on NH6 at Khliehriat, in the East Jaintia Hills.",
  action: { label: "Call the hotel", href: "tel:+919366828731" },
  places: ["The Jaintia Hills", "Khliehriat", "Along the highway", "The hotel's roof"],
  sections: [
    {
      as: "ledger",
      id: "house",
      menu: "Inside",
      on: "paper",
      title: "A name that means content",
      lead: "Rizwan is a name, from an Arabic word for being content. Three good routes to that follow.",
      offers: [
        {
          name: "A bed",
          detail: "Lodging for travellers, as the newspaper Mawphor reported at the opening.",
        },
        { name: "A meal", detail: "The second half of the name. The road will not feed anyone." },
        {
          name: "A meeting hall",
          detail: "Mawphor mentioned a conference hall. Agendas are easier after lunch.",
        },
      ],
    },
    {
      as: "sheets",
      id: "hills",
      menu: "The hills",
      title: "Worth stopping the car",
      chapters: [
        {
          title: "Water that is green",
          text: [
            "The Lukha river runs by the Narpuh reserve forest. Underground, the district also has Krem Liat Prah, a cave about 34 kilometres long.",
          ],
          picture: {
            name: "lukha-river",
            alt: "A clear green river between pale boulders and forested slopes",
            caption: "The Lukha river, beside the Narpuh forest",
          },
        },
        {
          title: "Stones that stand",
          text: [
            "Nartiang, in the West Jaintia Hills, was a summer capital of the Jaintia kingdom. Its standing stones are still at their posts.",
          ],
          picture: {
            name: "monoliths",
            alt: "Tall standing stones and flat stone tables under large trees",
            caption: "The monoliths of Nartiang",
          },
        },
        {
          title: "Water in a hurry",
          text: ["Tyrchi Falls is about eight kilometres from Jowai, the next big town along."],
          picture: {
            name: "tyrchi-falls",
            alt: "A white waterfall dropping over dark rock among green plants",
            caption: "Tyrchi Falls, near Jowai",
          },
        },
      ],
    },
    {
      as: "beside",
      id: "town",
      menu: "The town",
      on: "deep",
      title: "Where the district keeps office",
      lead: "Khliehriat is the headquarters of the East Jaintia Hills, a district formed in 2012.",
      chapters: [
        {
          title: "Bring a layer",
          text: [
            "The town stays on the cool side and the monsoon is generous. A hot plate of something has rarely been a bad idea here.",
          ],
        },
        {
          title: "Opening news",
          text: [
            "In January 2023 Mawphor reported that a Rizwan Hotel & Restaurant had opened its doors to the public in Khliehriat.",
          ],
        },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Pull over here",
      lead: "On NH6 at Khliehriat, Meghalaya.",
      note: "Ring 93668 28731 before setting out, for rooms, tables or the hall.",
    },
  ],
  ending: { as: "roof", line: "Leave contented" },
  address: ["NH6, Khliehriat", "Meghalaya 793200"],
  phone: { label: "93668 28731", href: "tel:+919366828731" },
  sources: [
    { label: "The hotel's map listing", href: "https://www.openstreetmap.org/node/10695051776" },
    {
      label: "Mawphor on the opening",
      href: "https://mawphor.com/la-plie-paidbah-ia-ka-rizwan-hotel-restaurant-ha-khliehriat-east/",
    },
    {
      label: "Wiktionary on rizwan",
      href: "https://en.wiktionary.org/wiki/%D8%B1%D8%B6%D9%88%D8%A7%D9%86",
    },
    {
      label: "Wikipedia on East Jaintia Hills",
      href: "https://en.wikipedia.org/wiki/East_Jaintia_Hills_district",
    },
    { label: "Wikipedia on Krem Liat Prah", href: "https://en.wikipedia.org/wiki/Krem_Liat_Prah" },
    { label: "Wikipedia on Nartiang", href: "https://en.wikipedia.org/wiki/Nartiang" },
  ],
};

export default story;
