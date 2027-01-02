import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  opening: "sill",
  name: ["Nakoda", "Computers"],
  town: "Mandi Mohalla, Mysuru",
  title: "Nakoda Computers on Kalamma Temple Street, Mysuru",
  description:
    "Computers and laptops on Kalamma Temple Street, Mysuru, a short way north of a palace that lights up like a very large screen.",
  intro: "Computers and laptops on Kalamma Temple Street, a short way north of Mysore Palace.",
  light: {
    open: "Open until {until}, {left} from now, by its map listing.",
    closed: "Shut just now. Opens {when} at {opens}, by its map listing.",
  },
  action: { label: "Call the computer shop", href: "tel:+918217383770" },
  places: [
    "Mysuru and Chamundi Hill",
    "The middle of Mysuru",
    "Around Kalamma Temple Street",
    "The shop's door",
  ],
  sections: [
    {
      as: "years",
      id: "pixels",
      menu: "The pixels",
      on: "deep",
      title: "Ninety-seven thousand pixels",
      lead: "Under a kilometre south of the shop stands a picture made of single points of light.",
      chapters: [
        {
          year: "1878",
          title: "A first try",
          text: [
            "The first recorded attempt to light up the palace building dates from this year. It was an earlier building than the one standing now.",
          ],
        },
        {
          year: "1912",
          title: "A new frame",
          text: [
            "The present palace was finished, fifteen years after work began. Its design is credited to the architect Henry Irwin.",
          ],
          picture: {
            name: "palace-gate",
            alt: "A long palace front at night, its towers, domes and arches outlined in rows of white light",
            caption: "Mysore Palace with its lights on",
          },
        },
        {
          year: "Now",
          title: "Switched on at seven",
          text: [
            "On Sundays and public holidays, 97,000 bulbs draw every arch and dome from seven to eight in the evening.",
            "One bulb, one pixel. No driver needed, though somebody still has to change the dead ones.",
          ],
          picture: {
            name: "palace-lit",
            alt: "A palace lit with thousands of golden bulbs against a black sky, with a dark crowd below",
            caption: "The palace lit, seen over the crowd",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The shop",
      on: "field",
      title: "Screens of a handier size",
      lead: "Nakoda shares its name with a Jain pilgrimage place in Rajasthan. In Mysuru it means computers.",
      offers: [
        { name: "Laptops", detail: "For screens that have to travel." },
        { name: "Desktops", detail: "For screens that stay where they are put." },
        { name: "Printers and scanners", detail: "Paper out, paper in." },
        { name: "Accessories", detail: "The small things that go missing." },
        {
          name: "Service and repair",
          detail: "Listed too. Ring and say what the machine is doing.",
        },
      ],
    },
    {
      as: "lit",
      id: "talkies",
      title: "A bigger screen nearby",
      text: "One directory places the shop near Prabha Talkies. The map puts the cinema under two hundred metres away, which is a short walk for a second opinion on picture quality.",
      picture: {
        name: "prabha-talkies",
        alt: "A yellow and pink corner cinema with tall narrow windows, the word Prabha and film hoardings, traffic in front",
        caption: "Prabha Talkies, Mysuru",
      },
    },
    {
      as: "signpost",
      id: "around",
      menu: "Nearby",
      on: "deep",
      title: "Point and walk",
      lead: "Every arrow points the true way from the shop's door.",
      stops: [
        ["Prabha Theatre", "Prabha Talkies"],
        ["The Largest Tyre of India", "A very large tyre"],
        "City Central Library",
        "Devaraja Market",
        ["Dodda Gadiyara", "Big clock tower"],
        ["Mysore City Bus Station", "City bus station"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "Sunday is the short one",
      lead: "150 Kalamma Temple Street. Some directories say Shop 2, Green Complex.",
      note: "Listings disagree on hours and numbers. Ring 82173 83770 before a special trip.",
    },
  ],
  ending: { as: "roof", line: "Lights on" },
  address: ["150 Kalamma Temple Street", "Mysuru, Karnataka 570001"],
  phone: { label: "82173 83770", href: "tel:+918217383770" },
  sources: [
    {
      label: "Karnataka Tourism on the palace",
      href: "https://karnatakatourism.org/en/attractions/mysuru-palace/",
    },
    { label: "Wikipedia on Mysore Palace", href: "https://en.wikipedia.org/wiki/Mysore_Palace" },
    { label: "Wikipedia on Nakoda", href: "https://en.wikipedia.org/wiki/Nakoda,_Rajasthan" },
    {
      label: "Sulekha listing",
      href: "https://www.sulekha.com/nakoda-computers-mysore-fort-mysore-contact-address",
    },
    {
      label: "AskLaila listing",
      href: "https://www.asklaila.com/listing/Mysore/kt-street/nakoda-computers/1jqxOPyQ/",
    },
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13898014901" },
  ],
};

export default story;
