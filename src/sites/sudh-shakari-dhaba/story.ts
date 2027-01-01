import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "panel",
  name: ["Sudh Shakari", "Dhaba"],
  town: "Tagore Road, Delhi",
  title: "Sudh Shakari Dhaba on Tagore Road, by New Delhi station",
  description:
    "A dhaba on Tagore Road in Delhi, near New Delhi railway station, open from eight in the morning to one at night by its map listing.",
  intro: "A vegetarian dhaba by name, on Tagore Road near New Delhi railway station.",
  light: {
    open: "Open until {until}, {left} from now, by its map listing.",
    closed: "Shut just now. Opens {when} at {opens}, by its map listing.",
  },
  action: { label: "Call the dhaba", href: "tel:+918178571325" },
  places: [
    "Delhi and the Yamuna",
    "Around the railway lines",
    "Beside New Delhi station",
    "The dhaba's door",
  ],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "The menu is in the name",
      lead: "Three words, and you know most of it before you sit down. The map spells them the short way.",
      chapters: [
        {
          title: "Shuddh means pure",
          text: [
            "It also means net, as in net profit. Either way, nothing extra has been slipped in.",
          ],
          picture: {
            name: "coriander",
            alt: "Old botanical plate of a coriander plant with white flowers, lacy leaves and round seeds",
            caption: "Coriander, from a German plant book of 1885",
          },
        },
        {
          title: "Shakahari means vegetarian",
          text: [
            "Inside it sits shak, a vegetable or a green, and a close relation of the word saag. The rest you may guess from the smell of lunch.",
          ],
          picture: {
            name: "spinach",
            alt: "Old botanical plate of a spinach plant with pointed green leaves and small flowers",
            caption: "Spinach, from the same book",
          },
        },
        {
          title: "Dhaba means pull over",
          text: [
            "Not in the dictionary sense. A dhaba is the halt on a highway where lorries stop to eat. The old ones set a plank across a rope cot for a table.",
          ],
          picture: {
            name: "cot",
            alt: "A cot strung with white rope on a blue frame, tipped on its side on a ledge",
            caption: "A rope cot in Tamil Nadu. Plank not included",
          },
        },
      ],
    },
    {
      as: "sheets",
      id: "road",
      menu: "The road",
      title: "Highway food, by rail",
      lead: "Dhabas grew up feeding people a long way from home. This address has those by the trainload.",
      chapters: [
        {
          title: "First, the lorry driver",
          text: [
            "Drivers were once nearly the only customers a dhaba had. Now townspeople go too, and say it was their idea.",
          ],
          picture: {
            name: "lorries",
            alt: "Painted lorries parked under trees at the side of a highway, with a milestone and a walker",
            caption: "Lorries at a highway restaurant on the Grand Trunk Road, Haryana",
          },
        },
        {
          title: "A gate that names its road",
          text: [
            "Ajmeri Gate went up in 1644, named for where its road leads: Ajmer. It stands about half a kilometre from the dhaba.",
          ],
          picture: {
            name: "ajmeri-gate",
            alt: "Old black and white photograph of a stone gateway with a pointed arch and a rounded tower",
            caption: "Ajmeri Gate, in a book of 1906",
          },
        },
        {
          title: "Sixteen platforms next door",
          text: [
            "New Delhi station opened its new building in 1956 with one platform. It has sixteen now, and about five lakh passengers a day. Some of them are bound to be hungry.",
          ],
          picture: {
            name: "station",
            alt: "The front of New Delhi railway station on the Ajmeri Gate side, with people and vehicles outside",
            caption: "New Delhi station, Ajmeri Gate side",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "deep",
      title: "For the late train",
      lead: "What the name and the listing promise, and nothing they don't.",
      offers: [
        {
          name: "Vegetarian food",
          detail: "Shakahari. It is there in the name, which is hard to take back.",
        },
        {
          name: "From eight in the morning",
          detail: "For the train that got in early and the one that didn't.",
        },
        {
          name: "Until one at night",
          detail: "Every day, by the map. Trains are not known for bedtimes.",
        },
        {
          name: "A telephone",
          detail: "81785 71325. Ask what is cooking before you cross the road.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the table",
      lead: "Each one points the true way from the door, for anyone with a ticket and an appetite.",
      stops: [
        ["New Delhi Railway Station (Ajmeri Gate)", "Station, Ajmeri Gate side"],
        ["New Delhi Metro Station Airport Line", "Airport metro"],
        "Kamla Nehru Park",
        "Kamala Market",
        "Ajmeri Gate",
        "Minto Bridge",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "Halt here",
      lead: "E7 Tagore Road, Delhi 110002.",
      note: "These are the hours on the map. With a train to catch, ring first on 81785 71325.",
    },
  ],
  ending: { as: "roof", line: "Eat, then travel" },
  address: ["E7 Tagore Road", "Delhi 110002"],
  phone: { label: "81785 71325", href: "tel:+918178571325" },
  sources: [
    { label: "The dhaba's map listing", href: "https://www.openstreetmap.org/node/13692030101" },
    {
      label: "Wiktionary on shakahari",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B6%E0%A4%BE%E0%A4%95%E0%A4%BE%E0%A4%B9%E0%A4%BE%E0%A4%B0%E0%A5%80",
    },
    { label: "Wikipedia on the dhaba", href: "https://en.wikipedia.org/wiki/Dhaba" },
    {
      label: "Wikipedia on New Delhi station",
      href: "https://en.wikipedia.org/wiki/New_Delhi_railway_station",
    },
    { label: "Wikipedia on Ajmeri Gate", href: "https://en.wikipedia.org/wiki/Ajmeri_Gate" },
  ],
};

export default story;
