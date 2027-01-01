import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "panel",
  name: ["Chugh", "Electronics"],
  town: "Panje Ke Uttar, Punjab",
  title: "Chugh Electronics on Main Street, Panje Ke Uttar",
  description:
    "An electronics shop on Main Street in Panje Ke Uttar, near Guru Har Sahai, and what the last word of the village's name has to say.",
  intro: "An electronics shop on Main Street in Panje Ke Uttar, near Guru Har Sahai, Punjab.",
  light: {
    open: "Open until {until} by its listing, {left} from now.",
    closed: "Shut just now. By its listing it opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+918906688000" },
  places: ["The Sutlej and the plain", "Fields and villages", "Panje Ke Uttar", "The shop's door"],
  sections: [
    {
      as: "beside",
      id: "upper",
      menu: "The name",
      on: "paper",
      title: "Upper, or possibly north",
      lead: "There is a Panje Ke Uttar and there is a Panje Ke Hithar. The second word does the sorting.",
      chapters: [
        {
          title: "Above and below",
          text: [
            "An old district gazetteer explains two local words. Hithar was land within reach of the river's yearly floods. Utar was the ground just above it.",
            "The village's last name looks very like the second one, and its neighbour has the first. Uttar also means north, so nobody here will swear to it.",
          ],
          picture: {
            name: "district-map",
            alt: "A printed black and white map of Ferozepore district divided into hundreds of small numbered village plots",
            caption: "Ferozepore district, from its gazetteer of 1916",
          },
        },
        {
          title: "A river that moved",
          text: [
            "The same gazetteer describes the district as three broad steps of land, their edges running almost alongside the Sutlej.",
            "The river, it says, once ran under the highest step. It has wandered a good way since, without leaving a forwarding address.",
          ],
          picture: {
            name: "water-wheel",
            alt: "Lithograph of a wooden water wheel on a river bank, with boats on the water and groups of people resting",
            caption: "A water wheel on the Sutlej near Pakpattan, drawn in the 1840s",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "signal",
      menu: "The signal",
      on: "deep",
      title: "When programmes came by plane",
      text: "Amritsar sent out its first television signal in 1973, and some programmes were air freighted from Delhi to be shown. The stated reach was 65 kilometres. Panje Ke was well past that.",
      picture: {
        name: "baje-ke",
        alt: "A hazy dirt lane between brick walls, with a large tree and electricity poles carrying wires",
        caption: "A lane at Baje Ke, in the Guru Har Sahai area",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The shop",
      on: "paper",
      title: "No aircraft required now",
      lead: "Electronics, on the village's own Main Street.",
      offers: [
        { name: "Electronics", detail: "The trade the shop is listed under." },
        {
          name: "Nine to nine",
          detail: "Listed for all seven days. Fuses have no respect for Sundays.",
        },
        {
          name: "89066 88000",
          detail: "Ring and ask before setting out. It is cheaper than petrol.",
        },
        {
          name: "Main Street",
          detail: "In a village counted at 915 households in the 2011 census.",
        },
      ],
      picture: {
        name: "wheat",
        alt: "A wide field of ripe orange brown wheat beside a strip of water under a cloudy sky",
        caption: "Wheat before harvest, in Punjab",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Up here, which way is what",
      lead: "Each arrow points the true way from the shop's door.",
      stops: [
        "Civil Hospital",
        "Rakhna Bodla",
        ["Jiwa Arain", "Jiwa Arain station"],
        "Guru Har Sahai",
        ["Jalalabad (town)", "Jalalabad"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Step up to Main Street",
      lead: "Main Street, Panje Ke Uttar.",
      note: "The hours here are the listed ones. To be sure, ring 89066 88000.",
    },
  ],
  ending: { as: "roof", line: "On higher ground, probably" },
  address: ["Main Street", "Panje Ke Uttar, Punjab"],
  phone: { label: "89066 88000", href: "tel:+918906688000" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11356291910" },
    {
      label: "Shoogle's listing of the shop",
      href: "https://in.shoogle.net/india/panje-ke-uttar/chugh-electronics/",
    },
    {
      label: "Gazetteer of the Ferozepore District",
      href: "https://archive.org/details/in.ernet.dli.2015.105596",
    },
    {
      label: "Village figures for Panje Ke Uttaar",
      href: "https://villageinfo.in/punjab/ferozepur/guruharsahai/panje-ke-uttaar/",
    },
    {
      label: "Villages of Guru Har Sahai",
      href: "https://villageinfo.org/sub-district/guruharsahai",
    },
    { label: "Prasar Bharati on DD Punjabi", href: "https://prasarbharati.gov.in/en/dd-punjabi/" },
  ],
};

export default story;
