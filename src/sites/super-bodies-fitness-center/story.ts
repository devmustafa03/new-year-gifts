import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "sill",
  name: ["Super Bodies", "Fitness"],
  town: "Shastri Nagar, Jodhpur",
  title: "Super Bodies Fitness Center, a gym in Shastri Nagar, Jodhpur",
  description:
    "A gym at D-112 Shastri Nagar, Jodhpur, open from five in the morning by its map listing, in a city that likes to get things done before the heat.",
  intro: "A gym at D-112 Shastri Nagar, Jodhpur, that starts at five in the morning.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now. By its map listing it opens {when} at {opens}.",
  },
  action: { label: "Call the gym", href: "tel:+919413610112" },
  places: [
    "Jodhpur and its rocky hills",
    "Inside the city",
    "Around Shastri Nagar",
    "The gym's block",
  ],
  sections: [
    {
      as: "sheets",
      id: "early",
      menu: "Five a.m.",
      title: "Up before the Sun City",
      lead: "Jodhpur is nicknamed the Sun City. The gym has arranged to meet the sun on its own terms.",
      chapters: [
        {
          title: "The head start",
          text: [
            "April, May and June routinely pass 40 °C here, and 20 May 2016 reached 48.8. Five in the morning is a very good idea.",
          ],
          picture: {
            name: "sunrise",
            alt: "A low sun in a hazy sky over the flat roofs of a city",
            caption: "Sunrise over Jodhpur",
          },
        },
        {
          title: "Two shifts",
          text: [
            "By its map listing the gym runs from five to noon, shuts for the early afternoon, and opens again from three until nine. Sundays are mornings only.",
          ],
          picture: {
            name: "clock-tower",
            alt: "A tall stone clock tower in an open market square under a blue sky",
            caption: "Ghanta Ghar, Jodhpur's clock tower",
          },
        },
        {
          title: "Heavy things on high",
          text: [
            "Mehrangarh, begun around 1459, stands about 122 m above the plain with old cannons on its ramparts. This city has long had a head for weight.",
          ],
          picture: {
            name: "cannon",
            alt: "A long iron cannon on a stone rampart high above a town",
            caption: "The Kilkila cannon on the roof of Mehrangarh",
          },
        },
      ],
    },
    {
      as: "beside",
      id: "clubs",
      menu: "The club",
      on: "deep",
      title: "Before the dumbbell",
      lead: "One of the older pieces of gym kit was swung here in India long before anyone sold memberships.",
      chapters: [
        {
          title: "The mudgar",
          text: [
            "A heavy wooden club, mentioned in the Arthashastra of the 4th century BCE. Club swinging is believed to have begun with soldiers in India and Persia.",
          ],
          picture: {
            name: "clubs",
            alt: "Two wooden exercise clubs crossed on a wooden floor",
            caption: "A pair of Indian clubs, made in Moscow",
          },
        },
        {
          title: "It went abroad",
          text: [
            "British colonists met the clubs in the 19th century and called them Indian clubs. By 1904 swinging them was an Olympic event.",
          ],
          picture: {
            name: "club-card",
            alt: "Printed card of a woman in a striped costume swinging a wooden club over her head",
            caption: "An American cigarette card of 1887",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "inside",
      menu: "Inside",
      on: "paper",
      title: "A gym with a deep end",
      lead: "Here since 1994 by its Justdial listing, which puts rather a lot under one address.",
      offers: [
        { name: "Swimming pool", detail: "The place where summer finally loses an argument." },
        { name: "CrossFit", detail: "On the Justdial list. The cannons are not part of it." },
        { name: "Aerobics and Zumba", detail: "For people who count better with music on." },
        { name: "Sauna", detail: "For anyone who finds May in Jodhpur too mild." },
        { name: "Ring to check", detail: "94136 10112. Ask what is running today, and when." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from D-112",
      lead: "Each arrow points the true way from the door. Medical college one side, stadium another.",
      stops: [
        "Dr Sampurnanand Medical College",
        ["Mathuradas Mathur Hospital", "M. D. M. Hospital"],
        ["Shastri Nagar Fire Station", "Fire station"],
        ["Barkatullah\nKhan\nStadium", "Barkatullah Khan Stadium"],
        ["ICAR - Central Arid Zone Research Institute", "Arid Zone Institute"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Set an early alarm",
      lead: "D-112, Shastri Nagar, Jodhpur.",
      note: "Hours from the map listing; other listings differ. Ring 94136 10112 before a first visit.",
    },
  ],
  ending: { as: "wall", line: "Same time tomorrow" },
  address: ["D-112 Shastri Nagar", "Jodhpur, Rajasthan 342003"],
  phone: { label: "94136 10112", href: "tel:+919413610112" },
  sources: [
    { label: "The gym's map listing", href: "https://www.openstreetmap.org/node/5104039222" },
    {
      label: "CityCrown listing",
      href: "https://citycrown.ai/in/jodhpur/gyms/super-bodies-fitness-center",
    },
    {
      label: "Justdial listing",
      href: "https://www.justdial.com/Jodhpur/Super-Bodies-Near-Pnt-Choraha-Shastri-Nagar/0291PX291-X291-130621170024-I8J9_BZDET",
    },
    { label: "Wikipedia on Jodhpur", href: "https://en.wikipedia.org/wiki/Jodhpur" },
    { label: "Wikipedia on Mehrangarh", href: "https://en.wikipedia.org/wiki/Mehrangarh_Fort" },
    { label: "Wikipedia on Indian clubs", href: "https://en.wikipedia.org/wiki/Indian_club" },
  ],
};

export default story;
