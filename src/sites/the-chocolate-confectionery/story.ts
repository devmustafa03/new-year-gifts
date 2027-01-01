import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "window",
  name: ["The Chocolate", "Confectionery"],
  town: "Attavar, Mangalore",
  title: "The Chocolate Confectionery, a dessert cafe in Attavar, Mangalore",
  description:
    "A dessert cafe at Sky Court on Nandigudda Road, in the district where cocoa grows under the areca palms.",
  intro: "A dessert cafe at Sky Court, on Nandigudda Road in Attavar, Mangalore.",
  light: {
    open: "Open until {until}, {left} from now, by its map listing.",
    closed: "Shut just now, by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call the cafe", href: "tel:+918884918744" },
  places: [
    "Mangalore, rivers and sea",
    "The city by the water",
    "Attavar and the railway station",
    "Nandigudda Road",
  ],
  sections: [
    {
      as: "years",
      id: "local",
      menu: "Home grown",
      on: "deep",
      title: "Chocolate has family round here",
      lead: "Long before it reaches a waffle, it can start a drive away, in the shade.",
      chapters: [
        {
          year: "1973",
          title: "Growers team up",
          text: [
            "CAMPCO, a cooperative of arecanut and cocoa growers, is founded in Mangalore. The name is shorter than the full one, mercifully.",
          ],
        },
        {
          year: "1970s",
          title: "Cocoa moves in",
          text: [
            "Later in the decade the cooperative encourages its growers to plant cocoa as an extra crop. In coastal gardens it shares the ground with areca palms, pepper and banana.",
          ],
          picture: {
            name: "areca-farm",
            alt: "Rows of tall, thin areca palms over green undergrowth",
            caption: "An areca garden at Muringoor, Kerala",
          },
        },
        {
          year: "1986",
          title: "A factory at Puttur",
          text: [
            "CAMPCO sets up a chocolate factory at Kemminje, in Puttur taluk. Same district as the cafe. The bean hardly needs a suitcase.",
          ],
        },
      ],
    },
    {
      as: "beside",
      id: "pod",
      menu: "The pod",
      on: "paper",
      title: "Before it is dessert",
      lead: "The tree is called Theobroma, Greek for food of the gods. The botanists had a sweet tooth.",
      chapters: [
        {
          title: "It grows oddly",
          text: [
            "Cocoa flowers come straight out of the trunk and older branches, so the pods look as if somebody hung them there.",
          ],
          picture: {
            name: "cocoa-pod",
            alt: "A large pale green ribbed cocoa pod hanging from a thick branch",
            caption: "A cocoa pod on its branch",
          },
        },
        {
          title: "Packed inside",
          text: [
            "A pod holds 20 to 60 seeds in white pulp. They are called beans, and nothing about them yet suggests a milkshake.",
          ],
          picture: {
            name: "cacao-plate",
            alt: "Botanical drawing of a yellow cocoa pod, whole and cut open, with its seeds",
            caption: "Cocoa, from Köhler's book of medicinal plants",
          },
        },
        {
          title: "Half and half",
          text: [
            "The research institute's figure for cocoa is 50 percent shade and 50 percent sun. A tree that likes a seat near the door.",
          ],
          picture: {
            name: "pod-open",
            alt: "A mottled yellow cocoa pod resting on a glass plate of brown cocoa beans",
            caption: "A cocoa pod and beans",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "And then it is dessert",
      lead: "Names from the cafe's online listings. The counter has the final say on today.",
      offers: [
        { name: "Waffles", detail: "Little pockets built to hold sauce. Good engineering." },
        {
          name: "Pancakes and crepes",
          detail: "A strawberry overloaded crepe is listed. Overloaded is the word.",
        },
        {
          name: "Shakes",
          detail: "Salted caramel and Lotus Biscoff are among the listed favourites.",
        },
        {
          name: "Coffee",
          detail: "Including a French vanilla one over ice, for Mangalore afternoons.",
        },
        { name: "Pizza", detail: "For the friend who says they don't eat sweets." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Sweet spot, well placed",
      lead: "Each arrow points the true way from the cafe. The trains are about three hundred metres off.",
      stops: [
        ["Attavara Katte Park", "Attavar Katte Park"],
        "Mangaluru Central",
        ["Government Wenlock Hospital , Mangalore", "Wenlock Hospital"],
        ["University College Mangalore", "University College"],
        "Mangalore Clock Tower",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "ground",
      title: "Fridays start after lunch",
      lead: "Ground floor, Sky Court Building, Attavar. The listings open it at two on Fridays.",
      note: "Hours differ a little from one listing to another, so ring 88849 18744 before a late visit.",
    },
  ],
  ending: {
    as: "picture",
    line: "Train later, dessert first",
    picture: {
      name: "central-station",
      alt: "A cream station building with red-roofed towers and a clock, at dusk",
      caption: "Mangaluru Central station",
    },
  },
  address: ["Ground floor, Sky Court Building", "Nandigudda Road, Attavar", "Mangalore 575001"],
  phone: { label: "88849 18744", href: "tel:+918884918744" },
  sources: [
    { label: "The cafe's map listing", href: "https://www.openstreetmap.org/node/9573022058" },
    {
      label: "The cafe on magicpin",
      href: "https://magicpin.in/Mangalore/Attavar/Restaurant/The-Chocolate-Confectionery/store/635520",
    },
    { label: "CAMPCO on its own history", href: "https://campco.org/about-us/" },
    { label: "Wikipedia on CAMPCO", href: "https://en.wikipedia.org/wiki/CAMPCO" },
    {
      label: "ICAR-CPCRI on cocoa and areca",
      href: "https://cpcri.gov.in/filemgr/webfs/publication/READYRECKONERENGLISH2.pdf",
    },
    {
      label: "Wikipedia on the cocoa tree",
      href: "https://en.wikipedia.org/wiki/Theobroma_cacao",
    },
  ],
};

export default story;
