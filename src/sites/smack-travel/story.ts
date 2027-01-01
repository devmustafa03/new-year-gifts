import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "sill",
  name: ["Smack", "Travel"],
  town: "Connaught Place, New Delhi",
  title: "Smack Travel, travel agency on Outer Circle, New Delhi",
  description:
    "A travel agency at 33 Outer Circle, New Delhi. A smack is also a sailing boat, and some once carried passengers.",
  intro: "A travel agency at 33 Outer Circle, Connaught Place, New Delhi.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the agency", href: "tel:+919811581279" },
  places: [
    "Delhi from above",
    "Central New Delhi",
    "Around Connaught Place",
    "The agency on Outer Circle",
  ],
  sections: [
    {
      as: "beside",
      id: "boat",
      menu: "The boat",
      on: "paper",
      title: "A smack is also a boat",
      lead: "It may only be a name. It is still a good one for anybody in the business of going places.",
      chapters: [
        {
          title: "Out in all weathers",
          text: [
            "A smack was a sailing boat used for fishing off Britain and the Atlantic coast of America. The word seems to have come over from Dutch or Low German.",
          ],
          picture: {
            name: "running-in",
            alt: "Painting of a boat with reddish brown sails on a green choppy sea beside a wooden pier",
            caption: "A fishing smack running into Newhaven, by R. H. Nibbs",
          },
        },
        {
          title: "It took passengers too",
          text: [
            "In the early 1800s smacks ran to a timetable between Leith, Edinburgh's port, and London. The trip took about 50 hours, wind permitting. The coach took about five days.",
            "One boat could take up to 20 passengers. Early booking was presumably wise.",
          ],
          picture: {
            name: "leith",
            alt: "Painting of a sailing boat with pale sails passing a pier crowded with people",
            caption: "Leith harbour in 1822, by Thomas Buttersworth",
          },
        },
        {
          title: "And the odd lobster",
          text: [
            "Some smacks carried a tank with holes in it, so the sea washed through and the lobsters arrived alive. Nobody asked them for a window seat.",
          ],
          picture: {
            name: "welled",
            alt: "Line drawing of a boat's hull cut open to show a water tank in the middle",
            caption: "A welled smack, drawn in a fishing book of 1874",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "desk",
      menu: "The desk",
      on: "deep",
      title: "This Smack stays ashore",
      lead: "33 Outer Circle is a travel agency. No oars, no nets, no seasickness at the counter.",
      offers: [
        {
          name: "Travel, arranged",
          detail: "Say where and when. Asking is free of tides.",
        },
        {
          name: "Seven to seven",
          detail: "Listed as open from 7 in the morning to 7 in the evening.",
        },
        {
          name: "All seven days",
          detail: "Sundays included, by the same listing.",
        },
        {
          name: "One number to call",
          detail: "98115 81279. Quicker than a letter to Leith.",
        },
      ],
    },
    {
      as: "lit",
      id: "circle",
      title: "Moored on the Outer Circle",
      text: "Connaught Place went up between 1929 and 1933, two floors high behind a long run of columns. The outer ring is Delhi's idea of a harbour front: shops, food, hotels and plenty of coming and going.",
      picture: {
        name: "colonnade",
        alt: "A cream two storey building with columns and arched windows, trees and an auto rickshaw in front",
        caption: "Connaught Place, photographed in 2010",
      },
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Which way to everywhere",
      lead: "Every arrow points the true way from the door, and two of them point to railway lines.",
      stops: [
        ["Mumbai - Delhi Railway", "The Mumbai line"],
        ["Howrah - Delhi Railway", "The Howrah line"],
        ["PVR Plaza Cinema", "Plaza cinema"],
        "Minto Bridge",
        ["Rajiv Chowk", "Rajiv Chowk metro"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Visit",
      on: "deep",
      title: "When the gangway is down",
      lead: "33 Outer Circle, Connaught Place. Seven to seven by its listing.",
      note: "Coming a long way? Ring 98115 81279 first.",
    },
  ],
  ending: {
    as: "picture",
    line: "Fair winds from Outer Circle",
    picture: {
      name: "evening",
      alt: "Painting of small sailing boats resting on flat water under a pale cloudy sky",
      caption: "Fishing smacks offshore in the evening, by Abraham Hulk",
    },
  },
  address: ["33 Outer Circle, Connaught Place", "New Delhi 110001"],
  phone: { label: "98115 81279", href: "tel:+919811581279" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4869833821" },
    { label: "Wikipedia on smacks", href: "https://en.wikipedia.org/wiki/Smack_(ship)" },
    { label: "Wiktionary on smack", href: "https://en.wiktionary.org/wiki/smack" },
    {
      label: "Eric Graham's talk on the Leith smacks",
      href: "https://rotary-ribi.org/clubs/page.php?PgID=773877&ClubID=73",
    },
    {
      label: "Wikipedia on Connaught Place",
      href: "https://en.wikipedia.org/wiki/Connaught_Place,_New_Delhi",
    },
  ],
};

export default story;
