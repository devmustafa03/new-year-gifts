import type { Story } from "@/story/story";

const story: Story = {
  theme: "marquee",
  photos: "natural",
  opening: "banner",
  name: ["Salman'z", "Gold Palace"],
  town: "Oyoor, Kollam",
  title: "Salman'z Gold Palace, a jeweller at Payyacode, Oyoor",
  description:
    "A jewellery shop at Payyacode, Oyoor, in Kollam district, on a coast where gold once came ashore to pay for pepper.",
  intro: "A jewellery shop at Payyacode, Oyoor, in Kollam district.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the jeweller", href: "tel:+914742466474" },
  places: ["Kollam district", "Oyoor and around", "Around Payyacode", "The jeweller's door"],
  sections: [
    {
      as: "beside",
      id: "pepper",
      menu: "Pepper",
      on: "paper",
      title: "Gold came here shopping",
      lead: "Long before this counter, ships came to the Kerala coast carrying gold. They wanted pepper.",
      chapters: [
        {
          title: "A poet saw it",
          text: [
            "An old Tamil poem in the Akananuru has foreign ships reach the port of Muziris with gold and leave with pepper. A fair swap, if you like your food lively.",
          ],
          picture: {
            name: "pepper-malabar",
            alt: "Old engraving of a climbing stem with ribbed leaves and hanging spikes of small berries",
            caption: "Black pepper, as Hortus Malabaricus drew it in 1688",
          },
        },
        {
          title: "Rome counted the cost",
          text: [
            "Pliny the Elder complained that India, China and Arabia drew a hundred million sesterces from the empire each year. He did not sound pleased.",
          ],
          picture: {
            name: "pepper-plate",
            alt: "Coloured botanical plate of a pepper stem with broad green leaves and berries",
            caption: "Black pepper in Köhler's book of medicinal plants, 1890",
          },
        },
      ],
    },
    {
      as: "years",
      id: "found",
      menu: "Found gold",
      on: "deep",
      title: "Some of it stayed in the ground",
      lead: "Kerala has a way of turning up Roman coins.",
      chapters: [
        {
          year: "1846",
          title: "A pot near Kannur",
          text: [
            "Around this year a hoard of mostly gold Roman coins turned up near Kottayam in north Kerala. Guesses at its size run from hundreds to thousands.",
            "Some bore the face of the emperor Tiberius, who is shown here on another coin of his.",
          ],
          picture: {
            name: "coin-face",
            alt: "A gold coin with the head of a man wearing a laurel wreath, ringed by Latin letters",
            caption: "A gold coin of Tiberius, now in a museum at Toulouse",
          },
        },
        {
          year: "1940s",
          title: "A hoard at Eyyal",
          text: [
            "In Thrissur district, in the middle of the decade, Roman gold and silver came up together with old Indian silver. Good company.",
          ],
          picture: {
            name: "coin-back",
            alt: "The other face of a gold coin, showing a seated figure holding a long staff",
            caption: "The other side of the Toulouse coin",
          },
        },
        {
          year: "2013",
          title: "Gold above ground",
          text: [
            "The map dates Salman'z Gold Palace from this year. Here nobody has to dig for it.",
          ],
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The shop",
      on: "paper",
      title: "No ship required",
      lead: "A jeweller at Payyacode, and far easier to reach than from Rome.",
      offers: [
        { name: "Jewellery", detail: "The reason for the Gold in the name." },
        {
          name: "Monday to Saturday",
          detail: "9 in the morning to 7:30 in the evening, by the map listing.",
        },
        { name: "0474 2466474", detail: "Or 89437 74088. Ring and ask before a long trip." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the palace",
      lead: "Each one points the true way from the door.",
      stops: [
        "Chaithanya Auditorium",
        "Canara Bank",
        "Oyur Town Masjid",
        "Oyoor Market",
        "Oyoor Taxi Stand",
        ["NVP Cinemas 4K 3D", "NVP Cinemas"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "The road to the palace",
      lead: "Payyacode, Oyoor, Kollam district.",
      note: "Hours are from the map listing, which shows Sunday shut. Ring 0474 2466474 to be sure.",
    },
  ],
  ending: { as: "roof", line: "Gold, and no digging" },
  address: ["Payyacode", "Oyoor, Kerala 691510"],
  phone: { label: "0474 2466474", href: "tel:+914742466474" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/way/831648566" },
    { label: "Wikipedia on Muziris", href: "https://en.wikipedia.org/wiki/Muziris" },
    {
      label: "Wikipedia on Roman trade with India",
      href: "https://en.wikipedia.org/wiki/Roman_trade_with_India",
    },
    {
      label: "Wikipedia on the Kottayam hoard",
      href: "https://en.wikipedia.org/wiki/Kottayam_coin_hoard",
    },
    {
      label: "A paper on Roman coins in Kerala",
      href: "https://www.jetir.org/papers/JETIR2105828.pdf",
    },
  ],
};

export default story;
