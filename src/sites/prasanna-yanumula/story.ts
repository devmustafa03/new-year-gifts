import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  photos: "natural",
  opening: "sill",
  name: ["Prasanna", "Yanumula"],
  town: "Banjara Hills, Hyderabad",
  title: "Prasanna Yanumula, designer clothes on Road No. 10, Banjara Hills",
  description:
    "A designer's clothes shop on Road No. 10 in Banjara Hills, on hills named for people known for their embroidery.",
  intro: "A designer's clothes shop on Road No. 10, Banjara Hills, Hyderabad.",
  light: {
    open: "Open until {until}, {left} from now, by its map listing.",
    closed: "Shut just now. Opens {when} at {opens}, by its map listing.",
  },
  action: { label: "Call the designer", href: "tel:+918125638000" },
  places: ["Hyderabad and Hussain Sagar", "The western hills", "Banjara Hills", "The shop"],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "These hills dressed well first",
      lead: "A clothes shop could hardly ask for a better address to explain.",
      chapters: [
        {
          title: "Mirrors and coins",
          text: [
            "The Banjaras carried salt and grain across country. Their embroidery sets mirrors, beads and coins into cloth, much of it red.",
          ],
          picture: {
            name: "kanchali",
            alt: "A red embroidered blouse and striped skirt with small mirrors on a museum stand",
            caption: "Banjara dress from Saurashtra, in a Toronto museum",
          },
        },
        {
          title: "A name kept",
          text: [
            "Mehdi Nawaz Jung bought land here in 1927. Offered the honour of the name, he held that it belonged to the Banjaras.",
          ],
          picture: {
            name: "banjara-hills",
            alt: "A city road with cars between tall buildings under a blue sky with white clouds",
            caption: "A road in Banjara Hills",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "rail",
      menu: "The rail",
      on: "deep",
      title: "Who gets dressed here",
      lead: "The shop's map listing names them.",
      offers: [{ name: "Weddings" }, { name: "Women" }, { name: "Men" }, { name: "Children" }],
    },
    {
      as: "lit",
      id: "park",
      on: "paper",
      title: "The neighbours in full colour",
      text: "KBR National Park lies under two kilometres off, with peacocks in it. Somebody else round here takes an outfit seriously.",
      picture: {
        name: "kbr-park",
        alt: "Dense green trees beyond a road with parked cars, seen from above",
        caption: "KBR National Park from above",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Arrows from Road No. 10",
      lead: "Each points the true way from the door, for whoever came to look and stayed to wander.",
      stops: [
        "Grand Ma Bakery",
        ["Radisson Blu Plaza Hotel", "Radisson Blu Plaza"],
        "Nandi Nagar bus stand",
        ["Kalakriti art Gallery", "Kalakriti Art Gallery"],
        "Sarvat Bari Park",
        ["Kasu Brahmananda Reddy National Park", "KBR National Park"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Six days of the week",
      lead: "Monday to Saturday, 8 in the morning to 6, by the map listing.",
      note: "Dressing for a date that cannot move? Ring 81256 38000 first.",
    },
  ],
  ending: { as: "roof", line: "The hills set the standard" },
  address: ["8-2-618/20/D, Road No. 10", "Banjara Hills, Hyderabad 500034"],
  phone: { label: "81256 38000", href: "tel:+918125638000" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11411700921" },
    { label: "Wikipedia on Banjara Hills", href: "https://en.wikipedia.org/wiki/Banjara_Hills" },
    { label: "Wikipedia on the Banjaras", href: "https://en.wikipedia.org/wiki/Banjara" },
    {
      label: "Wikipedia on KBR National Park",
      href: "https://en.wikipedia.org/wiki/Kasu_Brahmananda_Reddy_National_Park",
    },
  ],
};

export default story;
