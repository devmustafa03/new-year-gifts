import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "window",
  name: ["Mivana", "Hotel"],
  town: "Gandhigram, Kanpur",
  title: "Mivana Hotel, on the Grand Trunk Road in Kanpur",
  description:
    "Mivana Hotel is a boutique hotel on the Grand Trunk Road in Gandhigram, Kanpur, on a road that has been putting travellers up for centuries.",
  intro: "A boutique hotel on the Grand Trunk Road in Gandhigram, Kanpur.",
  action: { label: "Call the hotel", href: "tel:+919119678994" },
  places: ["Kanpur and the Ganga", "East Kanpur", "Gandhigram", "The hotel's door"],
  sections: [
    {
      as: "years",
      id: "road",
      menu: "The road",
      on: "deep",
      title: "An old road for beds",
      lead: "The Grand Trunk Road runs about 3,655 kilometres, from Bangladesh to Kabul. Kanpur is on the way.",
      chapters: [
        {
          year: "1540",
          title: "Inns go up",
          text: [
            "Sher Shah Suri repaired the road and gave it inns, stepwells and mile pillars. His son added another inn between each pair on the way to Bengal.",
          ],
          picture: {
            name: "gateway",
            alt: "Coloured etching of a tall arched gateway with travellers resting at its foot",
            caption: "An inn gateway at Rajmahal, Bihar, etched by William Hodges",
          },
        },
        {
          year: "1833",
          title: "The road is rebuilt",
          text: ["Work to rebuild it under the British began about now and went on until 1860."],
        },
        {
          year: "1901",
          title: "Kim walks it",
          text: [
            "Kipling sent his boy hero along it and called it “such a river of life as nowhere else exists in the world.”",
          ],
        },
        {
          year: "Now",
          title: "Still taking people in",
          text: [
            "Mivana Hotel has its door at 3A(4), in New Defence Colony, on the same road. The stepwell is no longer needed.",
          ],
        },
      ],
    },
    {
      as: "beside",
      id: "miles",
      on: "paper",
      title: "How far still to go",
      lead: "Before kilometre stones and telephones that talk, a traveller had pillars, trees and patience.",
      chapters: [
        {
          title: "One pillar every kos",
          text: [
            "A kos minar is a brick tower about nine metres tall, set up to count off the road. A kos is roughly three kilometres, and people still argue about the roughly.",
          ],
          picture: {
            name: "kos-minar",
            alt: "A tall tapering brick pillar on a stone base among trees",
            caption: "A kos minar in Delhi",
          },
        },
        {
          title: "Small horses, large umbrella",
          text: ["For a long while the road went at the speed of whoever you were sitting on."],
          picture: {
            name: "ponies",
            alt: "Black and white photograph of two men riding ponies past a banyan, one under an umbrella",
            caption: "Riders on the Grand Trunk Road, from a book of 1910",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "stay",
      menu: "Stay",
      on: "deep",
      title: "What the road asks for",
      lead: "A door that is easy to find and somewhere to stop.",
      offers: [
        {
          name: "A boutique hotel",
          detail: "Its own words for itself, on the map.",
        },
        {
          name: "On Grand Trunk Road",
          detail: "Tell the driver 3A(4), New Defence Colony, Gandhigram.",
        },
        {
          name: "One number to ring",
          detail: "91196 78994. Ask about rooms and the rate before you set off.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "paper",
      title: "Mile pillars, revised",
      lead: "Each arrow points the true way from the hotel's door.",
      stops: [
        ["Kanpur Central", "Kanpur Central"],
        "Chakeri",
        "Green Park Stadium",
        "JK Temple",
        "Bithur",
      ],
    },
    {
      as: "lit",
      id: "train",
      on: "deep",
      title: "Or arrive by rail",
      text: "Kanpur Central is about five kilometres away. It has domes enough to be seen before your luggage is off the train.",
      picture: {
        name: "station",
        alt: "The red and cream domed front of Kanpur Central station with cars before it",
        caption: "Kanpur Central station",
      },
    },
    {
      as: "map",
      id: "visit",
      on: "paper",
      title: "Pull over here",
      lead: "3A(4) Grand Trunk Road, New Defence Colony, Gandhigram.",
      note: "Ring 91196 78994 before you come, especially if the road has made you late.",
    },
  ],
  ending: { as: "roof", line: "Sleep first" },
  address: ["3A(4) Grand Trunk Road, Gandhigram", "Kanpur, Uttar Pradesh 208007"],
  phone: { label: "91196 78994", href: "tel:+919119678994" },
  sources: [
    { label: "The hotel's map listing", href: "https://www.openstreetmap.org/node/13227167925" },
    {
      label: "Wikipedia on the Grand Trunk Road",
      href: "https://en.wikipedia.org/wiki/Grand_Trunk_Road",
    },
    { label: "Wikipedia on kos minars", href: "https://en.wikipedia.org/wiki/Kos_Minar" },
    { label: "Wikipedia on Kim", href: "https://en.wikipedia.org/wiki/Kim_(novel)" },
  ],
};

export default story;
