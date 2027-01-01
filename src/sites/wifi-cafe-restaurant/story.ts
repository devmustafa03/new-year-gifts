import type { Story } from "@/story/story";

const story: Story = {
  theme: "tangerine",
  photos: "natural",
  opening: "panel",
  name: ["Wifi Cafe", "& Restaurant"],
  town: "Ghordour Chatti, Burdwan",
  title: "Wifi Cafe & Restaurant at Ghordour Chatti, Burdwan",
  description:
    "A cafe and restaurant at Ghordour Chatti in Burdwan, opposite the LIC Divisional Office. A cafe called Wifi, at an address that may hold an old word for an inn.",
  intro: "A cafe and restaurant at Ghordour Chatti in Burdwan, opposite the LIC office.",
  light: {
    open: "Open by its map listing until {until}, {left} from now.",
    closed: "Shut by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call the cafe", href: "tel:+917908797701" },
  places: [
    "Burdwan and the Damodar",
    "The town by the river",
    "Around Ghordour Chatti",
    "The cafe's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "inn",
      menu: "The address",
      on: "paper",
      title: "Wifi, at the old inn",
      lead: "The name on the sign is new technology. The last word of the address may be very old hospitality.",
      chapters: [
        {
          title: "What a chati is",
          text: [
            "In Bengali, চটি (chati) can mean a wayside inn, a place for travellers to stop. It can also mean a slipper. An address is likelier to mean the inn.",
            "Ghordour is the word for a horse race. So read slowly, Ghordour Chatti sounds like a good place to pull up.",
          ],
          picture: {
            name: "road-1910",
            alt: "Old photograph of two riders on ponies beneath a large banyan tree",
            caption: "Riders on the Grand Trunk Road, from a book of 1910",
          },
        },
        {
          title: "A very long road, close by",
          text: [
            "The Grand Trunk Road passes a short walk from the cafe. In the sixteenth century Sher Shah Suri repaired that road and had inns built along it for travellers.",
            "Travellers still stop for the same reasons: a seat and something to eat.",
          ],
          picture: {
            name: "curzon-gate",
            alt: "A tall yellow ceremonial arch over a busy street",
            caption: "Curzon Gate, Burdwan, built in 1902 and 1903",
          },
        },
        {
          title: "What the town sends out",
          text: [
            "Burdwan is known for two sweets, sitabhog and mihidana. Both received a GI tag in 2017. Long before file sharing, there was the sweet box.",
          ],
          picture: {
            name: "sweets",
            alt: "A plate of yellow mihidana and white sitabhog topped with cherries",
            caption: "Sitabhog and mihidana of Bardhaman",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "table",
      menu: "The table",
      on: "field",
      title: "Strong signal from the kitchen",
      lead: "What online listings say is served here.",
      offers: [
        { name: "Chinese" },
        { name: "North Indian" },
        { name: "Burgers" },
        { name: "Sandwiches" },
        { name: "Pasta" },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Find your connection",
      lead: "Each arrow points the true way from the cafe's door.",
      stops: [
        "Alisha Bus Stand",
        "Nabadom Park",
        ["St. Xavier's School,Burdwan", "St. Xavier's School"],
        ["Bardhaman Clock Tower", "Clock tower"],
        "Curzon Gate",
        ["Barddhaman Junction", "Burdwan Junction"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "When the inn is in",
      lead: "Opposite the LIC Divisional Office, Ghordour Chatti.",
      note: "These are the hours on the map listing. Other listings differ, so ring 79087 97701 for a late table.",
    },
  ],
  ending: { as: "roof", line: "You are now connected" },
  address: ["Ghordour Chatti, Gopalnagar", "Opposite LIC Divisional Office", "Burdwan 713103"],
  phone: { label: "79087 97701", href: "tel:+917908797701" },
  sources: [
    { label: "The cafe's map listing", href: "https://www.openstreetmap.org/node/10610332528" },
    {
      label: "Justdial listing",
      href: "https://www.justdial.com/Bardhaman/Wifi-Cafe-And-Restaurant-Opposite-Lic-Divisional-Office-Sripally/9999PX342-X342-230312200430-L1K2_BZDET",
    },
    {
      label: "Zomato listing",
      href: "https://www.zomato.com/bardhaman/wifi-cafe-restaurant-bardhaman-locality/order",
    },
    {
      label: "Crazy Masala Food on Burdwan's cafes",
      href: "https://www.crazymasalafood.com/top-20-cafes-of-burdwan/",
    },
    {
      label: "Bengali dictionary on chati",
      href: "https://www.english-bangla.com/bntobn/index/%E0%A6%9A%E0%A6%9F%E0%A6%BF",
    },
    {
      label: "Wikipedia on the Grand Trunk Road",
      href: "https://en.wikipedia.org/wiki/Grand_Trunk_Road",
    },
    { label: "Wikipedia on Bardhaman", href: "https://en.wikipedia.org/wiki/Bardhaman" },
    { label: "Wikipedia on sitabhog", href: "https://en.wikipedia.org/wiki/Sitabhog" },
  ],
};

export default story;
