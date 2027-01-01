import type { Story } from "@/story/story";

const story: Story = {
  theme: "orchid",
  photos: "natural",
  opening: "banner",
  name: ["The Tattoo", "Cafe"],
  town: "Badi Chaupar, Jaipur",
  title: "The Tattoo Cafe, a table across from Hawa Mahal",
  description:
    "A cafe upstairs at 30 Badi Chaupar, Jaipur, facing the Hawa Mahal. Its windows were made for looking out. Here you look back.",
  intro: "A cafe upstairs at 30 Badi Chaupar, Jaipur, across from the Hawa Mahal.",
  light: {
    open: "Open until {until} by its listings, {left} from now.",
    closed: "Shut just now by its listings. Opens {when} at {opens}.",
  },
  action: { label: "Call the cafe", href: "tel:+919828065533" },
  places: ["Jaipur and its hills", "The old city", "Around Badi Chaupar", "The cafe's roof"],
  sections: [
    {
      as: "years",
      id: "wall",
      menu: "The windows",
      on: "paper",
      title: "953 windows across the road",
      lead: "Most cafes have a view of something. This one has a view that is looking at you.",
      chapters: [
        {
          year: "1799",
          title: "A wall made for watching",
          text: [
            "Maharaja Sawai Pratap Singh built the Hawa Mahal, to a design by Lal Chand Ustad. Its latticed windows let the royal ladies watch the street without being seen.",
          ],
          picture: {
            name: "mahal-1880",
            alt: "Old sepia photograph of the Hawa Mahal above a wide street with stalls and a cart",
            caption: "Photographed by Bourne and Shepherd about 1880",
          },
        },
        {
          year: "1876",
          title: "Pink for a visitor",
          text: [
            "Jaipur was painted pink to welcome the Prince of Wales. The colour stayed long after the guest went home.",
          ],
        },
        {
          year: "1905",
          title: "On a postcard",
          text: [
            "About this year a London firm sent the square out on a card, elephants and all. The view has been doing the rounds ever since.",
          ],
          picture: {
            name: "chowk-1905",
            alt: "Colour postcard of a crowded square with elephants, stalls and the Hawa Mahal behind",
            caption: "The square and Hawa Mahal on a card of about 1905",
          },
        },
      ],
    },
    {
      as: "beside",
      id: "inside",
      on: "deep",
      title: "What the other side saw",
      lead: "Five storeys tall, and the top three only one room wide. It is a great deal of window for not much house.",
      chapters: [
        {
          title: "Coloured glass",
          text: [
            "Inside, some windows carry panes of red, green, blue and yellow. The other side of the road has never looked so cheerful.",
          ],
          picture: {
            name: "windows-inside",
            alt: "An arched room inside the Hawa Mahal with windows of many coloured panes",
            caption: "Inside the Hawa Mahal",
          },
        },
        {
          title: "Built to breathe",
          text: [
            "The windows also draw a cool breeze through, which is where the name Palace of Winds comes in. Across the road, the cafe has chai for the other kind of weather.",
          ],
          picture: {
            name: "one-window",
            alt: "A scalloped arch leading to a bay window with bright square panes",
            caption: "One of the many windows, from inside",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "paper",
      title: "Order something, then stare",
      lead: "From the menu and visitor listings. The kitchen may have moved on since.",
      offers: [
        { name: "Hawa Mahal pizza", detail: "Named after the neighbour. It has fewer windows." },
        { name: "Coffee", detail: "Cappuccino or iced americano, as the weather argues." },
        { name: "Masala chai", detail: "For a long look. Nobody counts 953 windows quickly." },
        { name: "Breakfast", detail: "Doors open at 8. The wall is already up." },
        {
          name: "Vegan dishes",
          detail: "Listed and marked, with soy or coconut milk for the coffee.",
        },
      ],
    },
    {
      as: "lit",
      id: "evening",
      on: "field",
      title: "Then someone turns it on",
      text: "After dark the Hawa Mahal is lit from below. The cafe is listed as open until 11 pm, which leaves time for a second cup.",
      picture: {
        name: "mahal-night",
        alt: "The front of the Hawa Mahal lit orange against a violet evening sky",
        caption: "Hawa Mahal lit up in the evening",
      },
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Everything else is downstairs",
      lead: "Each arrow points the true way from the cafe, for when you can tear yourself from the window.",
      stops: [
        "Hawa Mahal",
        "Badi Chaupar",
        ["Sawai Mansingh Townhall", "Town Hall"],
        ["Vrihat Samrat Yantra", "The great sundial"],
        "City Palace",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find the stairs",
      on: "deep",
      title: "Look for the stairs",
      lead: "Third floor, 30 Badi Chaupar. The way up is a small staircase, easy to walk past.",
      note: "Some visitors report an entry charge that comes off the bill. Ask at the stairs or ring 98280 65533.",
    },
  ],
  ending: { as: "roof", line: "Now look back at them" },
  address: ["Third floor, 30 Badi Chaupar", "Jaipur, Rajasthan 302002"],
  phone: { label: "98280 65533", href: "tel:+919828065533" },
  sources: [
    { label: "The cafe's map listing", href: "https://www.openstreetmap.org/node/5249299221" },
    {
      label: "HappyCow listing",
      href: "https://www.happycow.net/reviews/the-tattoo-cafe-and-lounge-jaipur-321331",
    },
    {
      label: "Justdial menu",
      href: "https://www.justdial.com/Jaipur/The-Tattoo-Cafe-Lounge-Badi-Chaupar/0141PX141-X141-170505141707-Z3I7_BZDET/menu",
    },
    { label: "Wikipedia on Hawa Mahal", href: "https://en.wikipedia.org/wiki/Hawa_Mahal" },
    { label: "Wikipedia on Jaipur", href: "https://en.wikipedia.org/wiki/Jaipur" },
  ],
};

export default story;
