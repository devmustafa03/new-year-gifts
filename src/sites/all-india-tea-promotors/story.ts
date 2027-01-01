import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "panel",
  name: ["India Tea", "Promoters"],
  town: "Malcha Marg, New Delhi",
  title: "India Tea Promoters, tea on Malcha Marg, New Delhi",
  description:
    "A tea business at 23-24 Malcha Marg market, in the Delhi quarter laid out for embassies. Assam, Darjeeling and the Nilgiris, told apart by height.",
  intro: "A tea business at shops 23 and 24, Malcha Marg market, in the Diplomatic Enclave.",
  action: { label: "Call about tea", href: "tel:+911126113513" },
  places: [
    "Delhi and the Yamuna",
    "Chanakyapuri beside the Ridge",
    "Around Malcha Marg",
    "Malcha Marg market",
  ],
  sections: [
    {
      as: "sheets",
      id: "teas",
      menu: "Three teas",
      on: "deep",
      title: "The other diplomats",
      lead: "Chanakyapuri was laid out in the 1950s for embassies. Here are three envoys, ranked by altitude.",
      chapters: [
        {
          title: "Assam, near sea level",
          text: [
            "Grown mostly in the lowlands of the Brahmaputra valley. It is known for body, a malty flavour and a strong bright colour. It does not do small talk.",
          ],
          picture: {
            name: "assam",
            alt: "Rows of clipped tea bushes on flat ground under thin tall trees",
            caption: "A tea estate in Dibrugarh district, Assam",
          },
        },
        {
          title: "Darjeeling, 600 to 2,000 metres",
          text: [
            "Steep Himalayan slopes, often in fog or cloud. In 2004 the name was registered as a geographical indication, so it cannot be borrowed. Diplomatic immunity of a sort.",
          ],
          picture: {
            name: "darjeeling",
            alt: "Tea bushes on a hillside with a hazy green valley and ridges behind",
            caption: "A tea garden in Darjeeling",
          },
        },
        {
          title: "Nilgiri, 1,000 to 2,500 metres",
          text: [
            "From the mountains of Tamil Nadu, picked through nearly the whole year. Brisk and fragrant, and it stays clear as it cools.",
          ],
          picture: {
            name: "nilgiri",
            alt: "Slopes covered in tea bushes with a pointed blue peak in the distance",
            caption: "Tea plantations at Kodanad, Nilgiris",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "leaf",
      menu: "The leaf",
      on: "paper",
      title: "Two leaves and a bud",
      text: "That is the classic pick. For black tea the leaves are withered, rolled and left to darken completely. Green tea is heated early, before it gets ideas.",
      picture: {
        name: "tea-branch",
        alt: "Coloured botanical plate of a leafy branch with dark green leaves, with small flower parts drawn below",
        caption: "The tea plant, from a French botanical work of 1801",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "Present your credentials",
      lead: "One word will do, and the word is tea.",
      offers: [
        { name: "Tea", detail: "The whole point. Ask which garden or region yours comes from." },
        { name: "Wholesale", detail: "Justdial lists the business as a tea wholesaler." },
        { name: "Shops 23 and 24", detail: "In the NDMC market on Malcha Marg." },
        {
          name: "011 2611 3513",
          detail: "The number on the map. A short call beats a long drive.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Foreign and domestic relations",
      lead: "Each arrow points the true way from the market. The forest on the Ridge is about two kilometres off.",
      stops: [
        ["Carmel Convent School", "Carmel Convent"],
        "Delhi School of Music",
        ["Fire Station Chanakyapuri", "Fire station"],
        "American Embassy School",
        ["National Police Memorial Museum", "Police museum"],
        ["Central Ridge Reserve Forest", "Central Ridge forest"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "No visa required",
      lead: "23-24 Malcha Marg market, Chanakyapuri.",
      note: "Listings also write India Tea Promoters Bureau, or All India Tea Promotors. Ring first: 011 2611 3513.",
    },
  ],
  ending: { as: "roof", line: "The kettle has been briefed" },
  address: ["23-24 Malcha Marg", "New Delhi 110021"],
  phone: { label: "011 2611 3513", href: "tel:+911126113513" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/5136712320" },
    {
      label: "Justdial listing",
      href: "https://www.justdial.com/Delhi/India-Tea-Promoters-Bureau-Near-American-EmbassyNdmc-Market-Chanakya-Puri/011P2010844_BZDET",
    },
    {
      label: "magicpin listing",
      href: "https://magicpin.in/New-Delhi/Malcha-Marg/Restaurant/India-Tea-Promoters-Bureau/store/c33550/",
    },
    { label: "Wikipedia on Chanakyapuri", href: "https://en.wikipedia.org/wiki/Chanakyapuri" },
    { label: "Wikipedia on Assam tea", href: "https://en.wikipedia.org/wiki/Assam_tea" },
    { label: "Wikipedia on Darjeeling tea", href: "https://en.wikipedia.org/wiki/Darjeeling_tea" },
    { label: "Wikipedia on Nilgiri tea", href: "https://en.wikipedia.org/wiki/Nilgiri_tea" },
    { label: "Wikipedia on tea processing", href: "https://en.wikipedia.org/wiki/Tea_processing" },
  ],
};

export default story;
