import type { Story } from "@/story/story";

const story: Story = {
  theme: "tangerine",
  photos: "natural",
  opening: "panel",
  name: ["Deepali", "Xerox"],
  town: "Wakad, Pimpri-Chinchwad",
  title: "Deepali Xerox, a copy shop on Wakad Road",
  description:
    "A copy shop on Wakad Road in Pimpri-Chinchwad. Deepali means a row of lamps, and a photocopier works by the light of one.",
  intro: "A copy shop on Wakad Road, Pimpri-Chinchwad.",
  action: { label: "Find the copy shop", href: "#visit" },
  places: [
    "Pune and Pimpri-Chinchwad",
    "Wakad and its neighbours",
    "Around Wakad Road",
    "The copy shop's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "lamps",
      menu: "The lamp",
      on: "paper",
      title: "A shop named in lamps",
      lead: "Deepali comes from Sanskrit and means a row of lamps. A copier makes do with one.",
      chapters: [
        {
          title: "First, the row",
          text: [
            "Dipali, Deepali, दीपाली. However it is spelled, the lamps stand in a line. Each copy off a counter does much the same on its way into a stack.",
          ],
          picture: {
            name: "ledge",
            alt: "A line of small lit oil lamps along a ledge in the dark",
            caption: "A row of oil lamps on a balcony ledge",
          },
        },
        {
          title: "Then the one lamp",
          text: [
            "Inside a photocopier a bright lamp lights your page. The white parts throw the light back and the ink doesn't, and that is how the machine reads.",
          ],
          picture: {
            name: "rows",
            alt: "Several rows of lit clay oil lamps seen close up",
            caption: "Rows of diyas",
          },
        },
      ],
    },
    {
      as: "years",
      id: "dry",
      on: "deep",
      title: "Xerox means it stays dry",
      lead: "The word xerography comes from the Greek for dry writing. It had a slow start.",
      chapters: [
        {
          year: "1938",
          title: "One line of text",
          text: [
            "In Astoria, New York, the first xerographic image read “10.-22.-38 ASTORIA.” It was made for the inventor Chester Carlson, with a glass slide and a bright light.",
          ],
        },
        {
          year: "1939",
          title: "No, thank you",
          text: [
            "Between 1939 and 1944 more than twenty companies turned the idea down. None of them had a form that needed copying by this afternoon, it seems.",
          ],
        },
        {
          year: "Now",
          title: "Wakad says yes",
          text: ["On Wakad Road the idea has a counter, a price list and Sundays off."],
        },
      ],
    },
    {
      as: "menu",
      id: "rates",
      menu: "Rates",
      on: "paper",
      title: "The rate card, per page",
      lead: "Xerox and print, as the shop's map listing had it in February 2023.",
      groups: [
        {
          title: "Black and white",
          items: [
            { name: "A4", detail: "₹2" },
            { name: "F/S", detail: "₹3" },
            { name: "Green legal", detail: "₹4" },
            { name: "A3", detail: "₹5" },
          ],
        },
        {
          title: "Colour",
          items: [
            { name: "A4", detail: "₹10" },
            { name: "F/S", detail: "₹15" },
            { name: "A3", detail: "₹20" },
          ],
        },
      ],
      note: "Prices may have moved since. Ask at the counter before a long job.",
    },
    {
      as: "signpost",
      id: "around",
      title: "Arrows from the counter",
      lead: "Each one points the true way from the door, by the map.",
      stops: [
        ["मारूती मंदिर", "Maruti temple"],
        "Vidya Vinay Niketan",
        "Shantiniketan Society",
        "DTDC",
        ["Jagtap Dairy Flyover", "Jagtap Dairy flyover"],
        "Apple Hospital",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Bring the original",
      lead: "On Wakad Road, Pimpri-Chinchwad.",
      note: "Shut on Sundays by its map listing, so save that page for Monday.",
    },
  ],
  ending: {
    as: "picture",
    line: "Lamps on, page copied",
    picture: {
      name: "jagtap-station",
      alt: "A long bus station with a sloping roof on yellow supports beside an empty road",
      caption: "Jagtap Dairy bus station, 2015",
    },
  },
  address: ["Wakad Road", "Pimpri-Chinchwad, Maharashtra"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/10617789030" },
    { label: "Behind the Name on Dipali", href: "https://www.behindthename.com/name/dipali" },
    { label: "Wikipedia on the photocopier", href: "https://en.wikipedia.org/wiki/Photocopier" },
    { label: "Wikipedia on xerography", href: "https://en.wikipedia.org/wiki/Xerography" },
    {
      label: "Wikipedia on Chester Carlson",
      href: "https://en.wikipedia.org/wiki/Chester_Carlson",
    },
  ],
};

export default story;
