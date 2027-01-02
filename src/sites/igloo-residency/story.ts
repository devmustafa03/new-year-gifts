import type { Story } from "@/story/story";

const story: Story = {
  theme: "sky",
  photos: "natural",
  opening: "window",
  name: ["Igloo", "Residency"],
  town: "Pookode, Wayanad",
  title: "Igloo Residency, a hotel at Pookode near the lake in Wayanad",
  description:
    "A hotel on Wayanad Road at Pookode, where the average January night is warmer than the inside of an igloo heated by its sleepers.",
  intro: "A hotel on Wayanad Road at Pookode, about half a kilometre from Pookode Lake.",
  action: { label: "Call the hotel", href: "tel:+919745200055" },
  places: [
    "Wayanad and its hills",
    "Pookode and the lake",
    "Around Wayanad Road",
    "The hotel's roof",
  ],
  sections: [
    {
      as: "beside",
      id: "snow",
      menu: "The snow",
      on: "paper",
      title: "Warmer than a real igloo",
      lead: "An igloo at eleven and a half degrees north. Somebody should compare notes.",
      chapters: [
        {
          title: "Inside the snow",
          text: [
            "Air caught in snow holds the warmth in. Heated only by the people in it, an igloo runs from minus 7 to 16 degrees.",
            "In Vythiri, just up the road, the average January night goes down to 16.9. A warm night in an igloo still loses.",
          ],
          picture: {
            name: "inside-igloo",
            alt: "Drawing of the inside of a domed snow house with a low doorway and a raised frame on each side",
            caption: "A drawing of the inside of an igloo",
          },
        },
        {
          title: "What the word means",
          text: [
            "In Inuit languages, iglu can mean a house of any material, not only snow. So a house with walls and a roof in Kerala is not so far off.",
          ],
          picture: {
            name: "snow-village",
            alt: "Engraving of several domed snow houses with people and dogs below snowy hills",
            caption: "A snow village at Oopungnewing, printed in 1864",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "rooms",
      menu: "The rooms",
      on: "deep",
      title: "Sixteen rooms, none of them ice",
      lead: "As listed for visitors to a mountain ecology congress at the university nearby.",
      offers: [
        {
          name: "Fourteen doubles",
          detail: "Listed as sleeping three. Igloo rules: company keeps you warm.",
        },
        { name: "Two large rooms", detail: "Listed for four each." },
        {
          name: "Noon in, eleven out",
          detail: "The hours booking sites give. Ring to be sure of them.",
        },
        {
          name: "Supper next door",
          detail: "The map marks two places to eat and a cafe within fifteen metres.",
        },
      ],
    },
    {
      as: "sheets",
      id: "lake",
      menu: "The lake",
      title: "Water that hasn't frozen",
      lead: "Pookode Lake is a short way from the door, and it stays liquid all year.",
      chapters: [
        {
          title: "Shaped like India",
          text: [
            "It is a natural freshwater lake, and from above its outline resembles the map of India. There is boating.",
          ],
          picture: {
            name: "lake-december",
            alt: "Green lake water below a thickly wooded hill under a blue sky",
            caption: "Pookode Lake in December",
          },
        },
        {
          title: "A fish with its name",
          text: [
            "A small fish found in this lake was named after it: Pethia pookodensis. Blue water lilies grow here too.",
          ],
          picture: {
            name: "water-lily",
            alt: "A purple blue water lily with a yellow centre among green leaves",
            caption: "A blue water lily, from a tour of South India",
          },
        },
        {
          title: "The road up here",
          text: [
            "Pookode sits on National Highway 766, which runs from Kozhikode to Mysuru. No sledge required.",
          ],
          picture: {
            name: "pass",
            alt: "A mountain road doubling back in tight bends through forest, with buses and cars",
            caption: "National Highway 766 climbing in Wayanad",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Out of the igloo, which way?",
      lead: "Each arrow points the true way from the door, by the map.",
      stops: [
        ["Pookode Post Office, Pookode", "Post office"],
        ["Glass Bridge", "Glass Bridge"],
        ["Enna Ooru Tribal Heritage Village", "En Ooru village"],
        "Pookode Lake",
        ["Kerala Veterinary and Animal Sciences University, Lakkidi", "Veterinary University"],
        "Vythiri River",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Where the igloo stands",
      lead: "Wayanad Road, Pookode, Kerala 673576.",
      note: "Rooms and hours come from listings, so ring 97452 00055 before setting out.",
    },
  ],
  ending: {
    as: "picture",
    line: "Leave the furs at home",
    picture: {
      name: "chembra",
      alt: "A pointed green mountain with low cloud across its lower slopes",
      caption: "Chembra Peak, Wayanad",
    },
  },
  address: ["Wayanad Road, Pookode", "Wayanad, Kerala 673576"],
  phone: { label: "97452 00055", href: "tel:+919745200055" },
  sources: [
    { label: "The hotel's map listing", href: "https://www.openstreetmap.org/node/12346195343" },
    {
      label: "Mountain ecology congress on places to stay",
      href: "https://processualmountains.com/accommodation/",
    },
    {
      label: "A booking listing",
      href: "https://www.makemytrip.global/hotels/the_igloo_residency-details-wayanad.html",
    },
    { label: "Wikipedia on igloos", href: "https://en.wikipedia.org/wiki/Igloo" },
    { label: "Wikipedia on Vythiri", href: "https://en.wikipedia.org/wiki/Vythiri" },
    { label: "Wikipedia on Pookode Lake", href: "https://en.wikipedia.org/wiki/Pookode_Lake" },
    { label: "Wikipedia on Pookode", href: "https://en.wikipedia.org/wiki/Pookode" },
  ],
};

export default story;
