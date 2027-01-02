import type { Story } from "@/story/story";

const story: Story = {
  theme: "tangerine",
  photos: "natural",
  opening: "window",
  name: ["Motor Finance", "Corporation"],
  town: "Pudupet, Chennai",
  title: "Motor Finance Corporation on Adithanar Road, Chennai",
  description:
    "A motor finance firm at 55 Adithanar Road, by Pudupet, where Chennai sells car parts and this office's trade is the whole vehicle.",
  intro: "A motor finance firm at 55 Adithanar Road, Pudupet, Chennai.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the office", href: "tel:+914428521868" },
  places: ["Chennai and the sea", "The bends of the Cooum", "Around Pudupet", "The office door"],
  sections: [
    {
      as: "beside",
      id: "parts",
      menu: "Parts",
      on: "paper",
      title: "Pudupet takes cars to pieces",
      lead: "This quarter is known for spare parts and old vehicles. It all began with new cars.",
      chapters: [
        {
          title: "First, showrooms",
          text: [
            "From about 1903, Addisons and other firms opened car showrooms along Mount Road. It was the city's first district for buying a car.",
          ],
          picture: {
            name: "mount-road",
            alt: "Old postcard of a broad road beside a long domed building, with trees further off",
            caption: "Mount Road, Madras, on an old postcard",
          },
        },
        {
          title: "Then, spares",
          text: [
            "Where cars are sold, parts follow. The historian Sriram V traces Pudupet's parts trade back to those showrooms.",
          ],
          picture: {
            name: "gears",
            alt: "Large rusty toothed gear wheels meshed together",
            caption: "Gears of an old rock crusher at Amberley, England",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "whole",
      on: "deep",
      title: "Number 55 deals in whole ones",
      text: "A car can leave Pudupet a part at a time. Motor finance works the other way round: the whole vehicle first, and the money in pieces after.",
      picture: {
        name: "ambassador",
        alt: "A white Ambassador car parked in a narrow lane between painted houses",
        caption: "An Ambassador, all in one piece",
      },
    },
    {
      as: "ledger",
      id: "office",
      menu: "The office",
      on: "paper",
      title: "Worth knowing before you come",
      offers: [
        { name: "Motor finance", detail: "It is in the name, so nobody need ask twice." },
        { name: "All seven days", detail: "Listed from 10:00 to 18:30, Sundays included." },
        {
          name: "Ground floor",
          detail: "Akshaya Plaza, opposite Egmore Court, by a trade listing.",
        },
        { name: "One telephone", detail: "044 2852 1868. Ring first and ask what to bring." },
      ],
    },
    {
      as: "years",
      id: "road",
      menu: "The road",
      on: "deep",
      title: "One road, two names",
      lead: "If someone sends you to Harris Road, you are in the right place.",
      chapters: [
        {
          year: "Then",
          title: "Harris Road",
          text: ["The old name still turns up in listings, this firm's among them."],
        },
        {
          year: "Now",
          title: "Adithanar Road",
          text: [
            "The road is named for S. P. Adithanar, who founded the Tamil daily Dina Thanthi in 1942. The map shows a statue of him 152 metres from the door.",
          ],
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Find your bearings from No. 55",
      lead: "Each arrow points the true way from the door.",
      stops: [
        ['Si. Balasubramania Athithan "Adithanar"', "Adithanar statue"],
        ["Chief Metropolitan Magistrate Court", "Magistrate Court"],
        ["Tamilnadu Police Museum", "Police Museum"],
        "Mayor Radhakrishnan Stadium",
        "Albert Theatres",
        ["Chennai Egmore", "Egmore station"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Drive over any day",
      lead: "55 Adithanar Road, Pudupet.",
      note: "Hours are as the map lists them. On a holiday, ring 044 2852 1868 first.",
    },
  ],
  ending: {
    as: "picture",
    line: "All in one piece",
    picture: {
      name: "egmore-station",
      alt: "The red and white front of Chennai Egmore railway station with its domes",
      caption: "Chennai Egmore station",
    },
  },
  address: ["55 Adithanar Road", "Pudupet, Chennai 600002"],
  phone: { label: "044 2852 1868", href: "tel:+914428521868" },
  sources: [
    { label: "The office's map listing", href: "https://www.openstreetmap.org/node/4324801889" },
    {
      label: "Justdial's listing",
      href: "https://www.justdial.com/Chennai/Motor-Finance-Corporation-Opposite-Egmore-Court-Pudupet/044P4812983_BZDET",
    },
    { label: "Wikipedia on Pudupet", href: "https://en.wikipedia.org/wiki/Pudupet_(Chennai)" },
    {
      label: "Sriram V on Chennai 600002",
      href: "https://sriramv.com/2022/08/02/chennai-600002-madrasday/",
    },
    {
      label: "Wikipedia on renamed places",
      href: "https://en.wikipedia.org/wiki/List_of_renamed_public_places_in_Tamil_Nadu",
    },
    {
      label: "Wikipedia on S. P. Adithanar",
      href: "https://en.wikipedia.org/wiki/S._P._Adithanar",
    },
  ],
};

export default story;
