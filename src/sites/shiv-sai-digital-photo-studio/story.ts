import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "sill",
  name: ["Shiv Sai", "Digital Photo Studio"],
  town: "Neb Sarai, Delhi",
  title: "Shiv Sai Digital Photo Studio and Color Lab, Neb Sarai",
  description:
    "A photo studio and colour lab at Neb Sarai, Delhi, down the road from a university that teaches at a distance and still asks for your photograph.",
  intro: "A photo studio and colour lab on IGNOU Road, Neb Sarai, Delhi.",
  action: { label: "Call the studio", href: "tel:+919810234277" },
  places: ["South Delhi", "Around Neb Sarai", "Near IGNOU Road", "The studio's door"],
  sections: [
    {
      as: "beside",
      id: "face",
      menu: "The photo",
      on: "paper",
      title: "Distance learning, close-up face",
      lead: "IGNOU, the open university up the way, teaches from afar. It would still like to see you.",
      chapters: [
        {
          title: "A very large class",
          text: [
            "The university was set up in 1985. For 2023 to 2024 it took 753,286 registrations. That is a lot of people to tell apart.",
          ],
          picture: {
            name: "box-camera",
            alt: "A black box camera with a leather handle and a round front lens",
            caption: "A box camera",
          },
        },
        {
          title: "Under 100 KB",
          text: [
            "Its online admission form asks for a passport photograph of less than 100 KB, in JPEG. A whole face, and it must travel light.",
          ],
          picture: {
            name: "plate-camera",
            alt: "An old black camera with its back and spring taken out, beside a box of plates",
            caption: "A falling plate camera, an older sort",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "work",
      menu: "The work",
      on: "deep",
      title: "From passport to wedding album",
      lead: "What the studio's directory listing names, from the smallest print to the longest day.",
      offers: [
        {
          name: "Passport and ID photos",
          detail: "Chin up, eyes open, and try to look like yourself.",
        },
        { name: "Weddings", detail: "Photographs and video, and pre-wedding shoots too." },
        {
          name: "Babies and children",
          detail: "Sitting still is not a condition anyone can enforce.",
        },
        { name: "Albums and frames", detail: "For pictures that deserve better than a phone." },
        {
          name: "Old video tape to CD",
          detail: "The listing names this too. Look in that drawer.",
        },
      ],
    },
    {
      as: "lit",
      id: "sense",
      on: "field",
      title: "A garden for the other senses",
      text: "The Garden of Five Senses is 726 metres from the door. Sight is the one a photo studio can help you take home.",
      picture: {
        name: "sculpture",
        alt: "A tall metal sculpture made of many small windmill wheels against a blue sky",
        caption: "A sculpture in the Garden of Five Senses",
      },
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "paper",
      title: "Every arrow from the studio",
      lead: "Hold still for the photograph first. Then these are the ways out.",
      stops: [
        "HDFC Bank",
        "Ambience Library",
        "National Dance Theatre",
        "The Garden of Five Senses",
        ["Indira Gandhi National Open University", "IGNOU"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Where to bring your face",
      lead: "Khasra 117/2, IGNOU Road, near Mother Dairy, Neb Sarai.",
      note: "Ring before setting out: 98102 34277 or 99102 90649.",
    },
  ],
  ending: {
    as: "picture",
    line: "Hold that smile",
    picture: {
      name: "elephants",
      alt: "A row of large reddish stone elephants behind a low curved wall",
      caption: "Elephants in the Garden of Five Senses",
    },
  },
  address: ["Khasra 117/2, IGNOU Road", "Neb Sarai, Delhi 110068"],
  phone: { label: "98102 34277", href: "tel:+919810234277" },
  sources: [
    { label: "The studio's map listing", href: "https://www.openstreetmap.org/node/7146792798" },
    {
      label: "The studio's directory listing",
      href: "https://www.sulekha.com/shiv-sai-digital-photo-studio-neb-sarai-delhi-contact-address",
    },
    {
      label: "Wikipedia on IGNOU",
      href: "https://en.wikipedia.org/wiki/Indira_Gandhi_National_Open_University",
    },
    { label: "IGNOU's admission portal", href: "https://ignouadmission.samarth.edu.in/" },
  ],
};

export default story;
