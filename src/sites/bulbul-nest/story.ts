import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  photos: "natural",
  opening: "window",
  name: ["Bulbul", "Nest"],
  town: "Palolem, Goa",
  title: "Bulbul Nest, rooms on Ourem Road in Palolem, Goa",
  description:
    "A place to stay on Ourem Road in Palolem, Canacona, named like the home of a songbird with a crest.",
  intro: "A place to stay on Ourem Road in Palolem, down in the south of Goa.",
  action: { label: "Find Bulbul Nest", href: "#visit" },
  places: ["The coast of south Goa", "The bays at Palolem", "Palolem by the sea", "Bulbul Nest"],
  sections: [
    {
      as: "beside",
      id: "bird",
      menu: "The bird",
      on: "paper",
      title: "Meet the namesake",
      lead: "A bulbul is a songbird. The red-whiskered kind is the one that dresses for the occasion.",
      chapters: [
        {
          title: "The one with the crest",
          text: [
            "A tall black crest, a red patch on the cheek and red under the tail. Its call has been written down as “pleased to meet you”, which is a good start for any host.",
          ],
          picture: {
            name: "bulbul",
            alt: "A bird with a tall black crest and a red cheek patch perched on a branch",
            caption: "A red-whiskered bulbul",
          },
        },
        {
          title: "What a nest is",
          text: [
            "A small cup woven from fine twigs, roots and grasses. Two or three eggs go in. Nobody has asked for a bigger one.",
          ],
          picture: {
            name: "eggs",
            alt: "A round cup of woven dry stems holding speckled reddish eggs",
            caption: "A red-whiskered bulbul's eggs, photographed in Bengaluru",
          },
        },
        {
          title: "Where it goes",
          text: [
            "Bushes, small trees, even thatched walls. Goa is fond of bulbuls: its state bird is a cousin, the flame-throated bulbul of the forests.",
          ],
          picture: {
            name: "nest-tree",
            alt: "A small nest tucked among the leaves of a tree beside a wall",
            caption: "A red-whiskered bulbul's nest in a bay tree",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "stay",
      menu: "The stay",
      on: "deep",
      title: "The nest for people",
      lead: "What the booking listings say is waiting on Ourem Road.",
      offers: [
        {
          name: "Your own bathroom",
          detail: "Sand comes home from the beach. Better that it has somewhere to go.",
        },
        { name: "Air conditioning", detail: "The one thing the bird never managed to weave." },
        { name: "Somewhere to park", detail: "For arrivals without wings." },
        {
          name: "In from noon",
          detail: "Listed check in starts at 12. Ask about your own arrival time.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "paper",
      title: "Short flights from the nest",
      lead: "Each arrow points the true way from Bulbul Nest, as the crow flies. Or the bulbul.",
      stops: [
        "Colomb Beach",
        ["Kolamb", "Kolamb village"],
        "Magic Trees",
        ["Karma Café Bakery", "Karma Café"],
        "Jamia Masjid",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Where to land",
      lead: "102/4 Ourem Road, Palolem, Canacona.",
      note: "No telephone is listed. Settle your room on a booking page before you travel.",
    },
  ],
  ending: {
    as: "picture",
    line: "Pleased to meet you",
    picture: {
      name: "palolem",
      alt: "A calm blue bay with a sandy shore and a green wooded island",
      caption: "Palolem Beach",
    },
  },
  address: ["102/4 Ourem Road", "Palolem, Canacona, Goa 403702"],
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/way/1364478088" },
    { label: "A booking listing", href: "https://bulbul-nest.hotelsgoaonline.com/en/" },
    {
      label: "Wikipedia on the red-whiskered bulbul",
      href: "https://en.wikipedia.org/wiki/Red-whiskered_bulbul",
    },
    {
      label: "Wikipedia on the flame-throated bulbul",
      href: "https://en.wikipedia.org/wiki/Flame-throated_bulbul",
    },
  ],
};

export default story;
