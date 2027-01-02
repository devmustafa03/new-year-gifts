import type { Story } from "@/story/story";

const story: Story = {
  theme: "linen",
  photos: "natural",
  opening: "window",
  name: ["Rachoteshwar", "Communication"],
  town: "Malleshwaram, Bengaluru",
  title: "Rachoteshwar Communication, repairs on Sampige Road",
  description:
    "Phone, laptop and CCTV repairs on Sampige Road in Malleshwaram, Bengaluru, a road named for the champak tree.",
  intro: "Phone, laptop and CCTV repairs on Sampige Road, Malleshwaram.",
  action: { label: "Call the repair shop", href: "tel:+918041626111" },
  places: ["Bengaluru", "Malleshwaram and around", "The grid of crosses", "Sampige Road"],
  sections: [
    {
      as: "beside",
      id: "flower",
      menu: "The flower",
      on: "paper",
      title: "A road named for a flower",
      lead: "Sampige is the Kannada name for champak. The trees that lined this road gave it the name.",
      chapters: [
        {
          title: "Nose first",
          text: [
            "Champak is known for its scent. The flowers run from cream to a yellow orange, and they do not believe in being subtle.",
          ],
          picture: {
            name: "champak-bud",
            alt: "A cream champak bud just opening among large glossy green leaves",
            caption: "A champak flower about to open",
          },
        },
        {
          title: "Bowl or braid",
          text: [
            "People float the flowers in water to scent a room, or wear them in their hair. Nobody has yet found a use for the smell of a hot laptop.",
          ],
          picture: {
            name: "champak-plate",
            alt: "Black and white botanical drawing of champak leaves, open flowers and clusters of fruit",
            caption: "Champak, drawn for a forest flora of 1874",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "bench",
      menu: "The bench",
      on: "deep",
      title: "Less fragrant matters",
      lead: "What goes across the counter, by the shop's own trade listing.",
      offers: [
        {
          name: "Mobile phones",
          detail:
            "Phones and tablets. The cracked, the silent and the one that only charges at an angle.",
        },
        {
          name: "Laptops and desktops",
          detail: "Repairs for the one on the knees and the one under the desk.",
        },
        {
          name: "CCTV",
          detail: "Installed and serviced, so the camera is awake when it should be.",
        },
        { name: "Data recovery", detail: "For the photographs that were definitely backed up." },
      ],
    },
    {
      as: "years",
      id: "name",
      menu: "The quarter",
      on: "paper",
      title: "Before the road had crosses",
      lead: "Malleshwaram takes its name from the Kadu Malleshwara Temple.",
      chapters: [
        {
          year: "1669",
          title: "A village is given",
          text: ["An inscription of this year records Ekoji giving a village to the temple."],
          picture: {
            name: "temple-tower",
            alt: "A red and white carved temple tower between tall trees, with paper lanterns strung in front",
            caption: "The Kadu Malleshwara Temple tower",
          },
        },
        {
          year: "1889",
          title: "A layout is drawn",
          text: [
            "The Wadiyar dynasty of Mysore founded Malleshwaram as a planned layout. Two main roads were named for trees: sampige here, and margosa next door.",
          ],
          picture: {
            name: "margosa-road",
            alt: "A wide road with two wheelers, a blue signboard and large trees along the far side",
            caption: "Margosa Road, the other tree",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Follow your nose",
      lead: "Or follow these. Each arrow points the true way from the spot the map gives the shop.",
      stops: [
        "City Central Library",
        ["Malleshwaram Post Office", "Post Office"],
        ["Malleshwaram 8th Cross Market", "8th Cross Market"],
        ["Shree Sagar CTR", "CTR Shri Sagar"],
        "Swimming Pool Extension Park",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Upstairs on Sampige Road",
      lead: "389, first floor, by the 8th Cross.",
      note: "Directories give more than one address for the shop, so ring 080 4162 6111 before carrying anything heavy.",
    },
  ],
  ending: { as: "roof", line: "Still on the flower's road" },
  address: ["389, 1st Floor, Sampige Road, 8th Cross", "Malleshwaram, Bengaluru 560003"],
  phone: { label: "080 4162 6111", href: "tel:+918041626111" },
  sources: [
    { label: "The shop's IndiaMART page", href: "https://www.indiamart.com/rachoteshwar-comm/" },
    {
      label: "The shop on Sulekha",
      href: "https://www.sulekha.com/rachoteshwar-communication-malleswaram-bangalore-contact-address",
    },
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/5685647407" },
    {
      label: "Citizen Matters on road names",
      href: "https://bengaluru.citizenmatters.in/420-city-road-names-420",
    },
    { label: "Wikipedia on champak", href: "https://en.wikipedia.org/wiki/Magnolia_champaca" },
    { label: "Wikipedia on Malleshwaram", href: "https://en.wikipedia.org/wiki/Malleshwaram" },
  ],
};

export default story;
