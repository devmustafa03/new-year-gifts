import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  photos: "natural",
  opening: "window",
  name: ["Aayam", "Art Residency"],
  town: "JLN Marg, Jaipur",
  title: "Aayam Art Residency & Studio on JLN Marg, Jaipur",
  description:
    "An art residency and studio behind Kalaneri Art Gallery in Jaipur. Aayam means dimension, so this page adds them one at a time.",
  intro: "An art residency to stay in, behind Kalaneri Art Gallery on JLN Marg, Jaipur.",
  action: { label: "Call Aayam", href: "tel:+918239995333" },
  places: ["Jaipur and its hills", "South of the old city", "Around JLN Marg", "The residency"],
  sections: [
    {
      as: "sheets",
      id: "dimensions",
      menu: "Dimensions",
      title: "Point, line, plane",
      lead: "Aayam is a word for stretching out, and the house reads it as dimensions. So, one at a time.",
      chapters: [
        {
          title: "A point",
          text: [
            "In bandhani, a tie-dye made in Jaipur among other places, cloth is tied at many small points and each leaves a dot. On the map this place is a dot too, marked SB-1E, on JLN Marg.",
          ],
          picture: {
            name: "bandhani",
            alt: "Purple cloth covered in leaf patterns made of small white dots",
            caption: "Bandhani work on a sari",
          },
        },
        {
          title: "A line",
          text: [
            "Set a point moving and you have a line. Here one of them is the Aayam Art Corridor, hung with folk and tribal art from several Indian states.",
          ],
          picture: {
            name: "prawns",
            alt: "A painting of a hand with bangles holding up prawns, drawn in bold curving lines",
            caption: "A Kalighat painting from Kolkata, 1875 to 1900",
          },
        },
        {
          title: "A plane",
          text: [
            "Jawahar Kala Kendra, 800 m from the door, is laid out as nine squares, after the first plan of Jaipur. The middle one is left open to the sky.",
          ],
          picture: {
            name: "kala-kendra",
            alt: "Red sandstone walls of a building with sharp shapes of light and shadow",
            caption: "Jawahar Kala Kendra, designed by Charles Correa",
          },
        },
      ],
    },
    {
      as: "spread",
      id: "space",
      menu: "The space",
      on: "paper",
      title: "The third one you can walk into",
      lead: "Length, breadth and somewhere to put your bag.",
      offers: [
        { name: "A suite", detail: "One bedroom with two beds, a living room and a place to eat." },
        { name: "A kitchenette", detail: "At the far end of the art corridor." },
        { name: "Two gardens", detail: "A small one and what the listing calls a “real” one." },
        { name: "Walls with company", detail: "Art after Dali, Tagore, Van Gogh and M F Husain." },
      ],
      picture: {
        name: "jantar-mantar",
        alt: "A tall curved masonry wall with an arch, seen from below against a dark blue sky",
        caption: "Jantar Mantar in Jaipur, geometry at full size",
      },
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "deep",
      title: "Lines drawn from the door",
      lead: "Art is next door on one side of the compass and a park on another.",
      stops: [
        "Kalaneri Art Gallery",
        ["Kalaneri Academy of Fine Arts", "Kalaneri Academy"],
        "Jal Dhara",
        ["Jawahar kala Kendra", "Jawahar Kala Kendra"],
        "Bhaskar Flyover",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "The point, on the map",
      lead: "SB-1E, Jawahar Lal Nehru Marg, behind Kalaneri Art Gallery.",
      note: "Ring 82399 95333 before you come, to ask what is free and when.",
    },
  ],
  ending: { as: "roof", line: "The fourth is time. Stay." },
  address: ["SB-1E, JLN Marg, behind Kalaneri Art Gallery", "Jaipur, Rajasthan 302017"],
  phone: { label: "82399 95333", href: "tel:+918239995333" },
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/14492602434" },
    { label: "The residency on Instagram", href: "https://www.instagram.com/aayamresidency/" },
    { label: "Its Airbnb listing", href: "https://www.airbnb.com/rooms/676623935446672661" },
    {
      label: "Wiktionary on aayam",
      href: "https://en.wiktionary.org/wiki/%E0%A4%86%E0%A4%AF%E0%A4%BE%E0%A4%AE",
    },
    {
      label: "Wikipedia on Jawahar Kala Kendra",
      href: "https://en.wikipedia.org/wiki/Jawahar_Kala_Kendra",
    },
    { label: "Wikipedia on bandhani", href: "https://en.wikipedia.org/wiki/Bandhani" },
  ],
};

export default story;
