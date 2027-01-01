import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  photos: "natural",
  opening: "panel",
  name: ["Harry's", "Cafe"],
  town: "Arambol, Goa",
  title: "Harry's Cafe in Arambol, open from seven",
  description:
    "Harry's Cafe in Arambol, listed from seven in the morning to eleven at night, and the story of the seven beans that brought coffee to India.",
  intro: "Harry's Cafe is a restaurant in Arambol, at the northern end of Goa.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}, by its map listing.",
  },
  action: { label: "Call Harry's Cafe", href: "tel:+919012802029" },
  places: ["The north Goa coast", "Arambol and its beach", "Arambol village", "Harry's door"],
  sections: [
    {
      as: "sheets",
      id: "beans",
      menu: "Seven beans",
      on: "deep",
      title: "It started with seven beans",
      lead: "Café is French for coffee. India, the story goes, got its coffee by the handful.",
      chapters: [
        {
          title: "A port in Yemen",
          text: [
            "Mokha, on the Red Sea, was long known for its coffee trade, and lent its name to mocha. In the 17th century a traveller called Baba Budan passed through on the way home.",
          ],
          picture: {
            name: "mocha-boats",
            alt: "Wooden boats with small flags lying on choppy green water off a flat shore",
            caption: "Boats anchored at Mocha, Yemen, in 1987",
          },
        },
        {
          title: "Seven, no more",
          text: [
            "Popular lore says Baba Budan brought seven raw beans out of the port. Counting them cannot have taken long.",
          ],
          picture: {
            name: "coffee-tree",
            alt: "Black and white engraving of a flowering coffee tree, with people resting beneath it and a walled town across the water",
            caption: "A coffee tree, from a book by Olfert Dapper",
          },
        },
        {
          title: "Into the hills",
          text: [
            "The beans went into the ground in the Chandradrona hills of Chikmagalur, in what is now Karnataka. That state now grows most of India's coffee.",
          ],
          picture: {
            name: "estate",
            alt: "A coffee bush heavy with dark red cherries and a few green ones",
            caption: "Coffee on an estate in Chikmagalur",
          },
        },
      ],
    },
    {
      as: "beside",
      id: "rain",
      menu: "The rain",
      on: "paper",
      title: "Some coffee likes this weather",
      lead: "Down the coast, the monsoon is part of the recipe.",
      chapters: [
        {
          title: "Monsooned Malabar",
          text: [
            "Beans once changed on the long sail to Europe, soaking up sea air. Faster ships ended the effect, so on India's southwest coast they now lay the beans out to meet the monsoon.",
            "From June to September they swell and turn pale gold.",
          ],
          picture: {
            name: "monsooned",
            alt: "A white bowl of pale tan coffee beans beside a bowl of greener ones on a black cloth",
            caption: "Monsooned Malabar beans, not yet roasted",
          },
        },
        {
          title: "Arambol gets plenty",
          text: [
            "The village sees about 3,117 millimetres of rain a year. Its visitors mostly come between November and March, having read the forecast.",
          ],
          picture: {
            name: "beach",
            alt: "A long sandy beach seen from above, with boats, umbrellas and palm trees behind",
            caption: "Arambol beach in January 2022",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "ground",
      title: "Coffee in the name, pizza too",
      lead: "One beach guide's account of what comes to the table at Harry's.",
      picture: {
        name: "coffee-plate",
        alt: "Botanical plate of a coffee branch with glossy leaves, white flowers, green fruit and two brown beans",
        caption: "Coffea arabica, from Köhler's book of medicinal plants",
      },
      offers: [
        { name: "Breakfast", detail: "For those who are up when the door opens." },
        { name: "Burgers and crepes", detail: "One you hold, one you fold." },
        { name: "Italian pizza", detail: "A long way from Naples, and doing fine." },
        { name: "Curry and seafood", detail: "This is Goa. It would be strange otherwise." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "field",
      title: "Arrows from Harry's table",
      lead: "Each one points the true way from the door.",
      stops: [
        "Western Union",
        "Sri Vitthal Rukmini Mandir",
        ["Police Outpost Arambol", "Police outpost"],
        ["Chill out planet", "Chill Out Planet"],
        "Corner Taxi Stand",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Seven to eleven",
      lead: "MDR18, Arambol. The hours below are the map's.",
      note: "Some listings write the name Hanry Coffee. Coming early or late? Ring 90128 02029 first.",
    },
  ],
  ending: {
    as: "picture",
    line: "Same again at seven",
    picture: {
      name: "sunset-nets",
      alt: "Men standing in the shallows holding a fishing net against a low orange sun",
    },
  },
  address: ["MDR18", "Arambol, Pernem, Goa 403524"],
  phone: { label: "90128 02029", href: "tel:+919012802029" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4677621489" },
    {
      label: "Where Is My Beach on Arambol",
      href: "https://whereismybeach.com/en/beach/arambol-beach",
    },
    { label: "Wiktionary on café", href: "https://en.wiktionary.org/wiki/caf%C3%A9" },
    { label: "Wikipedia on Baba Budan", href: "https://en.wikipedia.org/wiki/Baba_Budan" },
    { label: "Wikipedia on Mokha", href: "https://en.wikipedia.org/wiki/Mokha" },
    {
      label: "Wikipedia on coffee in India",
      href: "https://en.wikipedia.org/wiki/Coffee_production_in_India",
    },
    {
      label: "Wikipedia on Monsooned Malabar",
      href: "https://en.wikipedia.org/wiki/Monsooned_Malabar",
    },
    { label: "Wikipedia on Arambol", href: "https://en.wikipedia.org/wiki/Arambol" },
  ],
};

export default story;
