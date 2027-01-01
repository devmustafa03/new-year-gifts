import type { Story } from "@/story/story";

const story: Story = {
  theme: "walnut",
  photos: "natural",
  opening: "window",
  name: ["Sri Balaji", "Photostudio & Video"],
  town: "Doddanekkundi, Bengaluru",
  title: "Sri Balaji Photostudio & Video, Doddanekkundi",
  description:
    "A photo and video studio on Doddanekkundi Main Road, a short walk from a stone that has kept the village's old name since 1304.",
  intro: "A photo and video studio on Doddanekkundi Main Road, Bengaluru.",
  action: { label: "Call the studio", href: "tel:+919019060999" },
  places: ["Bengaluru and its lakes", "East Bengaluru", "Doddanekkundi", "The studio's door"],
  sections: [
    {
      as: "beside",
      id: "kept",
      menu: "Since 1304",
      on: "deep",
      title: "Things that keep",
      lead: "This neighbourhood has form when it comes to holding on to a record.",
      chapters: [
        {
          title: "The stone down the road",
          text: [
            "About 120 metres west of the studio, a stone carved in Tamil in 1304 was photographed leaning on a tree.",
            "It calls the village Nerkundi and records lands tied to a temple at Sivaganga. It has not needed a reprint.",
          ],
          picture: {
            name: "stone",
            alt: "A tall carved stone covered in script, leaning against a tree trunk beside a street with parked scooters",
            caption: "The 1304 inscription, Doddanekkundi, 2017",
          },
        },
        {
          title: "Hold very still",
          text: [
            "In 1839 Daguerre's process was given to the world. Early sittings ran to several minutes, with a head rest hidden from view.",
            "Each plate was the only one. Blink, and that was the family record.",
          ],
          picture: {
            name: "camera",
            alt: "A black wooden box camera with a brass lens and an octagonal label",
            caption: "A daguerreotype camera of 1839",
          },
        },
        {
          title: "Quicker now",
          text: [
            "The studio's name promises photographs and video. The egrets on the lake never book, and get photographed anyway.",
          ],
          picture: {
            name: "egrets",
            alt: "White egrets standing among green water plants on a lake, with buildings behind",
            caption: "Egrets on Doddanekundi lake, 2016",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "studio",
      menu: "The studio",
      on: "paper",
      title: "For the ones that should last",
      lead: "What the name says, and what the map listing adds.",
      offers: [
        { name: "Photographs", detail: "No head rest. Sitting still is still appreciated." },
        { name: "Video", detail: "For the things that will not sit still at all." },
        { name: "One floor up", detail: "Level one of the Munireddy Building, by its listing." },
        { name: "Bring cash", detail: "The listing says cash, not cards." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from the studio",
      lead: "Every arrow points the true way from the door.",
      stops: [
        "Balaji Super Xerox",
        ["Government Primary Health Centre", "Health Centre"],
        ["Temple (Ram Temple)", "Ram Temple"],
        ["Doddanekkundi Post Office", "Post Office"],
        ["Doddanekundi Lake", "The lake"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come and be kept",
      lead: "8 Doddanekkundi Main Road, in the Munireddy Building.",
      note: "Hours aren't listed, so ring first: 90190 60999 or 99015 15358.",
    },
  ],
  ending: {
    as: "picture",
    line: "Hold that. Lovely.",
    picture: {
      name: "lake-sunrise",
      alt: "A low sun behind cloud over a lake with a small island and distant buildings",
      caption: "Sunrise on Doddanekundi lake, 2016",
    },
  },
  address: ["8 Doddanekkundi Main Road, Munireddy Building", "Bengaluru 560037"],
  phone: { label: "90190 60999", href: "tel:+919019060999" },
  sources: [
    { label: "The studio's map listing", href: "https://www.openstreetmap.org/node/11164759628" },
    {
      label: "Wikimedia Commons on the 1304 stone",
      href: "https://commons.wikimedia.org/wiki/File:Doddanekkundi_1304CE_Inscription.jpg",
    },
    {
      label: "The Light Baggage on Doddanekundi",
      href: "https://www.thelightbaggage.com/2020/08/know-your-neighbourhood-20-places.html",
    },
    {
      label: "Wikipedia on the daguerreotype",
      href: "https://en.wikipedia.org/wiki/Daguerreotype",
    },
  ],
};

export default story;
