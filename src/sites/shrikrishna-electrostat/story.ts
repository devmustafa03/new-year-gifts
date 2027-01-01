import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "panel",
  name: ["Shrikrishna", "Electrostat"],
  town: "Padav Pul, Gwalior",
  title: "Shrikrishna Electrostat, photocopies at Padav Pul, Gwalior",
  description:
    "A copy shop at Padav Pul in Gwalior, the city where one of the oldest carved zeros is still on its stone.",
  intro: "A photocopy shop at Padav Pul in Gwalior.",
  action: { label: "Call the shop", href: "tel:+919827354180" },
  places: [
    "Gwalior and the country around",
    "The city under the fort",
    "Around Padav Pul",
    "The copy shop's door",
  ],
  sections: [
    {
      as: "beside",
      id: "zero",
      menu: "The zero",
      on: "paper",
      title: "Gwalior's most copied original",
      lead: "It is round, it is small, and it means nothing. It is carved in stone about two kilometres from here.",
      chapters: [
        {
          title: "In the year 876",
          text: [
            "An inscription in the Chaturbhuj temple, on Gwalior Fort, notes a garden measuring 270 by 187 and a supply of 50 garlands a day.",
            "The 270 and the 50 end in a small circle. It is one of the oldest zeros anybody has found carved.",
          ],
          picture: {
            name: "inscription",
            alt: "A carved stone inscription with the number 270 circled and shown enlarged",
            caption: "The inscription, with its 270 picked out",
          },
        },
        {
          title: "A house for nothing",
          text: [
            "The temple is cut into the rock of the fort. Nothing has rarely had such a solid home.",
          ],
          picture: {
            name: "temple",
            alt: "A small stone temple with a pointed tower set into a rock face",
            caption: "Chaturbhuj temple, Gwalior Fort",
          },
        },
      ],
    },
    {
      as: "years",
      id: "travels",
      menu: "Its travels",
      on: "ground",
      title: "Copies of nothing, everywhere",
      lead: "No sign has had a busier life.",
      chapters: [
        {
          year: "Dot",
          title: "Some wrote it as a dot",
          text: [
            "The Bakhshali manuscript, an arithmetic book for merchants, writes zero as a black dot. Gwalior's is the round kind you still use.",
          ],
          picture: {
            name: "numerals",
            alt: "A printed row of old numerals from one to nine, ending in a dot for zero",
            caption: "Bakhshali numerals, as printed in 1887. Zero is the dot",
          },
        },
        {
          year: "Sifr",
          title: "Then it changed its name",
          text: [
            "In Sanskrit it was shunya, empty. Arabic used its own word for empty, sifr, and that is where the English word zero comes from.",
          ],
        },
        {
          year: "1938",
          title: "Then came the machine",
          text: [
            "In 1938 Chester Carlson made the first xerographic copy. It read “10-22-38 Astoria.” Mostly numbers, and the shops have been busy since.",
          ],
        },
      ],
    },
    {
      as: "poster",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "Bring an original",
      lead: "What the shop is listed for. Zeros are reproduced at no loss of roundness.",
      offers: [
        { name: "Photocopies" },
        { name: "Office copies" },
        { name: "Lamination" },
        { name: "Poster printing" },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "From Padav Pul, this way",
      lead: "Each arrow points the true way from the door.",
      stops: [
        "Gwalior Junction",
        "Phoolbagh",
        "Baija Taal",
        "Moti Mahal",
        "Captain Roop Singh Stadium",
        "Gwalior Zoo",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Where the copies come out",
      lead: "At Padav Pul, Gwalior.",
      note: "Ring 98273 54180 before a big job, or before a long walk.",
    },
  ],
  ending: {
    as: "picture",
    line: "Nothing lost in copying",
    picture: {
      name: "fort",
      alt: "The long decorated wall and domed towers of a palace on Gwalior Fort",
      caption: "Man Singh's palace on Gwalior Fort",
    },
  },
  address: ["Padav Pul", "Gwalior, Madhya Pradesh 474002"],
  phone: { label: "98273 54180", href: "tel:+919827354180" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11749846519" },
    { label: "The shop on IndiaMART", href: "https://www.indiamart.com/shri-krishna-electostate/" },
    {
      label: "Wikipedia on the Chaturbhuj temple",
      href: "https://en.wikipedia.org/wiki/Chaturbhuj_Temple,_Gwalior",
    },
    { label: "Wikipedia on zero", href: "https://en.wikipedia.org/wiki/0" },
    { label: "Wikipedia on the photocopier", href: "https://en.wikipedia.org/wiki/Photocopier" },
  ],
};

export default story;
