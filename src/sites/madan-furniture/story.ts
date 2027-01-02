import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  photos: "natural",
  opening: "panel",
  name: ["Madan", "Furniture"],
  town: "Surajpur, Haryana",
  title: "Madan Furniture, by the railway at Surajpur, Haryana",
  description:
    "A furniture shop near NH5 at Surajpur, beside the railway to Kalka. Everything around it is going somewhere. Furniture is what stays.",
  intro: "A furniture shop by the railway at Surajpur, near Pinjore, where the road heads uphill.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+917404163825" },
  places: ["Where the hills begin", "The Surajpur valley", "Road and railway", "The shop's door"],
  sections: [
    {
      as: "sheets",
      id: "moving",
      menu: "Passing by",
      on: "paper",
      title: "Everything here is passing",
      lead: "The highway nearby, NH5, runs from Firozpur to the China border. Furniture is not going anywhere.",
      chapters: [
        {
          title: "The trains",
          text: [
            "The map puts the line from Delhi to Kalka twenty-eight metres from the door. No chair in the shop has ever caught it.",
          ],
          picture: {
            name: "kalka-platforms",
            alt: "Red narrow gauge coaches beside a covered station platform with a man walking along it",
            caption: "The Shimla narrow gauge platforms at Kalka",
          },
        },
        {
          title: "Then uphill",
          text: [
            "At Kalka, passengers for Shimla change to a smaller train. Its line opened in 1903 and takes the hills through about a hundred tunnels.",
            "Wardrobes are advised to stay in Surajpur.",
          ],
          picture: {
            name: "pinjore-garden",
            alt: "A rusty old steam engine on wheels standing on a plinth in a garden, beside a sign",
            caption: "An old engine at rest in Pinjore Gardens",
          },
        },
        {
          title: "The one that sits",
          text: [
            "A painter once thought a plain chair worth a whole canvas. It has held still since 1888, which is what is wanted of a chair.",
          ],
          picture: {
            name: "chair",
            alt: "Painting of a yellow wooden chair with a woven seat, a pipe lying on it, on a tiled floor",
            caption: "Van Gogh's chair, painted by its owner",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "stays",
      menu: "The shop",
      on: "deep",
      title: "What stops at this door",
      lead: "A furniture shop, by its map listing. The rest is best asked across the counter.",
      offers: [
        { name: "Furniture", detail: "The part of a home that waits for everybody else." },
        { name: "Six days a week", detail: "Monday to Saturday, nine to seven, by its listing." },
        {
          name: "Off the highway",
          detail: "About a hundred metres from NH5. Slow down before you arrive.",
        },
        { name: "A telephone", detail: "74041 63825. Ask what is in, before you set out." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Where the others are going",
      lead: "Each arrow points the true way from the shop.",
      stops: [
        "Kaushalya Dam",
        "Yadavindra Gardens",
        ["Pinjore", "Pinjore town"],
        ["Kalka", "Kalka station"],
        "Chandigarh",
        "Kasauli",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "Furniture keeps still till seven",
      lead: "Near NH5, Surajpur, Haryana. Hours as the map lists them.",
      note: "Coming from far? Ring 74041 63825 first.",
    },
  ],
  ending: { as: "roof", line: "This is your stop" },
  address: ["Near NH5, Surajpur", "Haryana 134104"],
  phone: { label: "74041 63825", href: "tel:+917404163825" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11137531118" },
    {
      label: "Wikipedia on the Delhi to Kalka line",
      href: "https://en.wikipedia.org/wiki/Delhi%E2%80%93Kalka_line",
    },
    {
      label: "Wikipedia on the Kalka to Shimla railway",
      href: "https://en.wikipedia.org/wiki/Kalka%E2%80%93Shimla_Railway",
    },
    {
      label: "Wikipedia on NH5",
      href: "https://en.wikipedia.org/wiki/National_Highway_5_(India)",
    },
  ],
};

export default story;
