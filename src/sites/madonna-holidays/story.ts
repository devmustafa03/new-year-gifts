import type { Story } from "@/story/story";

const story: Story = {
  theme: "linen",
  photos: "natural",
  opening: "window",
  name: ["Madonna", "Holidays"],
  town: "Benaulim, Goa",
  title: "Madonna Holidays, a guest house near Benaulim in Goa",
  description:
    "Rooms on Sernabatim Road near Benaulim, and some of the holy days of Salcete, from January to December.",
  intro: "A guest house on Sernabatim Road, near Benaulim in South Goa.",
  light: { open: "Open at every hour, by its map listing." },
  action: { label: "Call the guest house", href: "tel:+918805531042" },
  places: ["The Salcete coast", "Benaulim and its beach", "Sernabatim Road", "The guest house"],
  sections: [
    {
      as: "years",
      id: "feasts",
      menu: "Feast days",
      on: "paper",
      title: "A holiday began as a holy day",
      lead: "Madonna is Italian for “my lady”, a name for Mary. Here are four holy days from around Salcete.",
      chapters: [
        {
          year: "Jan",
          title: "Saint Joseph Vaz",
          text: [
            "Born in Benaulim in 1651, he served as a priest and missionary in Ceylon. He is remembered on January 16.",
          ],
          picture: {
            name: "vaz",
            alt: "A statue of a priest on a white pedestal inside a small open shrine",
            caption: "A shrine to Joseph Vaz",
          },
        },
        {
          year: "June",
          title: "São João in Benaulim",
          text: [
            "June 24 is the feast of St John the Baptist, patron of the church where Joseph Vaz was baptised. In Goa the day is known for leaps into wells.",
          ],
          picture: {
            name: "church",
            alt: "A white church with two towers under a blue sky",
            caption: "The church of St John the Baptist, Benaulim",
          },
        },
        {
          year: "Oct",
          title: "The Fama at Colva",
          text: [
            "The next village along the coast draws thousands to the Church of Our Lady of Mercy, where the statue of the Menino Jesus is shown.",
          ],
          picture: {
            name: "colva",
            alt: "A white and blue church beside a road under an orange evening sky",
            caption: "Our Lady of Mercy Church, Colva",
          },
        },
        {
          year: "Dec",
          title: "Holy Spirit, Margao",
          text: [
            "On December 8 the Holy Spirit Church in Margao keeps the feast of Our Lady Immaculate Conception.",
          ],
          picture: {
            name: "margao",
            alt: "A white church with two towers at the top of a flight of steps lined with plants",
            caption: "The Holy Spirit Church, Margao",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "rooms",
      menu: "The rooms",
      on: "deep",
      title: "Where the holiday sleeps",
      lead: "A long stay guest describes rooms to rent, not a hotel. Your days are your own.",
      picture: {
        name: "fields",
        alt: "Green fields behind thick bushes, with palm trees along the far edge",
        caption: "Fields of Benaulim",
      },
      offers: [
        { name: "Three sizes", detail: "Listed by guests from the small to the roomy." },
        { name: "Own bathroom", detail: "No queue in the corridor with a towel." },
        { name: "A fridge", detail: "Somewhere cool for whatever you carried back." },
        { name: "A balcony", detail: "For sitting and deciding that the beach can wait." },
        { name: "WiFi and parking", detail: "Both listed as free." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Nearby",
      title: "Just around the door",
      lead: "Each one points the way from the guest house. Two places to eat are marked within 40 metres.",
      stops: [
        ["Aryaas pure veg", "Aryaas, pure veg"],
        ["Supriya Fastfood", "Supriya fast food"],
        ["Benaulim", "Benaulim village"],
        ["Post office Benaulim", "Post office"],
        ["St. Anthonys Chapel", "St Anthony's Chapel"],
        "Bank of Baroda",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Your room on Sernabatim Road",
      lead: "Near Royal Palms Hotel, a walk from Benaulim.",
      note: "Ring ahead to ask which size is free. The number is 88055 31042.",
    },
  ],
  ending: { as: "roof", line: "Happy holidays" },
  address: ["Sernabatim Road, near Royal Palms Hotel", "Benaulim, Goa 403716"],
  phone: { label: "88055 31042", href: "tel:+918805531042" },
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/4605237089" },
    {
      label: "Booking.com on the guest house",
      href: "https://www.booking.com/hotel/in/madonna-holidays.en-gb.html",
    },
    {
      label: "A long stay guest's review",
      href: "https://www.tripadvisor.co.nz/ShowUserReviews-g306994-d4909857-r361696390-Madonna_Holidays-Benaulim_Salcette_South_Goa_District_Goa.html",
    },
    { label: "Wikipedia on Benaulim", href: "https://en.wikipedia.org/wiki/Benaulim" },
    { label: "Wikipedia on Joseph Vaz", href: "https://en.wikipedia.org/wiki/Joseph_Vaz" },
    {
      label: "Wikipedia on São João in Goa",
      href: "https://en.wikipedia.org/wiki/S%C3%A3o_Jo%C3%A3o_Festival_in_Goa",
    },
    { label: "Wikipedia on Colva", href: "https://en.wikipedia.org/wiki/Colva" },
    {
      label: "Wikipedia on the Holy Spirit Church",
      href: "https://en.wikipedia.org/wiki/Holy_Spirit_Church,_Margao",
    },
    { label: "Wiktionary on madonna", href: "https://en.wiktionary.org/wiki/Madonna" },
    { label: "Wiktionary on holiday", href: "https://en.wiktionary.org/wiki/holiday" },
  ],
};

export default story;
