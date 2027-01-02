import type { Story } from "@/story/story";

const story: Story = {
  theme: "carmine",
  photos: "natural",
  opening: "sill",
  name: ["DRM", "Cafe"],
  town: "Ramnagar, Khanakul",
  title: "DRM Cafe, momo at Ramnagar, Khanakul",
  description:
    "DRM Cafe is a momo cafe at Ramnagar, Khanakul. The dumpling came a long way to get here, to a road that ends at the village Rammohan Roy left from.",
  intro: "A cafe for momo, Chinese food, pizza and coffee at Ramnagar, Khanakul.",
  light: {
    open: "By its map listing, open until {until}, {left} from now.",
    closed: "By its map listing, shut now. Opens {when} at {opens}.",
  },
  action: { label: "Call the cafe", href: "tel:+916297116768" },
  places: ["Rivers and fields of Hooghly", "Khanakul", "Around Ramnagar", "The cafe's door"],
  sections: [
    {
      as: "years",
      id: "journey",
      menu: "The road",
      on: "paper",
      title: "The momo took the long road",
      lead: "Ramnagar is flat rice country. The momo is a mountain favourite. Somebody had to travel.",
      chapters: [
        {
          year: "1200s",
          title: "Dumplings set out",
          text: [
            "It is generally believed that Mongols brought dumplings out of China in the 13th century. No receipt survives.",
          ],
          picture: {
            name: "mountain",
            alt: "Black and white photograph of snowy peaks above a field of broken rock",
            caption: "A peak north of Kangchenjunga, from a book of 1906",
          },
        },
        {
          year: "1830",
          title: "A neighbour goes the other way",
          text: [
            "Rammohan Roy, born at Radhanagar about two kilometres up the road, travelled to Britain. He went without a single momo shop to see him off.",
          ],
          picture: {
            name: "portrait",
            alt: "Painting of Rammohan Roy in a red robe and gold shawl, holding a book",
            caption: "A painting of Rammohan Roy",
          },
        },
        {
          year: "1959",
          title: "Recipes come down to India",
          text: [
            "Tibetans who moved to India after that year brought their momo recipes with them. The steamer has been busy ever since.",
          ],
          picture: {
            name: "steamer",
            alt: "Rows of lidded brass pots stacked on a wooden shelf",
            caption: "Brass momo steamers",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "End of the road: the counter",
      lead: "Its Facebook page calls it a place for momo lovers. The rest of the card travelled well too.",
      offers: [
        { name: "Momo", detail: "The guest of honour. Eight centuries on the way, so say hello." },
        {
          name: "Chinese",
          detail: "Food from the country that the first dumplings are believed to have left.",
        },
        { name: "Pizza", detail: "A traveller from the opposite direction." },
        { name: "Coffee", detail: "For whoever has momo steam on their glasses." },
        { name: "Takeaway or a seat", detail: "Both are marked on the map, and so is free Wi-Fi." },
      ],
    },
    {
      as: "lit",
      id: "bristol",
      menu: "The village",
      on: "paper",
      title: "A copy of somewhere far",
      text: "Radhanagar's memorial to Rammohan Roy copies his resting place in Bristol. This corner of Khanakul knows that things can travel.",
      picture: {
        name: "bristol",
        alt: "A stone canopy with pillars and a dome over a tomb, on grass in winter",
        caption: "Rammohan Roy's tomb at Arnos Vale, Bristol",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Shorter trips from the door",
      lead: "Every arrow points the true way from DRM Cafe. None of these needs a ship.",
      stops: [
        "Ramnagar Atul Vidyalaya",
        "Mamoni Cinema",
        "Bipin Bihari Singh Public Library",
        "Khanakul Police Station",
        "Kana Nadi",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "Your turn to travel",
      lead: "On the Pursura-Radhanagar Road at Ramnagar.",
      note: "Hours are from the map listing, and another listing differs. Ring 62971 16768 first.",
    },
  ],
  ending: { as: "roof", line: "The momo has arrived" },
  address: ["Pursura-Radhanagar Road", "Khanakul, West Bengal 712406"],
  phone: { label: "62971 16768", href: "tel:+916297116768" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12698086051" },
    { label: "The shop's Facebook page", href: "https://www.facebook.com/drmcaferamnagar/" },
    {
      label: "Justdial listing",
      href: "https://www.justdial.com/Hooghly/Drm-Cafe-Momo-Special-Near-Ramnagar-Khanakul/9999PXX33-XX33-240126224107-V5J4_BZDET/photos?amp=1",
    },
    { label: "Wikipedia on momo", href: "https://en.wikipedia.org/wiki/Momo_(food)" },
    {
      label: "Hooghly district on Radhanagar",
      href: "https://hooghly.nic.in/arambagh-sub-division/",
    },
    { label: "Wikipedia on Rammohan Roy", href: "https://en.wikipedia.org/wiki/Ram_Mohan_Roy" },
  ],
};

export default story;
