import type { Story } from "@/story/story";

const story: Story = {
  theme: "marquee",
  photos: "natural",
  opening: "sill",
  name: ["Bhandari", "Restaurant"],
  town: "Laxman Jhula, Rishikesh",
  title: "Bhandari Restaurant at Laxman Jhula, Rishikesh",
  description:
    "An Indian restaurant at Laxman Jhula above the Ganga. A bhandari is the keeper of a storehouse, which is a good name to put over a kitchen.",
  intro: "An Indian restaurant at Laxman Jhula, a short walk from the old footbridge.",
  action: { label: "Call the restaurant", href: "tel:+919536112721" },
  places: [
    "The Ganga leaving the hills",
    "Rishikesh on the river",
    "The bend at Laxman Jhula",
    "The restaurant's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "store",
      menu: "The name",
      title: "The one who keeps the store",
      lead: "Bhandari is a family name. It also means a treasurer, or the keeper of a storehouse.",
      chapters: [
        {
          title: "First, a storehouse",
          text: [
            "In Hindi a bhandar is a storehouse, a treasury, a stock of something worth keeping. The bhandari is whoever looks after it.",
          ],
          picture: {
            name: "stone-granaries",
            alt: "Two tall domed towers of stacked stone on a rocky rise, with people standing between them",
            caption: "Stone stores for cereal at Badami Fort in Karnataka",
          },
        },
        {
          title: "Guard the grain",
          text: [
            "Before the tin and the fridge, a store might wear a thatched hat. Whoever held that post had to know what was inside and what was running low.",
          ],
          picture: {
            name: "straw-granaries",
            alt: "Two round granaries under tall pointed thatch, beside a brick wall",
            caption: "Granaries at Bara, near Allahabad",
          },
        },
        {
          title: "A good name for a kitchen",
          text: [
            "Treasurer is a grand title. In a restaurant the treasure is whatever is on the stove, and it is meant to be spent.",
          ],
          picture: {
            name: "grain-pot",
            alt: "A large pale earthen jar with a wide open mouth, standing by a wall",
            caption: "An earthen jar of the kind that kept grain in villages",
          },
        },
      ],
    },
    {
      as: "years",
      id: "bridge",
      menu: "The bridge",
      on: "deep",
      title: "Jute first, then iron",
      lead: "The neighbourhood is named for a footbridge, and the footbridge for a story.",
      chapters: [
        {
          year: "Then",
          title: "Two ropes of jute",
          text: ["Tradition holds that Lakshmana crossed the Ganga at this spot on ropes of jute."],
        },
        {
          year: "1929",
          title: "A bridge of iron",
          text: [
            "The suspension bridge that carries his name was built from 1927 to 1929, and opened the following April.",
          ],
          picture: {
            name: "lakshman-jhula",
            alt: "A suspension footbridge leading across a green river to a tall orange temple with many tiers",
            caption: "Lakshman Jhula and the temple tiers beyond",
          },
        },
        {
          year: "Now",
          title: "A neighbour for it",
          text: [
            "The old bridge has been closed to traffic. A new one, Bajrang Setu, was built to take over its work.",
          ],
          picture: {
            name: "bajrang-setu",
            alt: "A suspension footbridge lit up at night over a river, with lit buildings on the far bank",
            caption: "Bajrang Setu at night",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "paper",
      title: "From the storeroom",
      lead: "An Indian kitchen by its map listing, on the Tapovan side of the river.",
      offers: [
        {
          name: "Indian food",
          detail: "It is listed as an Indian restaurant. The keeper holds the details.",
        },
        {
          name: "A table by the taxi stand",
          detail: "Thirty odd metres off. Arrive hungry, leave by car.",
        },
        {
          name: "Lunch after the bridge",
          detail: "About three hundred metres. Enough to call it exercise.",
        },
        {
          name: "A phone number",
          detail: "95361 12721. Ask what is cooking before you walk over.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Out of the door and onward",
      lead: "Each arrow points the true way from the restaurant.",
      stops: [
        ["Laxman Jhula Taxi Stand", "Taxi stand"],
        "Saccha Dam Shiva Temple",
        ["Lakshman Jhula bridge", "Lakshman Jhula"],
        "Canara Bank",
        ["Laxman Jhula Post Office", "Post office"],
        "Trayambakeshwar Temple",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Find the storekeeper",
      lead: "Laxman Jhula, Tapovan side, by Rishikesh.",
      note: "Hours are not on the map and listings differ on the number. Ring 95361 12721 first.",
    },
  ],
  ending: { as: "roof", line: "Well kept, then shared" },
  address: ["Laxman Jhula Road, Tapovan", "Tehri Garhwal, Uttarakhand"],
  phone: { label: "95361 12721", href: "tel:+919536112721" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/6089241787" },
    { label: "Wikipedia on the name Bhandari", href: "https://en.wikipedia.org/wiki/Bhandari" },
    {
      label: "Wiktionary on bhandar",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AD%E0%A4%82%E0%A4%A1%E0%A4%BE%E0%A4%B0",
    },
    { label: "Wikipedia on Lakshman Jhula", href: "https://en.wikipedia.org/wiki/Lakshman_Jhula" },
    {
      label: "Commons on Bajrang Setu",
      href: "https://commons.wikimedia.org/wiki/File:Bajrang_Setu_suspension_footbridge_over_the_Ganges_at_night,_Rishikesh.jpg",
    },
  ],
};

export default story;
