import type { Story } from "@/story/story";

const story: Story = {
  theme: "sky",
  photos: "natural",
  opening: "banner",
  name: ["Janata", "Tourists"],
  town: "Thalassery",
  title: "Janata Tourists, tickets at the New Bus Stand in Thalassery",
  description:
    "A ticket counter at the New Bus Stand in Thalassery. Janata means the people, and this town of cake, cricket and circus has people going everywhere.",
  intro: "A ticket counter at the New Bus Stand in Thalassery, for people going somewhere.",
  light: {
    open: "By its map listing, open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the counter", href: "tel:+914902341847" },
  places: ["The Malabar coast", "Thalassery by the sea", "Around the New Bus Stand", "The counter"],
  sections: [
    {
      as: "lit",
      id: "people",
      menu: "The name",
      on: "deep",
      title: "Janata means the people",
      text: "The word comes from Sanskrit and means folk, the public, everybody. It is a fair name for a ticket counter, since everybody wants to be somewhere else at some point.",
      picture: {
        name: "bus-stand",
        alt: "A Thalassery street at night under bright street lamps, with parked vehicles and shopfronts",
        caption: "Thalassery at night",
      },
    },
    {
      as: "beside",
      id: "town",
      menu: "The town",
      on: "paper",
      title: "A town of three Cs",
      lead: "Thalassery is nicknamed the city of cake, cricket and circus. All three have travelled well.",
      chapters: [
        {
          title: "Cricket came to stay",
          text: [
            "Arthur Wellesley and his colleagues played cricket on the town maidan. The visitors moved on. The game did not.",
          ],
          picture: {
            name: "stadium",
            alt: "A round cricket ground of reddish earth and grass seen from above, ringed by trees",
            caption: "The stadium at Thalassery",
          },
        },
        {
          title: "A cake for Christmas, 1883",
          text: [
            "Mambally Bapu, a Thalassery baker, made a Christmas cake for a British planter named Murdoch Brown. It is widely told as the first one made in India.",
          ],
          picture: {
            name: "cake",
            alt: "A white iced cake with Merry Christmas in red and two small toy parcels on top",
            caption: "A Christmas cake, photographed in 2008",
          },
        },
        {
          title: "Then the circus",
          text: [
            "Keeleri Kunhikannan of Thalassery trained performers for the Great Indian Circus and opened a circus school in 1901. A circus never stays put.",
          ],
          picture: {
            name: "juggler",
            alt: "A juggler in the dark of a circus tent with red rings in the air",
            caption: "A juggler at an Indian circus",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "tickets",
      menu: "Tickets",
      on: "field",
      title: "Pick your way out",
      lead: "What its Justdial listing says can be booked here. Ring first to check.",
      offers: [
        { name: "Bus", detail: "The stand is right there, which saves a walk." },
        { name: "Train", detail: "The station is under half a kilometre off by the map." },
        { name: "Flight", detail: "For when the bus will not go that far." },
        { name: "Hotel", detail: "For wherever you end up." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Every arrow from the counter",
      lead: "Each one points the true way from the New Bus Stand, for anyone with time before departure.",
      stops: [
        ["Veg Market", "Vegetable market"],
        ["Chitravani Theatre", "Chitravani Theatre"],
        ["Thalassery (station)", "Railway station"],
        ["Indian Coffee House", "Indian Coffee House"],
        ["Thalssery Town Hall", "Town Hall"],
        ["Thalassery Kadal paalam", "The sea bridge"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Before you set off",
      lead: "New Bus Stand, Thalassery. Hours as the map lists them.",
      note: "Directories give other hours too. Ring 0490 2341847 before coming early or late.",
    },
  ],
  ending: {
    as: "picture",
    line: "Somebody is always off",
    picture: {
      name: "pier",
      alt: "A long pier on thin posts running out into a grey sea beside a rocky shore",
      caption: "The old sea pier at Thalassery",
    },
  },
  address: ["New Bus Stand", "Thalassery, Kerala 670101"],
  phone: { label: "0490 2341847", href: "tel:+914902341847" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4614291591" },
    {
      label: "Justdial on the counter",
      href: "https://www.justdial.com/Thalassery/Janatha-Tourist-Thalassery-Bazar/9999P8247-8247-100204125614-P1M1_BZDET",
    },
    {
      label: "Wiktionary on janata",
      href: "https://en.wiktionary.org/wiki/%E0%A4%9C%E0%A4%A8%E0%A4%A4%E0%A4%BE",
    },
    { label: "Wikipedia on Thalassery", href: "https://en.wikipedia.org/wiki/Thalassery" },
    {
      label: "The South First on the cake",
      href: "https://thesouthfirst.com/featured/how-indias-first-christmas-cake-was-born-in-keralas-thalassery-in-1883/",
    },
    {
      label: "Wikipedia on Keeleri Kunhikannan",
      href: "https://en.wikipedia.org/wiki/Keeleri_Kunhikannan",
    },
  ],
};

export default story;
