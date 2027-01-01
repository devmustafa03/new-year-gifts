import type { Story } from "@/story/story";

const story: Story = {
  theme: "mustard",
  photos: "natural",
  opening: "window",
  name: ["Mercury", "Gramophone Hub"],
  town: "Khan Market, New Delhi",
  title: "Mercury Gramophone Hub, vinyl records and repairs at Khan Market",
  description:
    "Shop 15, Mini Market, Khan Market. Vinyl records, record players, and repairs for gramophone players and mobile phones.",
  intro: "Vinyl records, record players and repairs at Shop 15, Mini Market, Khan Market.",
  action: { label: "Call the shop", href: "tel:+919891399585" },
  places: ["Delhi and the Yamuna", "New Delhi", "Around Khan Market", "The shop's door"],
  sections: [
    {
      as: "lit",
      id: "door",
      menu: "The door",
      on: "paper",
      title: "A horn at the door",
      lead: "A record hangs on the signboard, and a gramophone stands on the counter below it.",
      text: "The board calls this “the exclusive vinyl records & gadgets shop”. The horn seems to agree.",
      picture: {
        name: "shop-front",
        alt: "The blue signboard of Mercury Gramophone Hub above a striped awning, with a horn gramophone on a grey counter at the open door",
        caption: "Shop 15, photographed in January 2024",
      },
    },
    {
      as: "beside",
      id: "records",
      menu: "Records",
      on: "deep",
      title: "Before vinyl, there was an insect",
      lead: "A few things worth knowing while someone looks through the sleeves for you.",
      chapters: [
        {
          title: "The lac insect",
          text: [
            "Records were once bound with shellac, a resin that the female lac insect leaves on trees in India and Thailand.",
            "Ground slate or limestone could make up much of the rest. The music was on top of all that.",
          ],
          picture: {
            name: "lac-insect",
            alt: "Colour plate of red and brown lac insects and two encrusted twigs, labelled Tachardia lacca",
            caption: "The lac insect, from a book of Indian insects, 1909",
          },
        },
        {
          title: "Say your name",
          text: [
            "In 1902 the singer Gauhar Jaan recorded in Calcutta for the Gramophone Company, and announced at the end, “My name is Gohar Jan”.",
            "The wax masters went to Germany to be pressed. The name told the people there whose voice they had.",
          ],
          picture: {
            name: "needle",
            alt: "Close view of a record player's arm and needle over a record",
            caption: "A shellac record on a player",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "Old horns and new phones",
      lead: "All of this is painted on the signboard, so nobody has to guess.",
      offers: [
        {
          name: "Vinyl records",
          detail: "Bring the name of the song, or just hum it and hope.",
        },
        {
          name: "Record players",
          detail: "For records that have been waiting in a cupboard.",
        },
        {
          name: "Gramophone repair",
          detail: "Gramophone players are on the repair list, by name.",
        },
        {
          name: "Mobile repair",
          detail: "All mobiles, says the board, and electronic gadgets too.",
        },
        {
          name: "Mobile accessories",
          detail: "For the other thing in your pocket that plays music.",
        },
      ],
    },
    {
      as: "sheets",
      id: "market",
      on: "ground",
      title: "A market made for a new start",
      chapters: [
        {
          title: "Khan Market, 1951",
          text: [
            "The government's Rehabilitation Ministry set up the market in 1951, so that refugees of Partition could make a living.",
            "It began with 154 shops and 74 flats above them. The shop at number 15 has found its own thing to keep turning.",
          ],
          picture: {
            name: "khan-market",
            alt: "A row of shopfronts with signs along a tree shaded road",
            caption: "Shopfronts at Khan Market, 2009",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "deep",
      title: "From the horn, every way",
      lead: "Each arrow points the true way from the door.",
      stops: [
        ["Khan Market", "Khan Market metro"],
        "Barat Ghar",
        "Shree Gopal Mandir",
        ["Tomb of Sikandar Lodhi", "Sikandar Lodhi's tomb"],
        "Lodhi Gardens",
        "India International Center",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Shop 15, Mini Market",
      lead: "Khan Market, New Delhi. Look for the record on the signboard.",
      note: "Carrying a gramophone across Delhi? Ring first: 98913 99585.",
    },
  ],
  ending: { as: "roof", line: "Now lift the needle" },
  address: ["Shop No. 15, Mini Market, Khan Market", "New Delhi 110003"],
  phone: { label: "98913 99585", href: "tel:+919891399585" },
  sources: [
    {
      label: "TheMarkMan's photograph of the shop",
      href: "https://commons.wikimedia.org/wiki/File:Mercury_Gramophone_Hub.jpg",
    },
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11559226279" },
    { label: "Wikipedia on Gauhar Jaan", href: "https://en.wikipedia.org/wiki/Gauhar_Jaan" },
    { label: "Wikipedia on shellac", href: "https://en.wikipedia.org/wiki/Shellac" },
    {
      label: "Wikipedia on the record",
      href: "https://en.wikipedia.org/wiki/Phonograph_record",
    },
    { label: "Wikipedia on Khan Market", href: "https://en.wikipedia.org/wiki/Khan_Market" },
  ],
};

export default story;
