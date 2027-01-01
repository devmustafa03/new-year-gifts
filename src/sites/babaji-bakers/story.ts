import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "sill",
  name: ["Babaji", "Bakers"],
  town: "Arambol, Goa",
  title: "Babaji Bakers, a bakery on Arambol beach road",
  description:
    "A bakery on Arambol beach road that stays open till two in the morning by its map listing, in a state where bread arrives at dawn with a horn.",
  intro: "A bakery on Arambol beach road, up at the northern end of Goa.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}, by its map listing.",
  },
  action: { label: "Call the bakery", href: "tel:+917798101278" },
  places: ["The north Goa coast", "Arambol and its beach", "The beach road", "The bakery's door"],
  sections: [
    {
      as: "sheets",
      id: "morning",
      menu: "Dawn",
      on: "deep",
      title: "The morning shift has a horn",
      lead: "In Goa, bread is something that turns up at the door, making a noise.",
      chapters: [
        {
          title: "Ponk, ponk",
          text: [
            "Goa calls its baker the poder, from the Portuguese padeiro. The horn on the poder's bicycle has ended many a lie-in.",
          ],
          picture: {
            name: "baskets",
            alt: "Wire baskets full of bread rolls and rings standing on newspaper",
            caption: "Goan bread in baskets, photographed elsewhere in Goa",
          },
        },
        {
          title: "Before the horn, a jingle",
          text: [
            "Before bicycles, the poder walked with a stick topped with cymbals and struck it on the ground. The palm toddy that once raised the dough has mostly given way to yeast.",
          ],
          picture: {
            name: "aldona",
            alt: "Rows of long bread rolls stacked on a red cloth beside a doorway",
            caption: "Bread making in Aldona, another Goan village",
          },
        },
        {
          title: "Know your loaves",
          text: [
            "Soft pao, crisp undo, the pocket called poie, the scissor-cut katro, and kankon, a ring said to tinkle like glass bangles when fresh. Goa does not do just bread.",
          ],
          picture: {
            name: "mapusa-pao",
            alt: "Golden pao rolls joined in a stack against a dark background",
            caption: "Pao from Mapusa market",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "late",
      menu: "Late",
      on: "paper",
      title: "This one shuts at two",
      lead: "The poder owns the dawn. By its map listing, Babaji Bakers takes the other end.",
      picture: {
        name: "night",
        alt: "Clothes stalls and a parked van lit up by lamps on an Arambol street at night",
        caption: "Night stalls in Arambol, December 2017",
      },
      offers: [
        { name: "A bakery", detail: "On the beach road, where sandy feet are a fact of life." },
        { name: "Ten in the morning", detail: "The listed opening time. Sensible people, these." },
        { name: "Two at night", detail: "The listed closing time, every day of the week." },
        {
          name: "A telephone",
          detail: "77981 01278, for asking before you walk up from the sand.",
        },
      ],
    },
    {
      as: "beside",
      id: "village",
      on: "field",
      title: "Between horn and shutter",
      lead: "Arambol was a fishing village long before it was a holiday.",
      chapters: [
        {
          title: "The village",
          text: [
            "The market is on Wednesdays, near the bus stand. The village even has its own chilli, the Harmal, named for the place and not shy about it.",
          ],
          picture: {
            name: "lane",
            alt: "A narrow Arambol lane with a yellow building, hanging clothes and parked scooters",
            caption: "A lane in Arambol, 2015",
          },
        },
        {
          title: "The beach",
          text: [
            "The sand is firm enough to cycle on, as somebody in this picture is proving. No horn can be heard from here.",
          ],
          picture: {
            name: "cyclist",
            alt: "A cyclist crossing wet sand beside the sea on Arambol beach in low sun",
            caption: "A cyclist on Arambol beach",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "ground",
      title: "Arrows from the oven side",
      lead: "Each points the true way from the door. The map marks thirty cafés within four hundred metres.",
      stops: [
        "Falafel Corner",
        "Corner Taxi Stand",
        "Organic vibes",
        ["Police Outpost Arambol", "Police outpost"],
        "Western Union",
        ["Banyan", "A banyan tree"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Come before two",
      lead: "Arambol beach road. The hours below are the map's.",
      note: "Listings disagree about the hours, so ring 77981 01278 before a late walk.",
    },
  ],
  ending: { as: "roof", line: "Last light on the beach road" },
  address: ["Arambol beach road", "Arambol, Pernem, Goa 403524"],
  phone: { label: "77981 01278", href: "tel:+917798101278" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/7080292288" },
    {
      label: "Goa Prism on the poder",
      href: "https://www.goaprism.com/goas-traditional-poder-bread-makers/",
    },
    {
      label: "Odette Mascarenhas on Goan bread",
      href: "https://teteateawithodette.com/once-upon-a-time-in-goa-the-story-of-bread/",
    },
    { label: "Wikipedia on Arambol", href: "https://en.wikipedia.org/wiki/Arambol" },
  ],
};

export default story;
