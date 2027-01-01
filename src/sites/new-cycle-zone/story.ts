import type { Story } from "@/story/story";

const story: Story = {
  theme: "sky",
  photos: "natural",
  opening: "panel",
  name: ["New Cycle", "Zone"],
  town: "Sidhpur",
  title: "New Cycle Zone, bicycles on Bus-Station Road in Sidhpur",
  description:
    "A bicycle shop on Bus-Station Road in Sidhpur. Its name says zone, so this page measures one, starting at the door.",
  intro: "A bicycle shop on Bus-Station Road in Sidhpur, opposite K. V. Patel Karkhana.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Closed just now. Back {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919687949942" },
  places: ["Sidhpur and the fields", "The town", "Around Bus-Station Road", "The shop's door"],
  sections: [
    {
      as: "signpost",
      id: "zone",
      menu: "The zone",
      on: "paper",
      title: "How big is a cycle zone?",
      lead: "Each arrow points the true way from the door. The times are on foot, which is the case for a cycle.",
      stops: [
        "Hala Sarovar",
        "Pepalla Talav",
        "Rushi Talav",
        ["Siddhpur", "Siddhpur station"],
        "Shifa Hospital",
      ],
    },
    {
      as: "beside",
      id: "rides",
      menu: "Short rides",
      on: "deep",
      title: "The zone, in minutes",
      lead: "Counted at an easy twelve kilometres an hour, which leaves time to look about.",
      chapters: [
        {
          title: "Four minutes: the station",
          text: ["About 728 metres as the crow flies. The crow has no bell."],
          picture: {
            name: "station",
            alt: "Siddhpur railway station",
            caption: "Siddhpur railway station",
          },
        },
        {
          title: "Four minutes: the clock tower",
          text: [
            "Opened on 4 April 1915, sixty feet tall, with a clock from Europe on each of its four sides. Arriving late is hard to explain here.",
          ],
          picture: {
            name: "clock-tower",
            alt: "The tall clock tower of Siddhpur",
            caption: "The clock tower, about 800 metres from the door",
          },
        },
        {
          title: "Eight minutes: Bindu Sarovar",
          text: [
            "A stepped tank counted among five sacred lakes. People come here to perform shraddha for their mothers. Get off the saddle and walk.",
          ],
          picture: {
            name: "bindu-sarovar",
            alt: "The stone-edged tank of Bindu Sarovar",
            caption: "Bindu Sarovar, Siddhpur",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "shop",
      menu: "The shop",
      on: "paper",
      title: "Where the zone begins",
      lead: "Bicycles, on Bus-Station Road, from nine in the morning to eight at night, Monday to Saturday.",
      offers: [
        { name: "Bicycles", detail: "Two wheels, and the zone gets a great deal bigger." },
        {
          name: "Hybrids",
          detail: "The shop's Justdial listing shows Ninety One hybrids.",
        },
        {
          name: "An electric one",
          detail: "The same listing shows an electric bicycle, for people with views on headwinds.",
        },
        { name: "A telephone", detail: "96879 49942. Ask before you walk over." },
      ],
      picture: {
        name: "poster",
        alt: "An old poster of two people cycling along a seafront in the evening",
        caption: "A 1900 cycling poster. Not Sidhpur: note the sea.",
      },
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Start here",
      lead: "Patel Estate, opposite K. V. Patel Karkhana, Bus-Station Road.",
      note: "Sunday is the day of rest. Ride what you have.",
    },
  ],
  ending: { as: "roof", line: "You are in the zone" },
  address: ["8/7/B/12 Patel Estate, Bus-Station Road", "Sidhpur, Gujarat 384151"],
  phone: { label: "96879 49942", href: "tel:+919687949942" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11115767425" },
    {
      label: "Justdial listing",
      href: "https://www.justdial.com/Sidhpur/New-Cycle-Zone-Opposite-K-V-Patel-Karkhana-Tavadiya-Char-Rasta/9999P2766-2766-230303184124-H8J4_BZDET",
    },
    { label: "Wikipedia on Siddhpur", href: "https://en.wikipedia.org/wiki/Siddhpur" },
    {
      label: "Wikipedia on the clock tower",
      href: "https://en.wikipedia.org/wiki/Mohamedally_Tower",
    },
  ],
};

export default story;
