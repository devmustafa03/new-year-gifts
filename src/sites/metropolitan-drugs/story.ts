import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  opening: "banner",
  name: ["Metropolitan", "Drugs"],
  town: "East Harlem, New York",
  title: "Metropolitan Drugs, a pharmacy at 1873 2nd Avenue, New York",
  description:
    "A pharmacy at 1873 Second Avenue in East Harlem, where the trains once ran over the street and now run under it.",
  intro: "A pharmacy at 1873 Second Avenue, between 96th and 97th Streets.",
  light: {
    open: "Open until {until} by its listing, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}, by its listing.",
  },
  action: { label: "Call the pharmacy", href: "tel:+12124231110" },
  places: [
    "New York from far above",
    "Upper Manhattan",
    "Around East 96th Street",
    "The pharmacy's door",
  ],
  sections: [
    {
      as: "years",
      id: "trains",
      menu: "The trains",
      on: "deep",
      title: "The train moved downstairs",
      lead: "Second Avenue used to keep its trains overhead. Getting them back underneath took a while.",
      chapters: [
        {
          year: "1878",
          title: "Trains upstairs",
          text: [
            "The Second Avenue el opened, and the avenue got a roof of girders and ties. Downtown the same line ran along Allen Street, where sunlight arrived in pieces.",
          ],
          picture: {
            name: "allen-street",
            alt: "Black and white photograph of shopfronts and a sidewalk dappled with light beside an overhead railway",
            caption: "Allen Street beside the same line, by Berenice Abbott",
          },
        },
        {
          year: "1940",
          title: "Silence up here",
          text: [
            "Trains stopped running north of 57th Street, this block included. The rest of the line followed in 1942, and down it came, with a subway expected to replace it.",
          ],
          picture: {
            name: "coming-down",
            alt: "Black and white view from under a steel railway viaduct partly taken apart, over a wide avenue",
            caption: "Coming down on First Avenue at 13th Street, 1942",
          },
        },
        {
          year: "1972",
          title: "Digging, briefly",
          text: [
            "Ground was broken, with a stretch of tunnel between 99th and 105th Streets. In 1975 the money troubles of the city stopped the work and the tunnels were sealed.",
          ],
        },
        {
          year: "2017",
          title: "A train, at last",
          text: [
            "The 96th Street station opened on New Year's Day, with an entrance at the corner of 96th Street. It turned ten at New Year 2027.",
          ],
          picture: {
            name: "station",
            alt: "A bright subway platform with a black stairway enclosure covered in colored circles spelling Second Avenue",
            caption: "The 96th Street station before it opened, 2016",
          },
        },
      ],
    },
    {
      as: "then",
      id: "then",
      on: "paper",
      title: "When the noise was overhead",
      text: "This is the neighborhood on a map of 1897, with the el still running. Scroll and it turns into today.",
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "Meanwhile, at street level",
      lead: "No train to catch. The counter is at number 1873.",
      offers: [
        {
          name: "Prescriptions",
          detail: "The main line. No tunnel needs digging first.",
        },
        {
          name: "Compounding",
          detail: "Listed among its services. Ask about it before you count on it.",
        },
        {
          name: "Delivery",
          detail: "Also listed. Ring to hear how far it goes.",
        },
        {
          name: "A telephone",
          detail: "(212) 423-1110. It works on both sides of the turnstile.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Next stops, on foot",
      lead: "Each arrow points the true way from the door.",
      stops: [
        ["96th Street & 2nd Avenue at Southwest Corner", "Subway at 96th Street"],
        "Marx Brothers Playground",
        ["NYC Health + Hospitals/Metropolitan", "Metropolitan Hospital"],
        ["El Barrio’s Artspace PS109", "El Barrio's Artspace"],
        "Cherry Tree Park",
        "FDR Drive",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "The timetable",
      lead: "1873 Second Avenue. Weekdays and Saturday, by its map listing.",
      note: "Listings disagree about when Saturday ends. Ring (212) 423-1110 before a late visit.",
    },
  ],
  ending: { as: "roof", line: "This is your stop" },
  address: ["1873 2nd Avenue", "New York, NY 10029"],
  phone: { label: "(212) 423-1110", href: "tel:+12124231110" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/6206710771" },
    {
      label: "The federal provider registry",
      href: "https://npiregistry.cms.hhs.gov/api/?number=1629543921&version=2.1",
    },
    {
      label: "Healthgrades listing",
      href: "https://www.healthgrades.com/pharmacy/metropolitan-drugs-1-pfr2jr",
    },
    {
      label: "Wikipedia on the el",
      href: "https://en.wikipedia.org/wiki/IRT_Second_Avenue_Line",
    },
    {
      label: "Wikipedia on the subway",
      href: "https://en.wikipedia.org/wiki/Second_Avenue_Subway",
    },
    {
      label: "Wikipedia on the 96th Street station",
      href: "https://en.wikipedia.org/wiki/96th_Street_station_(Second_Avenue_Subway)",
    },
  ],
};

export default story;
