import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "sill",
  name: ["Belamour", "Retreat"],
  town: "Patalpani, Mhow",
  title: "Belamour Retreat, a resort on Patalpani Road near Mhow",
  description:
    "A resort in gram Chordiya near Mhow, with an old word for a sweetheart in its name and the Patalpani falls about a kilometre away.",
  intro: "A resort on Patalpani Road in gram Chordiya, near Mhow.",
  light: { open: "Open now, and by its map listing at every other hour too." },
  action: { label: "Call the retreat", href: "tel:+919179975003" },
  places: ["Mhow and the hills", "The edge of the plateau", "Around Patalpani Road", "The retreat"],
  sections: [
    {
      as: "sheets",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "An old word for sweetheart",
      lead: "Belamour sounds like the French for beautiful love. English once borrowed it, then mislaid it.",
      chapters: [
        {
          title: "Ask a poet",
          text: [
            "A belamour was a loved one. Edmund Spenser put the word in The Faerie Queene in 1590. It has since retired from English and, it seems, moved to Patalpani Road.",
          ],
          picture: {
            name: "falls",
            alt: "A white waterfall dropping into a pool between green cliffs, with fields above",
            caption: "Patalpani falls, a kilometre or so from the retreat",
          },
        },
        {
          title: "And below it",
          text: [
            "Pani is water. Patal is the world below. Folklore holds that the pool under the falls reaches all the way down there. Nobody is asked to check.",
          ],
          picture: {
            name: "falls-tall",
            alt: "A distant waterfall framed by two tall flowering stalks above spiky leaves",
            caption: "Patalpani seen from across the gorge",
          },
        },
      ],
    },
    {
      as: "years",
      id: "line",
      menu: "The line",
      on: "deep",
      title: "The little train stayed on",
      lead: "Patal Pani station is 710 metres off, on a railway that has a soft spot for the old ways.",
      chapters: [
        {
          year: "1874",
          title: "A narrow gauge",
          text: [
            "The Holkar State Railway was set up with rails a metre apart, paid for by Maharaja Tukojirao Holkar II.",
          ],
        },
        {
          year: "1876",
          title: "Indore gets a train",
          text: ["The line crossed the Narmada and reached Indore."],
          picture: {
            name: "mg-train",
            alt: "A maroon diesel locomotive marked Mhow beside a crowded platform",
            caption: "A metre gauge passenger train at Mhow in 2015",
          },
        },
        {
          year: "Since",
          title: "One stretch kept",
          text: [
            "Between Patalpani and Kalakund, 9.5 km of the old metre gauge was saved for a heritage train. The climb back is steep enough to want a second engine.",
            "Ask before planning a day around it.",
          ],
        },
      ],
    },
    {
      as: "ledger",
      id: "stay",
      menu: "The stay",
      on: "paper",
      title: "Reasons not to hurry back",
      lead: "What the booking listings and its own page offer.",
      offers: [
        { name: "Cottages and rooms", detail: "Listed as Deluxe and Premium." },
        {
          name: "Camping tents",
          detail: "With a queen bed and a view of the lake, by one listing.",
        },
        { name: "An outdoor pool", detail: "This one has a bottom." },
        { name: "A restaurant", detail: "So the only expedition at lunch is to a chair." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Love is this way, and so on",
      lead: "Every arrow points the true way from the retreat.",
      stops: [
        ["Patal Pani", "Patal Pani station"],
        "Patalpani Falls",
        ["Dr. Ambedkar Nagar", "Mhow station"],
        ["Kalakund", "Kalakund station"],
        "Jam Gate",
        ["Rajwada Palace", "Rajwada, Indore"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Where the sweetheart lives",
      lead: "458/1/17 Patalpani Road, gram Chordiya, Mhow.",
      note: "Ring before setting out. The number, from its Facebook page, is 91799 75003. In the monsoon the water near the falls can rise suddenly.",
    },
  ],
  ending: { as: "roof", line: "Stay a while, belamour" },
  address: ["458/1/17 Patalpani Road, gram Chordiya", "Mhow, Madhya Pradesh 453441"],
  phone: { label: "91799 75003", href: "tel:+919179975003" },
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/11053130408" },
    {
      label: "The retreat's Facebook page",
      href: "https://www.facebook.com/p/Belamour-Retreat-100089061224694/",
    },
    {
      label: "Booking.com listing",
      href: "https://www.booking.com/hotel/in/belamour-retreat.html",
    },
    {
      label: "Goibibo's rooms",
      href: "https://www.goibibo.com/hotels/rooms-of-resort-belamour-retreat-hotel-in-mhow-2043296546513775369/",
    },
    { label: "Wiktionary on belamour", href: "https://en.wiktionary.org/wiki/belamour" },
    {
      label: "Wikipedia on the falls",
      href: "https://en.wikipedia.org/wiki/Patalpani_waterfall",
    },
    {
      label: "Wikipedia on the railway",
      href: "https://en.wikipedia.org/wiki/Akola%E2%80%93Ratlam_line",
    },
    {
      label: "Wikipedia on the heritage train",
      href: "https://en.wikipedia.org/wiki/Patalpani%E2%80%93Kalakund_Heritage_Train",
    },
  ],
};

export default story;
