import type { Story } from "@/story/story";

const story: Story = {
  theme: "tangerine",
  photos: "natural",
  opening: "window",
  name: ["Shree Jagannath", "Gajak Bhandar"],
  town: "Johari Bazar, Jaipur",
  title: "Shree Jagannath Gajak Bhandar, gajak on Ghee Walon Ka Rasta",
  description:
    "A gajak shop on Ghee Walon Ka Rasta in Jaipur, the lane named for ghee sellers, with sesame sweets for the kite season.",
  intro: "A gajak and sweet shop on Ghee Walon Ka Rasta in Johari Bazar, Jaipur.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919636648699" },
  places: ["Jaipur and its hills", "The old city", "Around Johari Bazar", "The shop's door"],
  sections: [
    {
      as: "beside",
      id: "lane",
      menu: "The lane",
      on: "deep",
      title: "A lane that says ghee",
      lead: "Ghee Walon Ka Rasta means the way of the ghee people. A sweet shop could hardly ask for better.",
      chapters: [
        {
          title: "Drawn with a ruler",
          text: [
            "Jaipur was founded in 1727 by Jai Singh II and planned on a grid, with Vidyadhar Bhattacharya as its designer. This lane is one of the side streets in that drawing.",
          ],
          picture: {
            name: "jaipur-1914",
            alt: "An old printed map of Jaipur showing the walled city laid out in straight blocks",
            caption: "Jaipur on a Baedeker map of 1914",
          },
        },
        {
          title: "Named for its sellers",
          text: [
            "The researcher Garima Dhabhai writes that the lane is named after ghee retailers, and that its loud season is Diwali, when loudspeakers call out for them.",
            "Sesame needs no loudspeaker. It waits for a cold morning and does the rest itself.",
          ],
        },
      ],
    },
    {
      as: "sheets",
      id: "winter",
      menu: "Winter",
      title: "Sesame first, then kites",
      lead: "The new year has one date that Jaipur keeps on its roofs. It falls in the middle of January.",
      chapters: [
        {
          title: "Beaten into shape",
          text: [
            "Gajak is sesame and jaggery. The dough is hammered until the seeds break and give up their oil. Nobody in this story gets off lightly, least of all the sesame.",
          ],
          picture: {
            name: "sesame-french",
            alt: "Old engraving of a sesame plant with long leaves, white flowers and a seed pod",
            caption: "Sesame, drawn for a French book of plants",
          },
        },
        {
          title: "Sakraat",
          text: [
            "That is what Rajasthan calls Makar Sankranti. Gajak and til patti are among its sweets, and the sky over Jaipur fills with kites.",
          ],
          picture: {
            name: "roof-kites",
            alt: "Three young people flying kites from old brick rooftops",
            caption: "Kite flying on the roofs of Pushkar, also in Rajasthan",
          },
        },
        {
          title: "Cut",
          text: [
            "Up there the game is to cut the other flyer's string. Down here the only thing that needs cutting is a slab of something sweet.",
          ],
          picture: {
            name: "kite-festival",
            alt: "A long train of blue and black kites climbing into a clear sky",
            caption: "Kites on one string at a festival in India",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "counter",
      menu: "The sweets",
      on: "ground",
      title: "Things worth climbing down for",
      lead: "As the shop's trade listings have them. Besan laddu and a gajak roll are listed too.",
      offers: [
        { name: "Gajak", detail: "The name on the board, and the reason for the month." },
        { name: "Gud gajak", detail: "Gud is jaggery. The sesame has company." },
        { name: "Revari", detail: "Small enough to take one while deciding about the rest." },
        { name: "Tilpatti", detail: "Sesame in a thin sheet. It does not travel far uneaten." },
        { name: "Chikki", detail: "The crunchy one. Conversation pauses." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "From the ghee lane, on foot",
      lead: "Each arrow points the true way from the door. Fly a kite over any of them at your own risk.",
      stops: [
        "LMB Hotel",
        "Badi Chaupar",
        "Hawa Mahal",
        "Sanganeri Gate",
        ["Jantar Mantar", "Jantar Mantar"],
        "City Palace",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Visit",
      on: "deep",
      title: "Before the kites go up",
      lead: "12A Ghee Walon Ka Rasta, Johari Bazar. Hours are the ones on the map.",
      note: "Listings differ about closing time and telephone. Late in the day, ring first on 96366 48699.",
    },
  ],
  ending: { as: "roof", line: "Take some up to the roof" },
  address: ["12A Ghee Walon Ka Rasta, Johari Bazar", "Jaipur, Rajasthan 302003"],
  phone: { label: "96366 48699", href: "tel:+919636648699" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4716648089" },
    {
      label: "IndiaMART listing",
      href: "https://www.indiamart.com/shree-jagannath-gajak-bhandar/",
    },
    {
      label: "TradeIndia listing",
      href: "https://www.tradeindia.com/shree-jagannath-gajak-bhandar-38548878/",
    },
    {
      label: "Garima Dhabhai on the bazaars",
      href: "https://mcrg.ac.in/6thCSC/6thCSC_Full_Papers/Garima.pdf",
    },
    { label: "Wikipedia on Jaipur", href: "https://en.wikipedia.org/wiki/Jaipur" },
    { label: "Wikipedia on gajak", href: "https://en.wikipedia.org/wiki/Gajak" },
    { label: "Wikipedia on Sankranti", href: "https://en.wikipedia.org/wiki/Makar_Sankranti" },
  ],
};

export default story;
