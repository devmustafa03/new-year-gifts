import type { Story } from "@/story/story";

const story: Story = {
  theme: "carmine",
  photos: "natural",
  opening: "sill",
  name: ["Tandoori Snacks", "Point"],
  town: "Kakrola Road, Delhi",
  title: "Tandoori Snacks Point (तंदूरी स्नैक्स पॉइंट), Kakrola Road, Delhi",
  description:
    "तंदूरी स्नैक्स पॉइंट, Tandoori Snacks Point, at 88 Kakrola Road, Delhi. The first word of its name goes back to the clay ovens of Akkad.",
  intro: "तंदूरी स्नैक्स पॉइंट: tandoori, Indian and Chinese food on Kakrola Road.",
  action: { label: "Call the counter", href: "tel:+919990553555" },
  places: ["Delhi and the Yamuna", "South-west Delhi", "Around Kakrola Road", "The shop's door"],
  sections: [
    {
      as: "years",
      id: "word",
      menu: "The word",
      on: "paper",
      title: "The sign starts in Akkad",
      lead: "Snacks and point came over from English. The word tandoori has been travelling far longer.",
      chapters: [
        {
          year: "First",
          title: "Tinuru, a clay oven",
          text: [
            "That was the word in Akkadian, written in wedge marks on clay. It turns up as early as the Epic of Gilgamesh.",
          ],
          picture: {
            name: "tablet",
            alt: "A broken clay tablet covered in small, close rows of wedge-shaped writing",
            caption: "A Gilgamesh tablet, the eleventh, British Museum",
          },
        },
        {
          year: "Then",
          title: "Tanur, in Persian",
          text: ["Persian took the oven and kept most of the word."],
        },
        {
          year: "Now",
          title: "Tandoor, on a sign",
          text: [
            "Hindustani made it tandur. Add an i for the food that comes out, and you have the first word over this counter.",
          ],
        },
      ],
    },
    {
      as: "beside",
      id: "oven",
      menu: "The oven",
      on: "deep",
      title: "An oven with a long memory",
      lead: "The word is old. The shape of the thing is no newcomer either.",
      chapters: [
        {
          title: "Found at Kalibangan",
          text: [
            "Diggers in Rajasthan found ovens inside houses older than the Harappan city there. They closely resembled the region's tandoors of today.",
          ],
          picture: {
            name: "kalibangan-mound",
            alt: "A bare earthen mound with low green bushes under a pale sky",
            caption: "The western mound at Kalibangan, 2003",
          },
        },
        {
          title: "Dough on the wall",
          text: [
            "In a tandoor the dough is stuck to the hot inner wall and bakes there. It gets one chance to hold on.",
          ],
          picture: {
            name: "wheat",
            alt: "Painted plate of two ears of wheat and two loose grains",
            caption: "Wheat, from a Vilmorin seed house plate",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "offer",
      menu: "The food",
      on: "field",
      title: "Three kitchens, one counter",
      lead: "From the shop's name and its map listing.",
      offers: [{ name: "Tandoori" }, { name: "Indian" }, { name: "Chinese" }, { name: "Snacks" }],
    },
    {
      as: "signpost",
      id: "around",
      title: "Najafgarh, arrow by arrow",
      lead: "Najafgarh has a Delhi Gate of its own. Each arrow points the true way from the door.",
      stops: [
        "Hanuman Mandir",
        "Najafgarh Stadium",
        ["Tehsil Najafgarh", "Tehsil office"],
        "Public Library",
        "Delhi Gate",
        ["Najafgarh Post Office", "Post office"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Where the word lives",
      lead: "88, Shop No. 1, Kakrola Road, Delhi.",
      note: "For today's hours, ring first on 99905 53555.",
    },
  ],
  ending: {
    as: "picture",
    line: "From Akkad to Kakrola Road",
    picture: {
      name: "kakrola-bridge",
      alt: "A narrow metal bridge reflected in still water, with grass on the near bank",
      caption: "The Najafgarh drain at Kakrola Bridge, 2017",
    },
  },
  address: ["88 Shop No. 1, Kakrola Road", "Delhi 110043"],
  phone: { label: "99905 53555", href: "tel:+919990553555" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/8412882641" },
    { label: "Wiktionary on tandoor", href: "https://en.wiktionary.org/wiki/tandoor" },
    { label: "Wikipedia on the tandoor", href: "https://en.wikipedia.org/wiki/Tandoor" },
    {
      label: "Penn Museum on Kalibangan",
      href: "https://www.penn.museum/sites/expedition/kalibangan/",
    },
  ],
};

export default story;
