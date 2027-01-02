import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "panel",
  name: ["Dafedar", "Tours & Travels"],
  town: "Gangavathi",
  title: "Dafedar Tours & Travels, travel agency in Gangavathi",
  description:
    "A travel agency on Anegundi Road, Gangavathi. Daffadar is also a cavalry rank, and Hampi, 14 km away, once sent for its horses.",
  intro: "A travel agency on Anegundi Road in Gangavathi, 14 kilometres from Hampi.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the agency", href: "tel:+919916154786" },
  places: [
    "Gangavathi and the Tungabhadra",
    "Gangavathi town",
    "Around Anegundi Road",
    "The agency's door",
  ],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "A name with three stripes",
      lead: "Daffadar is a cavalry rank, about a sergeant. Here it may simply be a family's name. The road suits it anyway.",
      chapters: [
        {
          title: "Horses by sea",
          text: [
            "The kings at Hampi sent for Persian horses. They landed at Cannanore on the coast, then walked for two weeks to reach the capital.",
            "A sea crossing and a fortnight on the road. Somebody had to arrange that.",
          ],
          picture: {
            name: "horses-in-stone",
            alt: "Long stone platform wall carved with rows of small panels showing animals and figures",
            caption: "Carvings on the great platform at Hampi",
          },
        },
        {
          title: "Rooms for elephants",
          text: [
            "Hampi also built stables for its elephants: eleven square rooms in a row, each with an arched door. Across the river, Anegundi's name means elephant gorge.",
          ],
          picture: {
            name: "stone-chariot",
            alt: "A carved stone shrine shaped like a chariot, with two wheels and two small stone elephants in front",
            caption: "The stone chariot at the Vitthala temple, Hampi",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "desk",
      menu: "The desk",
      on: "deep",
      title: "Tours, and also travels",
      lead: "The name says both. The telephone is where to ask which buses, cars or days.",
      offers: [
        { name: "Tours", detail: "Going somewhere to look at it. There is plenty nearby." },
        { name: "Travels", detail: "Going somewhere because you have to. Also respectable." },
        {
          name: "Six days a week",
          detail: "Monday to Saturday, ten in the morning to eight at night.",
        },
        { name: "One number", detail: "99161 54786. No horse required." },
      ],
    },
    {
      as: "lit",
      id: "river",
      on: "field",
      title: "Older than the famous one",
      text: "Anegundi, on the north bank of the Tungabhadra, is older than Hampi. The road outside the agency carries its name.",
      picture: {
        name: "river",
        alt: "Large grey boulders beside a river, with a rocky hill under a cloudy sky",
        caption: "The Tungabhadra at Hampi",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the counter",
      lead: "Each one points the true way from the door, starting with a hospital 31 metres off.",
      stops: [
        "Yashoda Hospital",
        "Karur Vysya Bank",
        ["Government Subdivision Hospital, Gangavathi", "Government Hospital"],
        "Srinivasa Medical Store",
        ["Sri Lakshmi Venkataramana Temple", "Venkataramana Temple"],
        "Junior College High School",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Fall in at Anegundi Road",
      lead: "Anegundi Road, Gangavathi. Closed on Sundays, by its listing.",
      note: "Listings differ on the road name, so ring 99161 54786 before setting out.",
    },
  ],
  ending: { as: "roof", line: "Dismissed. Safe road." },
  address: ["Anegundi Road", "Gangavathi, Karnataka 583227"],
  phone: { label: "99161 54786", href: "tel:+919916154786" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4590749789" },
    { label: "Wikipedia on the daffadar rank", href: "https://en.wikipedia.org/wiki/Daffadar" },
    {
      label: "Wikipedia on the Vijayanagara Empire",
      href: "https://en.wikipedia.org/wiki/Vijayanagara_Empire",
    },
    { label: "Wikipedia on Hampi", href: "https://en.wikipedia.org/wiki/Hampi" },
    { label: "Wikipedia on Gangavathi", href: "https://en.wikipedia.org/wiki/Gangavati" },
    { label: "Wikipedia on Anegundi", href: "https://en.wikipedia.org/wiki/Anegundi" },
  ],
};

export default story;
