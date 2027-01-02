import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "banner",
  name: ["Deuces", "Barbershop"],
  town: "Atlantic City",
  title: "Deuces Barbershop on Melrose Avenue, Atlantic City",
  description:
    "A barber at 209 Melrose Avenue in Atlantic City's Northeast Inlet, and a short inquiry into which deuce is meant.",
  intro: "A barbershop at 209 Melrose Avenue, in Atlantic City's Northeast Inlet.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the barbershop", href: "tel:+16097270381" },
  places: ["The inlet and the marshes", "Atlantic City", "The Inlet", "The barbershop"],
  sections: [
    {
      as: "beside",
      id: "deuce",
      menu: "The name",
      on: "paper",
      title: "Pick a deuce, either one",
      lead: "A deuce is a two. The word has had a busy life, so here are a pair of its jobs.",
      chapters: [
        {
          title: "The one in the deck",
          text: [
            "A deuce is the card with two pips. It comes from an old French word for two, and before that from Latin.",
          ],
          picture: {
            name: "two-of-spades",
            alt: "An old playing card with two black spades on cream card",
            caption: "Two of spades from a French deck of 1850",
          },
        },
        {
          title: "The one with wheels",
          text: [
            "A deuce coupe is a Ford coupe of 1932. Car people shorten it, so the coupe is a plain deuce too.",
          ],
          picture: {
            name: "deuce-coupe",
            alt: "A brown vintage coupe with black fenders parked on grass",
            caption: "A 1932 Ford coupe",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "chair",
      menu: "The chair",
      on: "field",
      title: "Two trades, one address",
      lead: "The shop's Facebook page calls it a full service barber and salon.",
      picture: {
        name: "greetings",
        alt: "A postcard reading Greetings from Atlantic City in large letters filled with small scenes",
        caption: "A large letter postcard from Atlantic City",
      },
      offers: [
        { name: "Barber", detail: "For the short of it." },
        { name: "Salon", detail: "For the long of it." },
        {
          name: "Bitcoin taken",
          detail:
            "Over the Lightning network, says the map listing. A deuce would not have guessed.",
        },
      ],
    },
    {
      as: "lit",
      id: "light",
      menu: "The light",
      on: "deep",
      title: "A neighbor with 228 steps",
      text: "Absecon Lighthouse was first lit in 1857 and stands 171 feet tall. It stopped guiding ships in 1933 and still shines every night.",
      picture: {
        name: "lighthouse",
        alt: "A tall lighthouse banded in pale yellow and black against the sky",
        caption: "Absecon Lighthouse, Atlantic City, in 2008",
      },
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Water on two sides",
      lead: "Each arrow points the true way from the door, to the bay, the boardwalk and the restaurant close by.",
      stops: [
        ["Gardners Basin", "Gardner's Basin"],
        ["Atlantic City Aquarium", "The aquarium"],
        "Absecon Lighthouse",
        ["Atlantic City Boardwalk", "The Boardwalk"],
        ["Fisherman's Park", "Fisherman's Park"],
        ["Kelsey & Kim's Southern Restaurant", "Kelsey & Kim's"],
      ],
    },
    {
      as: "then",
      id: "then",
      on: "ground",
      title: "1887, with the light already on",
      lead: "The surveyors drew the lighthouse, a railroad and a tidy grid running into the marsh.",
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Two timetables",
      lead: "Weekdays 9 to 6 and Saturdays 10 to 5, by the shop's map listing.",
      note: "Other listings give other hours. Ring 609-727-0381 before making a special trip.",
    },
  ],
  ending: { as: "roof", line: "Make it two" },
  address: ["209 Melrose Avenue", "Atlantic City, NJ 08401"],
  phone: { label: "(609) 727-0381", href: "tel:+16097270381" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13077380670" },
    {
      label: "The shop's Facebook page",
      href: "https://www.facebook.com/p/Deuces-100063523302475/",
    },
    { label: "Wiktionary on deuce", href: "https://en.wiktionary.org/wiki/deuce" },
    {
      label: "Wikipedia on Absecon Lighthouse",
      href: "https://en.wikipedia.org/wiki/Absecon_Lighthouse",
    },
  ],
};

export default story;
