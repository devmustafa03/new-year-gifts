import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "sill",
  name: ["XPress Dhaba", "A/C"],
  town: "Gundlapalli, Prakasam",
  title: "XPress Dhaba A/C at the Gundlakamma arch, Gundlapalli",
  description:
    "An air conditioned dhaba beside the Gundlakamma project arch at Gundlapalli, on the highway between Chennai and Kolkata.",
  intro: "An air conditioned dhaba beside the Gundlakamma project arch at Gundlapalli.",
  action: { label: "Call the dhaba", href: "tel:+917893399655" },
  places: [
    "The Gundlakamma country",
    "The river and the highway",
    "The road at Gundlapalli",
    "The dhaba's door",
  ],
  sections: [
    {
      as: "beside",
      id: "road",
      menu: "The road",
      on: "paper",
      title: "Express road, dhaba pace",
      lead: "One half of the name says hurry. The other half says sit down.",
      chapters: [
        {
          title: "Chennai one way, Kolkata the other",
          text: [
            "The dhaba's address says NH-5. The road now answers to NH16, and it runs from Chennai to near Kolkata. Plenty of people are on their way somewhere.",
          ],
        },
        {
          title: "What a dhaba is",
          text: [
            "A roadside place to eat. The early ones sat people on rope cots, with a plank laid across for the dishes. The modern kind has tables. This one has A/C in its name.",
          ],
          picture: {
            name: "cot",
            alt: "A rope cot with blue wooden legs leaning against a white wall",
            caption: "A rope cot in Tamil Nadu",
          },
        },
      ],
    },
    {
      as: "sheets",
      id: "river",
      menu: "The river",
      title: "Then there is a river",
      lead: "The address points to the Gundlakamma project. Here is what all the fuss is about.",
      chapters: [
        {
          title: "Down from the hills",
          text: [
            "The Gundlakamma starts in the Nallamala Hills and travels 225 kilometres. It is not an express service.",
          ],
          picture: {
            name: "upstream",
            alt: "A winding river in a wide green valley under a hazy sky, seen from the air",
            caption: "The Gundlakamma near Vinukonda, upstream",
          },
        },
        {
          title: "Held at Mallavaram",
          text: [
            "About three kilometres west of the door, a dam with fifteen gates stops it for a while. Work began in 2006 and the project opened in 2008.",
          ],
          picture: {
            name: "dam",
            alt: "A long dam with a row of gates beside calm water, with palm trees in front",
            caption: "The Mallavaram dam",
          },
        },
        {
          title: "Then to the sea",
          text: [
            "What gets past carries on to the Bay of Bengal, about 19 kilometres east of Ongole.",
          ],
          picture: {
            name: "river",
            alt: "A broad river curving between fields and trees, seen from the air",
            caption: "The Gundlakamma near Chandavaram",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "bull",
      on: "deep",
      title: "The local heavyweight",
      text: "Ongole cattle come from this district. The breed went abroad and had a hand in America's Brahman and Brazil's Nelore. It did not take the express.",
      picture: {
        name: "cattle-market",
        alt: "Old sepia photograph of a large white humped bull standing with people under a broad tree",
        caption: "The cattle market at Ongole, in an old photograph",
      },
    },
    {
      as: "ledger",
      id: "stop",
      menu: "The stop",
      on: "paper",
      title: "Reasons to pull over",
      offers: [
        { name: "A dhaba", detail: "Food by the road, which is the whole point of the word." },
        { name: "A/C", detail: "Two letters the sun cannot argue with." },
        {
          name: "By the arch",
          detail: "A landmark you can give a driver without drawing anything.",
        },
        { name: "78933 99655", detail: "Ring ahead and ask what is hot today." },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Slow down at the arch",
      lead: "Beside the Gundlakamma Project Arch, Gundlapalli.",
      note: "No hours are listed. Ring 78933 99655 before making the trip.",
    },
  ],
  ending: { as: "roof", line: "The road can wait" },
  address: [
    "Beside Gundlakamma Project Arch, NH16",
    "Gundlapalli, Prakasam, Andhra Pradesh 523211",
  ],
  phone: { label: "78933 99655", href: "tel:+917893399655" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4315250794" },
    {
      label: "Wikipedia on NH16",
      href: "https://en.wikipedia.org/wiki/National_Highway_16_(India)",
    },
    { label: "Wikipedia on the dhaba", href: "https://en.wikipedia.org/wiki/Dhaba" },
    { label: "Wikipedia on the river", href: "https://en.wikipedia.org/wiki/Gundlakamma_River" },
    {
      label: "Wikipedia on the reservoir",
      href: "https://en.wikipedia.org/wiki/Gundlakamma_Reservoir_Project",
    },
    { label: "Wikipedia on Ongole cattle", href: "https://en.wikipedia.org/wiki/Ongole_cattle" },
  ],
};

export default story;
