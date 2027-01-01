import type { Story } from "@/story/story";

const story: Story = {
  theme: "sky",
  photos: "natural",
  opening: "panel",
  name: ["Daljeet", "Photocopy Service"],
  town: "Patel Chest, Delhi",
  title: "Daljeet Photocopy Service at Patel Chest, Delhi University",
  description:
    "A photocopy counter at Patel Chest by Delhi University, on a corner known by the name of a chest institute. Breathe in, copy, breathe out.",
  intro: "Photocopies, colour scans and prints at Patel Chest, by Delhi University.",
  action: { label: "Call the shop", href: "tel:+919312580221" },
  places: ["Delhi and the Yamuna", "North Delhi", "Patel Chest", "The counter's door"],
  sections: [
    {
      as: "beside",
      id: "chest",
      menu: "The name",
      on: "paper",
      title: "Take a deep breath",
      lead: "Few places to get notes copied are named for your lungs.",
      chapters: [
        {
          title: "A chest, of the medical kind",
          text: [
            "The Vallabhbhai Patel Chest Institute, named after Vallabhbhai Patel, was opened on 12 January 1953 by Rajkumari Amrit Kaur.",
            "Its full name is a mouthful. Patel Chest will do, and the address here says just that.",
          ],
          picture: {
            name: "institute",
            alt: "A red and cream building behind a railing gate, with an auditorium's name across the front",
            caption: "The institute's Paintal Memorial auditorium",
          },
        },
        {
          title: "Exam week",
          text: [
            "A worker at another copy shop here told The Patriot that exam time once meant 2,000 to 2,500 photocopies a day. That is a lot of other people's handwriting.",
          ],
          picture: {
            name: "glass",
            alt: "A photocopier with its lid raised, showing the glass and the control panel",
            caption: "The glass where the notes go, face down",
          },
        },
        {
          title: "Before it was a verb",
          text: [
            "In 1913 the Photostat was a machine on legs, and its makers were touchy. “Don't Confuse the Photostat with any other apparatus,” ran the advertisement.",
          ],
          picture: {
            name: "photostat-ad",
            alt: "A printed advertisement with a drawing of a camera mounted on a wooden stand",
            caption: "An advertisement in Engineering News, 1913",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "What comes out of Shop No. 1",
      lead: "From the shop's own listing. Justdial dates the business to 1978.",
      offers: [
        { name: "Photocopies", detail: "It is the middle name of the shop." },
        { name: "Colour scanning", detail: "For the diagram that only makes sense in red." },
        { name: "Colour printing", detail: "From the computer to your hand." },
        { name: "Fax", detail: "Yes, still. Somewhere, somebody is waiting for one." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the chowk",
      lead: "Each one points the true way from the door. Libraries and colleges all round, which explains the paper.",
      stops: [
        ["Vallabhbhai Patel Chest Institute", "The Chest Institute"],
        "Braille Library",
        "Arts Library",
        "Miranda House",
        ["Shri Ram College of Commerce", "SRCC"],
        ["Sri Guru Tegh Bahadur Khalsa College", "Khalsa College"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Bring your notes to number 1",
      lead: "Shop No. 1, Patel Chest Chowk, on Shreya Mishra Marg.",
      note: "Opening hours differ from list to list, so ring 93125 80221 or 88267 87936, and breathe easy.",
    },
  ],
  ending: {
    as: "picture",
    line: "Now breathe out",
    picture: {
      name: "miranda-gate",
      alt: "A dark gate under thick green trees across a wide road, with a few people and a car",
      caption: "Gate number 4 of Miranda House",
    },
  },
  address: ["Shop No. 1, Patel Chest Chowk", "Delhi University, Delhi 110007"],
  phone: { label: "93125 80221", href: "tel:+919312580221" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14107314025" },
    {
      label: "The shop's IndiaMART profile",
      href: "https://www.indiamart.com/daljeet-photocopy-service/",
    },
    {
      label: "Maps of India listing",
      href: "https://www.mapsofindia.com/whitepages/businesses/index/dfsdgdsfg",
    },
    {
      label: "Wikipedia on the Chest Institute",
      href: "https://en.wikipedia.org/wiki/Vallabhbhai_Patel_Chest_Institute",
    },
    {
      label: "The Patriot on Patel Chest",
      href: "https://thepatriot.in/delhi-ncr/blotting-their-photocopy-book-34331",
    },
  ],
};

export default story;
