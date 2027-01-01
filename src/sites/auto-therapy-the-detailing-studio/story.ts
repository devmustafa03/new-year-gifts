import type { Story } from "@/story/story";

const story: Story = {
  theme: "carmine",
  photos: "natural",
  opening: "window",
  name: ["Auto", "Therapy"],
  town: "Kurukshetra",
  title: "Auto Therapy, car detailing on KDB Road, Kurukshetra",
  description:
    "A car wash and detailing studio on KDB Road, opposite KR Palace, in Kurukshetra. Coatings, paint protection film and full detailing.",
  intro: "A car wash and detailing studio on KDB Road, opposite KR Palace, Kurukshetra.",
  light: {
    open: "Open by its map listing until {until}, {left} from now.",
    closed: "Shut just now. By its map listing it opens {when} at {opens}.",
  },
  action: { label: "Call the studio", href: "tel:+919812340015" },
  places: [
    "Kurukshetra and its fields",
    "The town",
    "Around KDB Road",
    "The studio's stretch of road",
  ],
  sections: [
    {
      as: "ledger",
      id: "treatment",
      menu: "Treatment",
      on: "paper",
      title: "Your car has had a rough week",
      lead: "Dust, tar, sap and last month's bird. A place called Auto Therapy is where it talks it out.",
      offers: [
        {
          name: "Car wash",
          detail: "The first session. Nothing useful can be said through that much mud.",
        },
        {
          name: "Full detailing",
          detail: "Inside and out. Detailing goes further than a wash, into cleaning and polish.",
        },
        {
          name: "Ceramic coating",
          detail:
            "A protective layer over the paint, for a car that has learned to set boundaries.",
        },
        {
          name: "Graphene coating",
          detail: "The other coating on the list. Ask at the studio which one suits your car.",
        },
        {
          name: "PPF",
          detail:
            "Paint protection film: a clear skin against flying stones, insects and light scrapes.",
        },
      ],
    },
    {
      as: "beside",
      id: "leaves",
      menu: "The shine",
      on: "deep",
      title: "Two leaves worth knowing",
      lead: "Before there were studios, plants were already looking after their own finish.",
      chapters: [
        {
          title: "Wax came off a palm",
          text: [
            "Carnauba wax, long a favourite in car polish, comes from the leaves of a palm in north-eastern Brazil. The leaves are dried and beaten until the wax lets go.",
            "Between the wash and any wax or coating, detailers often run a bar of clay over the paint. It picks up what washing leaves stuck there.",
          ],
          picture: {
            name: "wax-palm",
            alt: "Old coloured botanical plate of a palm's cut crown, a hanging stalk of yellow fruit and seeds",
            caption: "The wax palm, drawn under its old name, Copernicia cerifera",
          },
        },
        {
          title: "Water that won't sit flat",
          text: [
            "On a lotus leaf, water rounds into drops, rolls off and takes the dirt with it. It is called the lotus effect, and makers of coatings have studied it closely.",
            "A freshly protected bonnet in the rain is the nearest most cars get.",
          ],
          picture: {
            name: "water-drop",
            alt: "A single round drop of water resting on a green leaf with pale veins",
            caption: "A drop on a nasturtium leaf, which also sheds water",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Where to drive it afterwards",
      lead: "Each arrow points the true way from the studio, as the crow flies.",
      stops: [
        "Kurukshetra Junction",
        ["Kurukshetra Panorama and Science Centre", "Panorama Centre"],
        ["Brahma sarovar", "Brahma Sarovar"],
        "Kurukshetra University",
        "Jyotisar",
      ],
    },
    {
      as: "beside",
      id: "chariot",
      on: "field",
      title: "The driver people quote",
      lead: "Kurukshetra's famous ride is a chariot, and it is the charioteer who is remembered.",
      chapters: [
        {
          title: "Two aboard",
          text: [
            "In the Bhagavad Gita, set on this ground, Arjuna rides and Krishna drives. At Brahma Sarovar the two stand in bronze.",
          ],
          picture: {
            name: "chariot",
            alt: "A lit metal sculpture of a horse drawn chariot with two figures under a parasol, at night",
            caption: "The bronze chariot at Brahma Sarovar, Kurukshetra",
          },
        },
        {
          title: "Beside the water",
          text: [
            "Brahma Sarovar is counted among the largest man-made ponds in Asia. It is a couple of kilometres from KDB Road.",
          ],
          picture: {
            name: "sarovar",
            alt: "A broad tank of water with a white railing, a walkway of arches and a pink temple with spires",
            caption: "Brahma Sarovar, Kurukshetra",
          },
        },
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Book your car a session",
      lead: "KDB Road, opposite KR Palace, Vishwas Nagar, Gurdev Nagar.",
      note: "Hours are as the map lists them. For a coating or film, ring first on 98123 40015.",
    },
  ],
  ending: { as: "roof", line: "Discharged, and well" },
  address: ["KDB Road, opposite KR Palace", "Kurukshetra, Haryana 136118"],
  phone: { label: "98123 40015", href: "tel:+919812340015" },
  sources: [
    { label: "The studio's map listing", href: "https://www.openstreetmap.org/node/10792332987" },
    {
      label: "Kurukshetra Local Dealz on its services",
      href: "https://kurukshetra.localdealsz.in/auto-therapy",
    },
    {
      label: "Wikipedia on auto detailing",
      href: "https://en.wikipedia.org/wiki/Auto_detailing",
    },
    {
      label: "Jackson's Auto Detailing on clay bars",
      href: "https://jacksonsautodetailing.com/auto-detailing-tips/what-is-a-clay-bar-and-what-does-it-do-for-your-car/",
    },
    {
      label: "Wikipedia on paint protection film",
      href: "https://en.wikipedia.org/wiki/Paint_protection_film",
    },
    { label: "Wikipedia on carnauba wax", href: "https://en.wikipedia.org/wiki/Carnauba_wax" },
    { label: "Wikipedia on the lotus effect", href: "https://en.wikipedia.org/wiki/Lotus_effect" },
    { label: "Wikipedia on Brahma Sarovar", href: "https://en.wikipedia.org/wiki/Brahma_Sarovar" },
  ],
};

export default story;
