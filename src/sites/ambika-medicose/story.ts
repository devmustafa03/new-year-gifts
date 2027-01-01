import type { Story } from "@/story/story";

const story: Story = {
  theme: "sky",
  photos: "natural",
  opening: "window",
  name: ["Ambika", "Medicose"],
  town: "Nipaniya, Indore",
  title: "Ambika Medicose, a chemist at Samar Park, Nipaniya, Indore",
  description:
    "A chemist at 14 Samar Park, Nipaniya, Indore. Ambika is a Sanskrit word for a mother, so this page begins with three of them.",
  intro: "A chemist at 14 Samar Park, Nipaniya, in Indore.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the chemist", href: "tel:+918982404008" },
  places: ["Indore from far above", "North-east Indore", "Nipaniya", "The chemist's door"],
  sections: [
    {
      as: "sheets",
      id: "mothers",
      menu: "The name",
      title: "Ambika means mother",
      lead: "It is a Sanskrit word for a mother, and a respectful one. Three who are on duty.",
      chapters: [
        {
          title: "Holding on",
          text: [
            "A gray langur with her baby. One arm goes round the little one, and the eyes stay on whoever is looking.",
          ],
          picture: {
            name: "langur",
            alt: "A pale monkey with a black face sitting in grass and holding a dark-haired baby",
            caption: "Gray langurs at Bandipur, Karnataka",
          },
        },
        {
          title: "Making way",
          text: [
            "This elephant was moving her calf along so that a safari car could get past. Even a mother of that size has manners to teach.",
          ],
          picture: {
            name: "elephants",
            alt: "A grown elephant and a young one in tall green grass beside a two-rut track",
            caption: "Elephants in Manas, Assam",
          },
        },
        {
          title: "Keeping up",
          text: [
            "A rhinoceros calf follows its mother. Nobody has to tell it twice, which is a record for a child.",
          ],
          picture: {
            name: "rhino",
            alt: "A rhinoceros and a smaller one walking away through tall dry grass in hazy light",
            caption: "A young rhinoceros following its mother",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "What a mother asks at the door",
      lead: "Most of it is good advice before a trip to the chemist, too.",
      offers: [
        {
          name: "Have you got the paper?",
          detail: "Take your prescription. A chemist reads it; memory improvises.",
        },
        {
          name: "Is it the right name?",
          detail: "Carry the old strip or box if there is one. It beats describing the colour.",
        },
        {
          name: "Did you check the time?",
          detail: "Ten to two and five to ten, Monday to Saturday, by the listing.",
        },
        {
          name: "Why not ring first?",
          detail: "89824 04008. Ask whether it is on the shelf before you find your slippers.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Nearby",
      on: "deep",
      title: "Gone out? Say which way",
      lead: "Every arrow points the true way from the door.",
      stops: [
        "Samarth Park Mandir Udyaan",
        "Rameshwar Dham Colony Park",
        "Bombay Public School",
        "Goyal Avenue Park",
        ["Delhi Public School Indore", "Delhi Public School"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "Be home before ten",
      lead: "14 Samar Park, Nipaniya. Two sittings a day, Monday to Saturday.",
      note: "Hours are from the shop's map listing. On a Sunday or before a long trip, ring 89824 04008.",
    },
  ],
  ending: { as: "roof", line: "Now go straight home" },
  address: ["14 Samar Park, Nipaniya", "Indore, Madhya Pradesh"],
  phone: { label: "89824 04008", href: "tel:+918982404008" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/6225607528" },
    {
      label: "Wiktionary on ambika",
      href: "https://en.wiktionary.org/wiki/%E0%A4%85%E0%A4%AE%E0%A5%8D%E0%A4%AC%E0%A4%BF%E0%A4%95%E0%A4%BE",
    },
  ],
};

export default story;
