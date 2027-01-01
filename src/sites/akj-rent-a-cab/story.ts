import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "banner",
  name: ["AKJ", "Rent A Cab"],
  town: "Africa Avenue, New Delhi",
  title: "AKJ Rent A Cab, car hire on Africa Avenue",
  description:
    "A car hire company by Africa Avenue at Bhikaji Cama Place, New Delhi, with the road distances from its door to places worth the drive.",
  intro: "A car hire company at Bhikaji Cama Place, by Africa Avenue in New Delhi.",
  action: { label: "Call for a car", href: "tel:+911126190211" },
  places: ["Delhi and the Yamuna", "South Delhi", "Around Africa Avenue", "Where the drive starts"],
  sections: [
    {
      as: "years",
      id: "distance",
      menu: "Distances",
      on: "paper",
      title: "Count from Africa Avenue",
      lead: "The avenue borrows a continent's name. These trips are shorter than that, and counted by road from the door.",
      chapters: [
        {
          year: "7",
          title: "Qutub Minar",
          text: ["Seven kilometres. Barely time to argue about the music."],
          picture: {
            name: "qutub",
            alt: "A tall tapering stone tower lit gold against a cloudy evening sky, with a small dome beside it",
            caption: "The Qutub Minar at dusk",
          },
        },
        {
          year: "7.5",
          title: "India Gate",
          text: ["Seven and a half, for the arch every visitor asks about."],
          picture: {
            name: "india-gate",
            alt: "A great sandstone arch seen from below against white clouds",
            caption: "India Gate, New Delhi",
          },
        },
        {
          year: "15",
          title: "Airport, Terminal 3",
          text: ["Fifteen kilometres. Leave more time than the number suggests."],
        },
        {
          year: "206",
          title: "Taj Mahal",
          text: [
            "Agra. Far enough for breakfast on the way, near enough to talk about it at supper.",
          ],
          picture: {
            name: "taj",
            alt: "The white domed Taj Mahal seen through a dark pointed archway, with a figure in silhouette",
            caption: "The Taj Mahal from an archway, Agra",
          },
        },
        {
          year: "269",
          title: "Hawa Mahal",
          text: [
            "Jaipur's palace of many windows. Your own car window will have to do until then.",
          ],
          picture: {
            name: "hawa",
            alt: "Rows of small carved bay windows on a pink palace front",
            caption: "Hawa Mahal, Jaipur",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "halfway",
      on: "deep",
      title: "Halfway is a place too",
      text: "On the road to Jaipur, about 129 kilometres out, stands Neemrana. Its fort was begun in 1464 and now takes overnight guests.",
      picture: {
        name: "neemrana",
        alt: "A stepped stone fort palace on a hillside above a wide green plain",
        caption: "Neemrana Fort Palace, Rajasthan",
      },
    },
    {
      as: "ledger",
      id: "cars",
      menu: "The cars",
      on: "paper",
      title: "Pick your kind of drive",
      lead: "As the directories list it.",
      offers: [
        { name: "Local hire", detail: "For a day that has five errands in it." },
        { name: "Outstation trips", detail: "For the larger numbers further up this page." },
        { name: "Monthly hire", detail: "When one day is nowhere near enough." },
        { name: "Self drive", detail: "Your hands, your playlist." },
        { name: "Luxury cars", detail: "A Mercedes is among those listed." },
        { name: "Tempo Travellers", detail: "For the family that will not split up." },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Kilometre zero",
      lead: "UG-8, Ansal Chamber 1, Bhikaji Cama Place, near the Hyatt.",
      note: "One directory lists Monday to Saturday, 9:30 to 6. Ring before setting out.",
    },
  ],
  ending: { as: "roof", line: "Your drive starts here" },
  address: ["UG-8, Ansal Chamber 1", "Bhikaji Cama Place, Africa Avenue", "New Delhi 110066"],
  phone: { label: "011 2619 0211", href: "tel:+911126190211" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14481284640" },
    {
      label: "Sulekha's listing",
      href: "https://www.sulekha.com/akj-rent-a-cab-pvt-ltd-bhikaji-cama-place-delhi-contact-address",
    },
    {
      label: "Weddingplz on luxury cars",
      href: "https://www.weddingplz.com/delhi-ncr/luxury-cars-on-rent",
    },
    { label: "Road distances by OSRM", href: "https://project-osrm.org/" },
    { label: "Wikipedia on Neemrana", href: "https://en.wikipedia.org/wiki/Neemrana" },
    {
      label: "Neemrana Fort Palace on itself",
      href: "https://www.neemranahotels.com/fort-palace-neemrana/history/about-us.html",
    },
  ],
};

export default story;
