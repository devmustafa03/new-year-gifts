import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  photos: "natural",
  opening: "banner",
  name: ["Chat Bazar", "Chowpati"],
  town: "Bhugaon, Pune",
  title: "Chat Bazar Chowpati, the lake side cafe at Bhugaon, Pune",
  description:
    "Chat Bazar Chowpati is a cafe by Manas Lake at Bhugaon, Pune. Mumbai's Chowpatty is a beach. This one makes do with a lake.",
  intro: "The Lake Side Cafe, near Manas Lake at Bhugaon, just outside Pune.",
  action: { label: "Call the cafe", href: "tel:+919623917400" },
  places: [
    "Pune and its western hills",
    "Bhugaon and its lake",
    "By Manas Lake",
    "The cafe's door",
  ],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "Chowpati, minus the sea",
      lead: "Mumbai's Chowpatty is a beach. Bhugaon has a lake, which has the manners never to come in at high tide.",
      chapters: [
        {
          title: "The one with waves",
          text: [
            "Girgaon Chowpatty is the famous beach in Mumbai. It lies about 110 km from this door, as the crow flies and the bus does not.",
          ],
          picture: {
            name: "postcard-1908",
            alt: "Tinted postcard of a long curved bay with sailing boats, red roofs and a beach",
            caption: "Malabar Hill and Chowpatty, on a postcard of 1908",
          },
        },
        {
          title: "Best at sundown",
          text: [
            "The writer Madhur Jaffrey on bhel puri: “The place to have it is Chowpatty Beach, the time sundown”.",
            "A lake gets a sundown too.",
          ],
          picture: {
            name: "corn",
            alt: "A row of fresh corn cobs in green husks laid on a stall",
            caption: "Corn waiting to be roasted at Chowpatty, Mumbai",
          },
        },
        {
          title: "And chaat means lick",
          text: [
            "The word comes from the Hindi for licking, as in your fingers. It is one of the few dishes named after its own review.",
          ],
          picture: {
            name: "gulls",
            alt: "A flock of gulls on the water's edge with city towers behind",
            caption: "Gulls at Chowpatty, Mumbai",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The food",
      on: "field",
      title: "Chaat, and then some",
      lead: "What the map and the food listings put on the table.",
      offers: [
        { name: "Street food", detail: "The chowpatty part of the name, listed on Zomato." },
        { name: "Pizza and burgers", detail: "Sandwiches too. Italian has also found the lake." },
        { name: "Chinese", detail: "Listed alongside North Indian." },
        { name: "Coffee", detail: "For looking at water over something hot." },
        { name: "Seats outside", detail: "The map marks outdoor seating." },
        { name: "Cash, card or wallet", detail: "All three are marked on the map listing." },
      ],
    },
    {
      as: "strip",
      id: "water",
      menu: "The water",
      on: "deep",
      title: "Your sea is a river, paused",
      lead: "The Ramnadi comes down from Khatpewadi. A bund at Bhugaon holds it back, and that is Manas Lake.",
      chapters: [
        {
          title: "Where it starts",
          text: [
            "The river rises in the hills at Khatpewadi and runs about 19 km. The lake is a little over 3 km along the way.",
          ],
          picture: {
            name: "source-ponds",
            alt: "Small ponds among dry grass and trees under a cloudy sky",
            caption: "Ponds at the Ramnadi's source, Khatpewadi",
          },
        },
        {
          title: "Where it goes",
          text: [
            "Past Bhugaon the water carries on through Bavdhan to Pashan and Baner, and joins the Mula at Aundh.",
          ],
          picture: {
            name: "pashan-lake",
            alt: "A wide still lake seen between trees, with hazy hills behind",
            caption: "Pashan Lake, further down the same river",
          },
        },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "No beach towel needed",
      lead: "Near Manas Lake, Paud Road side, Bhugaon. The lake is some 300 metres off.",
      note: "Listings disagree about the hours. Ring 96239 17400 before setting out.",
    },
  ],
  ending: { as: "wall", line: "High tide never" },
  address: ["Near Manas Lake, Paud Road", "Bhugaon, Pune 412115"],
  phone: { label: "96239 17400", href: "tel:+919623917400" },
  sources: [
    { label: "The cafe's map listing", href: "https://www.openstreetmap.org/node/6715886146" },
    {
      label: "The cafe on Zomato",
      href: "https://www.zomato.com/pune/chat-bazar-chowpati-bhugaon",
    },
    {
      label: "Wikipedia on Girgaon Chowpatty",
      href: "https://en.wikipedia.org/wiki/Girgaon_Chowpatty",
    },
    { label: "Wikipedia on bhel puri", href: "https://en.wikipedia.org/wiki/Bhelpuri" },
    { label: "Wikipedia on chaat", href: "https://en.wikipedia.org/wiki/Chaat" },
    {
      label: "Living Waters Museum on the Ramnadi",
      href: "https://punyachepaani.livingwatersmuseum.org/story/ramnadi-pashan-lake/",
    },
  ],
};

export default story;
