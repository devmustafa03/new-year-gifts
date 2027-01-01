import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "panel",
  name: ["Pavan", "Surge"],
  town: "Jayanagar, Bengaluru",
  title: "Pavan Surge, medical supplies in Jayanagar 9th Block",
  description:
    "A surgical and medical equipment distributor on 26th Main in Jayanagar, with a name that means wind and shelves that often deal in air.",
  intro: "A distributor of surgical and medical equipment on 26th Main, Jayanagar 9th Block.",
  action: { label: "Call Pavan Surge", href: "tel:+918026549919" },
  places: [
    "Bengaluru and around",
    "South Bengaluru",
    "Jayanagar's streets",
    "The distributor's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "wind",
      menu: "The wind",
      on: "paper",
      title: "Pavan means the wind",
      lead: "It is also a man's name, so it may be somebody's. The page is going with the weather.",
      chapters: [
        {
          title: "Air, breeze, wind",
          text: [
            "That is pavan in Hindi. The older Sanskrit word also covers the breath, which for a medical shop is a lucky find.",
          ],
          picture: {
            name: "compass",
            alt: "An old coloured wind rose with its points named around the edge",
            caption: "A wind rose from a French chart of 1775",
          },
        },
        {
          title: "Winds have names",
          text: [
            "Sailors gave a name to the wind from each quarter. This one has a name, an address and a telephone.",
          ],
          picture: {
            name: "wind-chart",
            alt: "An old printed table of winds with three star shaped wind roses",
            caption: "A French table of winds and their names, 1784",
          },
        },
        {
          title: "Then the surge",
          text: ["A surge is a sudden rise. Anyone with a kite knows what to do with one."],
          picture: {
            name: "kites",
            alt: "Kites, one shaped like an octopus, flying in a blue sky",
            caption: "The Kannur kite festival, 2018",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "air",
      menu: "The shelves",
      on: "field",
      title: "A lot of it moves air",
      lead: "From the range the firm lists for itself. Ring to ask what is in stock today.",
      offers: [
        { name: "Oxygen machines" },
        { name: "Nebulisers" },
        { name: "CPAP and BiPAP" },
        { name: "Pulse oximeters" },
        { name: "Air beds" },
      ],
    },
    {
      as: "years",
      id: "years",
      menu: "The years",
      on: "paper",
      title: "Which way the wind turned",
      chapters: [
        {
          year: "1991",
          title: "The start",
          text: ["The year Justdial gives for the firm's beginning."],
        },
        {
          year: "2005",
          title: "A change of course",
          text: [
            "By the firm's own listing, it decided to hold back on selling pharmaceuticals and grow in surgical goods, instruments and equipment.",
          ],
        },
        {
          year: "2007",
          title: "More for home care",
          text: [
            "It widened its healthcare equipment, with special attention to older people and care homes. The same listing reports a silver jubilee since.",
          ],
        },
      ],
    },
    {
      as: "lit",
      id: "block",
      on: "deep",
      title: "Breezing through Victory City",
      text: "Jayanagar means just that. It was founded in 1948 and laid out in blocks, and this counter is in the ninth, where 26th Main meets 38th Cross.",
      picture: {
        name: "street",
        alt: "A tree lined street corner with a blue road sign",
        caption: "A corner of 15th Main and 38th Cross, Jayanagar",
      },
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Blow in any time you've rung",
      lead: "365/2, 26th Main, 38th Cross, Jayanagar 9th Block.",
      note: "Opening hours aren't on the map, so ring before you set out.",
    },
  ],
  ending: { as: "roof", line: "Breathe easy, it's here" },
  address: ["365/2, 26th Main, 38th Cross", "Jayanagar 9th Block, Bengaluru"],
  phone: { label: "080 2654 9919", href: "tel:+918026549919" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14406295101" },
    { label: "The firm on ExportersIndia", href: "https://www.exportersindia.com/pavan-surge/" },
    {
      label: "Justdial's listing",
      href: "https://www.justdial.com/Bangalore/Pavan-Surge-Jayanagar-9th-Block/080PXX80-XX80-111124123121-C7G2_BZDET",
    },
    {
      label: "Wiktionary on pavan",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AA%E0%A4%B5%E0%A4%A8",
    },
    {
      label: "Wikipedia on Jayanagar",
      href: "https://en.wikipedia.org/wiki/Jayanagar,_Bengaluru",
    },
  ],
};

export default story;
