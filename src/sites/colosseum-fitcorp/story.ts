import type { Story } from "@/story/story";

const story: Story = {
  theme: "oxblood",
  photos: "natural",
  opening: "banner",
  name: ["Colosseum", "Fitcorp"],
  town: "Hiran Magri, Udaipur",
  title: "Colosseum Fitcorp, a gym in Hiran Magri, Udaipur",
  description:
    "A gym opposite Ashish Vatika in Udaipur that borrowed the name of Rome's arena, with the story of the statue and the barley behind it.",
  intro: "A gym opposite Ashish Vatika in Sector 13, Hiran Magri, Udaipur.",
  action: { label: "Call the gym", href: "tel:+919783331315" },
  places: ["Udaipur and its lakes", "Udaipur's south side", "Around Sector 13", "The gym's roof"],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "deep",
      title: "Named after a big statue",
      lead: "The gym borrowed its name from Rome. Rome, it is believed, borrowed it from a very large man in bronze.",
      chapters: [
        {
          title: "The colossus",
          text: [
            "The name Colosseum is believed to come from a colossal statue of the emperor Nero. The statue has gone. The word for its size stayed, and got a gym.",
          ],
          picture: {
            name: "etching",
            alt: "Etching of the ruined Roman amphitheatre with its tiers of arches",
            caption: "The Colosseum, etched by Piranesi in 1760",
          },
        },
        {
          title: "Eighty ways in",
          text: [
            "Finished in AD 80, it had eighty entrances at ground level and room for about 50,000. Leg day was mostly stairs.",
          ],
          picture: {
            name: "arena",
            alt: "The Colosseum in Rome, its rows of stone arches under the sky",
            caption: "The Colosseum in Rome",
          },
        },
        {
          title: "A lid for the sun",
          text: [
            "It could pull an awning across to keep sun and rain off the crowd. Anyone who has seen May in Rajasthan will call that good planning.",
          ],
          picture: {
            name: "top-walls",
            alt: "The high upper walls of an ancient stone amphitheatre",
            caption: "The top of the Colosseum's walls",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "barley",
      menu: "Barley",
      on: "paper",
      title: "Meet the barley eaters",
      text: "Bones from a gladiators' cemetery at Ephesus show a diet mostly of plants, wheat and barley, much like their neighbours'. Romans teased them as barley eaters.",
      picture: {
        name: "barley-ear",
        alt: "A green ear of barley with long bristles against a cloudy blue sky",
        caption: "Barley, photographed in Slovenia",
      },
    },
    {
      as: "ledger",
      id: "training",
      menu: "Training",
      on: "deep",
      title: "No lions, just the weights",
      lead: "What the gym's listings say, and the number to ring for the rest.",
      offers: [
        {
          name: "Patience",
          detail: "Rome took eight years over its arena. Give your arms a while.",
        },
        { name: "Personal training", detail: "Somebody else does the counting." },
        { name: "Early starts", detail: "Doors open at six in the morning, says the listing." },
        { name: "Ring first", detail: "97833 31315. Ask about closing time and fees." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "All roads lead to Sector 13",
      lead: "These arrows leave from the gym and point the true way. Rome is not among them.",
      stops: [
        "Ashish Vatika",
        "Shantiraj Hospital Pvt Ltd",
        "Apollo Pharmacy",
        "Alok School",
        "Balkacharya Park",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Your way into the arena",
      lead: "Opposite Ashish Vatika, Sector 13, Hiran Magri.",
      note: "No hours on the map, so ring 97833 31315 before setting out.",
    },
  ],
  ending: { as: "roof", line: "The arena is open" },
  address: ["Opposite Ashish Vatika, Sector 13", "Hiran Magri, Udaipur, Rajasthan"],
  phone: { label: "97833 31315", href: "tel:+919783331315" },
  sources: [
    { label: "The gym's map listing", href: "https://www.openstreetmap.org/node/12397864741" },
    {
      label: "Justdial listing",
      href: "https://www.justdial.com/Udaipur-Rajasthan/Colosseum-Fitcorp-Gym-Opposite-Ashish-Vatika-Sector-13-Hiran-Magri/9999PX294-X294-230518020630-N6H8_BZDET",
    },
    { label: "Wikipedia on the Colosseum", href: "https://en.wikipedia.org/wiki/Colosseum" },
    {
      label: "PLOS One on the gladiator bones",
      href: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0110489",
    },
  ],
};

export default story;
