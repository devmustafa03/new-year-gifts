import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "panel",
  name: ["Gurbax", "Dhaba"],
  town: "Sector 22, Chandigarh",
  title: "Gurbax Dhaba, Dakshin Marg, Sector 22 Chandigarh",
  description:
    "A vegetarian dhaba on Dakshin Marg in Sector 22-D, Chandigarh, where a city of straight lines meets round bread.",
  intro: "A vegetarian dhaba in Sector 22-D, Chandigarh.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call the dhaba", href: "tel:+919888869714" },
  places: [
    "Chandigarh below the hills",
    "The grid of sectors",
    "Around Dakshin Marg",
    "The dhaba's roof",
  ],
  sections: [
    {
      as: "years",
      id: "grid",
      menu: "The grid",
      on: "paper",
      title: "Round bread in a square city",
      lead: "Chandigarh was drawn before it was built. The parathas were never asked to follow the drawing.",
      chapters: [
        {
          year: "1950",
          title: "A team is hired",
          text: [
            "Le Corbusier, Maxwell Fry, Jane Drew and Pierre Jeanneret were signed up to build a new capital. An earlier plan had curving streets.",
          ],
        },
        {
          year: "1951",
          title: "Out come the rulers",
          text: [
            "Le Corbusier arrived, and the curves gave way to a grid of sectors. Round shapes would have to come from somewhere else.",
          ],
          picture: {
            name: "plan-1953",
            alt: "A printed map headed Plan of New Capital Punjab, with a grid of blocks crossed by red roads",
            caption: "A plan of the new capital, shown at the British Library",
          },
        },
        {
          year: "1953",
          title: "The city opens",
          text: [
            "President Rajendra Prasad inaugurated it that October. Sector 22 had been put first in the queue.",
          ],
          picture: {
            name: "assembly",
            alt: "A long concrete building with a deep curved roof on a row of tall piers",
            caption: "The Palace of Assembly, built later in the Capitol Complex",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "deep",
      title: "Home food, on a main road",
      lead: "Local Samosa likened the cooking here to ghar ka khaana. All of it is vegetarian.",
      offers: [
        { name: "Dal makhani", detail: "Slow food, in no hurry to follow a straight line." },
        { name: "Malai kofta", detail: "Round by design. No architect was consulted." },
        { name: "Lassi", detail: "Local Samosa calls it “all-time famous”. That is a long time." },
        { name: "Parathas", detail: "A breakfast matter, by the reviews." },
      ],
      picture: {
        name: "wheat",
        alt: "Rows of young green wheat running to a line of bare trees under a white sky",
        caption: "Young wheat in Punjab, where the round things begin",
      },
    },
    {
      as: "lit",
      id: "hand",
      on: "paper",
      title: "The city holds out a hand",
      text: "Chandigarh's emblem is an open hand, “the hand to give and the hand to take”. It turns with the wind. Across a dhaba counter the arrangement is much the same, with lunch in it.",
      picture: {
        name: "open-hand",
        alt: "A tall dark metal sculpture of an open hand, shaped also like a bird, against a pale sky",
        caption: "The Open Hand, Capitol Complex, Sector 1",
      },
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "deep",
      title: "Sector 22 was Chandigarh",
      lead: "For a while, says The Tribune, the name of this sector and of the city meant one place.",
      stops: [
        ["Mandir, Sector 22-C", "Sector 22-C Mandir"],
        "Moonlight Park",
        "Gurudwara Sahib",
        "Shastri Market",
        "Kiran Cinema",
        ["Civil Hospital-Sector 22", "Civil Hospital"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Take a seat at 3025",
      lead: "Dakshin Marg, Sector 22-D, opposite Kisan Bhawan.",
      note: "Another listing shows a break from 4 to 7 in the afternoon. Ring 98888 69714 first.",
    },
  ],
  ending: { as: "roof", line: "Come round to 22" },
  address: ["Booth 3025-D, Dakshin Marg", "Sector 22-D, Chandigarh 160022"],
  phone: { label: "98888 69714", href: "tel:+919888869714" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4656651496" },
    {
      label: "Local Samosa on the city's dhabas",
      href: "https://www.localsamosa.com/2020/01/15/dhabas-in-chandigarh/",
    },
    {
      label: "Restaurant Guru listing",
      href: "https://restaurant-guru.in/Gurbax-Dhaba-Chandigarh",
    },
    { label: "Wikipedia on Chandigarh", href: "https://en.wikipedia.org/wiki/Chandigarh" },
    {
      label: "The Tribune on Sector 22",
      href: "https://www.tribuneindia.com/news/features/the-hole-story-of-chandigarh-10101",
    },
    {
      label: "Wikipedia on the Open Hand",
      href: "https://en.wikipedia.org/wiki/Open_Hand_Monument",
    },
  ],
};

export default story;
