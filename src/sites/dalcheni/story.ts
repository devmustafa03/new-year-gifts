import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  photos: "natural",
  opening: "window",
  name: ["Dalcheni"],
  town: "Arambagh, Hooghly",
  title: "Dalcheni, restaurant on Link Road in Arambagh",
  description:
    "Dalcheni is a restaurant on Link Road, Arambagh, cooking Indian and Chinese food. Its name is a spice whose own name points to China.",
  intro: "A restaurant on Link Road in Arambagh, cooking Indian and Chinese food.",
  action: { label: "Call Dalcheni", href: "tel:+919239117078" },
  places: [
    "Fields and rivers of Hooghly",
    "Arambagh by the river",
    "Around Link Road",
    "Dalcheni's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "name",
      menu: "The name",
      title: "A spice that says China",
      lead: "Dalcheni is cinnamon. Bengali borrowed the word from Persian, and the Persian is a small map.",
      chapters: [
        {
          title: "Wood of China",
          text: [
            "Dar is a tree or its wood. Chin is China. Put together they name a curl of bark, and now a restaurant on Link Road.",
          ],
          picture: {
            name: "cassia-chart",
            alt: "Colour plate of a leafy branch labelled Chinese Cassia, with rolls of bark above and below",
            caption: "Chinese cassia, a cousin of cinnamon, and several rolls of bark",
          },
        },
        {
          title: "Sri Lanka raises a hand",
          text: [
            "The kind botanists call true cinnamon is named for Sri Lanka, its home. The spice shelf has never been good at addresses.",
          ],
          picture: {
            name: "plate",
            alt: "Botanical plate of a cinnamon branch with broad leaves, small flowers and seeds",
            caption: "Ceylon cinnamon, from a German book of medicinal plants",
          },
        },
        {
          title: "Blame the birds",
          text: [
            "Herodotus and others told of giant birds that fetched cinnamon sticks from an unknown land to build nests. Pliny said traders made it up to raise the price.",
            "The truth is quieter. The inner bark is peeled off, and it curls as it dries.",
          ],
          picture: {
            name: "quills",
            alt: "Bundles of rolled cinnamon sticks tied with white string",
            caption: "Cinnamon sticks, tied in bundles",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "paper",
      title: "China, by way of Link Road",
      lead: "A name like that sets a kitchen two jobs. The map listing shows both.",
      offers: [
        { name: "Indian", detail: "Where the spice in the name is thoroughly at home." },
        { name: "Chinese", detail: "Where the name says the spice came from." },
        { name: "Biryani and kebab", detail: "Also on its Zomato listing, with Mughlai dishes." },
        { name: "Vegetarian food", detail: "Marked on the map listing, so bring the whole table." },
        { name: "Free Wi-Fi", detail: "For looking up whether Herodotus was serious." },
      ],
    },
    {
      as: "beside",
      id: "garden",
      menu: "The town",
      on: "deep",
      title: "Dinner in a garden, on paper",
      lead: "The spice is not the only name here with something growing in it.",
      chapters: [
        {
          title: "Until 1900, Jahanabad",
          text: [
            "On 19 April 1900 the town of Jahanabad became Arambagh, the garden of ease and comfort.",
          ],
        },
        {
          title: "One family's garden",
          text: [
            "The district court's history says the name came from an outstanding garden owned by the family of Miyan. The town has grown a little traffic since.",
          ],
          picture: {
            name: "town-road",
            alt: "A wide town road with shops, electric rickshaws, a bus and a man directing traffic",
            caption: "A road in Arambagh town",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "From the door, without birds",
      lead: "Every arrow points the true way from Dalcheni.",
      stops: [
        "Arambagh Sub Divisional Hospital",
        ["রবীন্দ্রভবন", "Rabindra Bhavan"],
        "Arambagh Children's Park",
        "Najrul Park",
        "Sub-Divisional Court",
        ["Arambag", "Arambag station"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "No ship needed",
      lead: "185/B Link Road, Arambagh.",
      note: "Ring before setting out to ask the hours. The number is 92391 17078.",
    },
  ],
  ending: { as: "roof", line: "Closer than China" },
  address: ["185/B Link Road", "Arambagh, West Bengal 712601"],
  phone: { label: "92391 17078", href: "tel:+919239117078" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13512479139" },
    {
      label: "Zomato's Arambag listings",
      href: "https://www.zomato.com/arambag/restaurants?order-online=1",
    },
    {
      label: "Wiktionary on darchin",
      href: "https://en.wiktionary.org/wiki/%D8%AF%D8%A7%D8%B1%DA%86%DB%8C%D9%86",
    },
    { label: "Wikipedia on cinnamon", href: "https://en.wikipedia.org/wiki/Cinnamon" },
    {
      label: "Hooghly District Court on Arambagh",
      href: "https://hooghly.dcourts.gov.in/about-department/history/",
    },
  ],
};

export default story;
