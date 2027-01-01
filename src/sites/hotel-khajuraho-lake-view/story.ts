import type { Story } from "@/story/story";

const story: Story = {
  theme: "walnut",
  photos: "natural",
  opening: "sill",
  name: ["Hotel Khajuraho", "Lake View"],
  town: "Khajuraho, Madhya Pradesh",
  title: "Hotel Khajuraho Lake View, pure veg restaurant by Shiv Sagar",
  description:
    "A hotel with a pure veg restaurant in front of Shiv Sagar lake, a short walk from the ticket counter of Khajuraho's western temples.",
  intro: "A hotel with a pure veg restaurant, in front of Shiv Sagar lake in Khajuraho.",
  action: { label: "Find the hotel", href: "#visit" },
  places: [
    "The country around Khajuraho",
    "Khajuraho and its lakes",
    "By Shiv Sagar and the temples",
    "The hotel's door",
  ],
  sections: [
    {
      as: "years",
      id: "view",
      menu: "The view",
      on: "deep",
      title: "The name promises a view",
      lead: "This is a neighbourhood where the things worth looking at have had a long head start.",
      chapters: [
        {
          year: "900",
          title: "A boar in one piece",
          text: [
            "Around this time came the Varaha temple. Its boar is a single piece of sandstone, 2.6 metres long, with small figures carved all over it.",
          ],
          picture: {
            name: "varaha",
            alt: "A huge stone boar covered in rows of tiny carved figures, under a stone roof",
            caption: "Varaha, the boar, in his pavilion at Khajuraho",
          },
        },
        {
          year: "950",
          title: "The band strikes up",
          text: [
            "By about now the Chandela king Yashovarman had built the Lakshmana Temple. Its musicians have not taken a break since.",
          ],
          picture: {
            name: "drummers",
            alt: "Stone carving of a dancer between two drummers, with a flute player at the side",
            caption: "Dancer and musicians at the Lakshmana Temple",
          },
        },
        {
          year: "1986",
          title: "The world takes note",
          text: [
            "The monuments of Khajuraho became a World Heritage Site. The elephants on the walls did not look surprised.",
          ],
          picture: {
            name: "frieze",
            alt: "Carved band of horses, elephants and riders in procession below a stone spout shaped like a beast",
            caption: "A procession in stone on the Lakshmana Temple",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "palm",
      on: "paper",
      title: "Before the view, a date palm",
      text: "Khajuraho takes its name from the Sanskrit for date palm. Local legend gives the temples a gate of two golden ones.",
      picture: {
        name: "date-palm",
        alt: "Looking up into a date palm with long sprays of small yellow fruit",
        caption: "A wild date palm, the Indian kind",
      },
    },
    {
      as: "poster",
      id: "kitchen",
      menu: "The kitchen",
      on: "field",
      title: "Pure veg, and well travelled",
      lead: "The map listing sends this kitchen from Khajuraho to China and Italy without any meat in the luggage.",
      offers: [
        { name: "Indian" },
        { name: "Chinese" },
        { name: "Pizza" },
        { name: "Pasta" },
        { name: "Tea" },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "paper",
      title: "Lake one way, temples all over",
      lead: "Each arrow points the true way from the door. The western temples' ticket counter is about 80 metres off.",
      stops: [
        "Shiv Sagar Lake",
        ["लक्षमन मंदिर", "Lakshmana Temple"],
        ["Varaha shrine", "Varaha Temple"],
        "Matangeshwar Temple",
        "Archaeological Museum",
        ["Raja Yashovarman Bus stand", "Yashovarman bus stand"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come out of the temples hungry",
      lead: "In front of Shiv Sagar lake, Khajuraho.",
      note: "Listings agree on neither the hours nor the number. Trip.com has 84610 01332.",
    },
  ],
  ending: {
    as: "picture",
    line: "Look first. Then eat.",
    picture: {
      name: "lakshmana-temple",
      alt: "A stone temple with a tall spire and smaller shrines on a high platform, steps in front, under a blue sky",
      caption: "The Lakshmana Temple, Khajuraho",
    },
  },
  address: ["In front of Shiv Sagar lake", "Khajuraho, Madhya Pradesh 471606"],
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/7265600485" },
    {
      label: "Trip.com on the hotel",
      href: "https://www.trip.com/hotels/khajuraho-hotel-detail-47176408/lake-view-hotel-khajuraho/",
    },
    { label: "Wikipedia on Khajuraho", href: "https://en.wikipedia.org/wiki/Khajuraho" },
    {
      label: "Wikipedia on the monuments",
      href: "https://en.wikipedia.org/wiki/Khajuraho_Group_of_Monuments",
    },
    {
      label: "Wikipedia on the Lakshmana Temple",
      href: "https://en.wikipedia.org/wiki/Lakshmana_Temple,_Khajuraho",
    },
    {
      label: "Wikipedia on the Varaha Temple",
      href: "https://en.wikipedia.org/wiki/Varaha_Temple,_Khajuraho",
    },
  ],
};

export default story;
