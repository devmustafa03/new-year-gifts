import type { Story } from "@/story/story";

const story: Story = {
  theme: "orchid",
  photos: "natural",
  opening: "window",
  name: ["ছায়া ট্রাভেলস", "Chaya Travels"],
  town: "Ramnagar, Khanakul",
  title: "ছায়া ট্রাভেলস (Chaya Travels), Ramnagar, Khanakul",
  description:
    "Chaya Travels at Ramnagar, Khanakul: car and bus trips, train and plane tickets, and a name that means shade.",
  intro: "A travel agent at Ramnagar, Khanakul, for road trips, trains and planes.",
  action: { label: "Call Chaya Travels", href: "tel:+919732646341" },
  places: [
    "Khanakul and its rivers",
    "The fields of Khanakul",
    "Around Ramnagar",
    "The pink office",
  ],
  sections: [
    {
      as: "sheets",
      id: "shade",
      menu: "The name",
      on: "paper",
      title: "Chhaya means shade",
      lead: "It is the Bengali word for shadow and shade. It may also simply be somebody’s name.",
      chapters: [
        {
          title: "Older than the bus",
          text: [
            "Bengali borrowed the word from Sanskrit. Travellers on foot knew its value: a banyan beside the road was the halt.",
          ],
          picture: {
            name: "banyan-road",
            alt: "Old print of people on a road under a large banyan tree with hanging roots",
            caption: "A Bengal road north of Chitpore, by Solvyns, 1799",
          },
        },
        {
          title: "Still worth finding",
          text: [
            "Palms lean over the ponds of rural Bengal. By April nobody needs the word explained.",
          ],
          picture: {
            name: "pond",
            alt: "A still pond ringed by palms and thick trees, with a house and two people at the edge",
            caption: "A pond in rural Bengal",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "side",
      menu: "Your seat",
      on: "deep",
      title: "In January, the sunny side",
      text: "The January sun stays to the south. Bound east for Kolkata, it mostly falls on the right of the bus, and the chhaya is on the left. In winter, take the right. Coming home, take the left.",
      picture: {
        name: "bus-inside",
        alt: "Inside a bus, with rows of dark seats, a red patterned ceiling and open windows",
        caption: "Inside a local bus at Mainaguri, Jalpaiguri",
      },
    },
    {
      as: "ledger",
      id: "tickets",
      menu: "Bookings",
      on: "paper",
      title: "Road, rail, air and a bit of sand",
      lead: "From the signboard over the door and the agency’s own page.",
      offers: [
        { name: "Car and bus trips", detail: "To places throughout India." },
        {
          name: "Train tickets",
          detail: "Indian Rail bookings. The trains keep clear of Khanakul. The tickets do not.",
        },
        { name: "Plane tickets", detail: "National and international flights." },
        {
          name: "Sand and stone",
          detail: "Supplied too, says the signboard. These travel without a window seat.",
        },
      ],
    },
    {
      as: "row",
      id: "ways",
      title: "Ways out of Khanakul",
      stops: [
        {
          picture: {
            name: "arambagh-bus",
            alt: "An orange and white bus turning at a busy junction under trees",
          },
          name: "A bus at Arambagh",
          away: "by road",
        },
        {
          picture: {
            name: "tarakeswar",
            alt: "Railway tracks running past a station platform with a yellow name board",
          },
          name: "Tarakeswar station",
          away: "by rail",
        },
        {
          picture: {
            name: "plane",
            alt: "An airliner on a runway far off under an orange sunrise sky",
          },
          name: "Kolkata airport",
          away: "by air",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the door",
      lead: "Each one points the true way.",
      stops: [
        "Mamoni Cinema",
        ["Ramnagar Atul Vidyalaya", "Atul Vidyalaya"],
        ["State Bank of India", "State Bank"],
        ["Bipin Bihari Singh Public Library", "Public Library"],
        "Kana Nadi",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Look for the pink office",
      lead: "On the Jagatpur to Dharampota road, at Ramnagar.",
      note: "Ring before setting out. The numbers are 97326 46341 and 90939 06109.",
    },
  ],
  ending: { as: "roof", line: "Go well, and find some shade" },
  address: ["Jagatpur-Dharampota Road", "Ramnagar, Khanakul, Hooghly 712417"],
  phone: { label: "97326 46341", href: "tel:+919732646341" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13704771157" },
    {
      label: "A photograph of the signboard",
      href: "https://api.panoramax.xyz/api/pictures/90c9ffbd-52f8-4cb6-a108-84218528f7d4/hd.jpg",
    },
    {
      label: "The agency's Facebook page",
      href: "https://www.facebook.com/p/Chaya-Travels-100082344215910/",
    },
    {
      label: "Wiktionary on chhaya",
      href: "https://en.wiktionary.org/wiki/%E0%A6%9B%E0%A6%BE%E0%A6%AF%E0%A6%BC%E0%A6%BE",
    },
    { label: "Wikipedia on Khanakul", href: "https://en.wikipedia.org/wiki/Khanakul" },
  ],
};

export default story;
