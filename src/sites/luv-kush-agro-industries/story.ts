import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "panel",
  name: ["Luv Kush", "Agro Industries"],
  town: "Mau Road, Tikamgarh",
  title: "Luv Kush Agro Industries, tractor trolleys in Tikamgarh",
  description:
    "A maker of tractor trolleys and farm equipment on the Mau road in Tikamgarh, with a name that comes as a pair.",
  intro: "A maker of tractor trolleys and farm equipment on the Mau road in Tikamgarh.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the workshop", href: "tel:+919131128684" },
  places: ["Tikamgarh and its tanks", "The town", "Around the Mau road", "The workshop's roof"],
  sections: [
    {
      as: "beside",
      id: "pairs",
      menu: "Pairs",
      on: "paper",
      title: "Some things come in pairs",
      lead: "Luv is seldom said without Kush. A tractor looks unfinished without its trolley.",
      chapters: [
        {
          title: "Luv and Kush",
          text: [
            "The twin sons of Rama and Sita, born at the hermitage of the sage Valmiki. Tradition says they learnt the Ramayana from him and recited it. Two voices, one story.",
          ],
          picture: {
            name: "lava-kusa",
            alt: "Watercolour of Lava and Kusha standing crowned, each carrying a bow, with hills behind",
            caption: "Lava and Kusha, a Company School watercolour, early 19th century",
          },
        },
        {
          title: "Pull and carry",
          text: [
            "Long before tractors, the pair in front was a pair of bullocks and the load rode behind on wheels. The arrangement has held up well. Only the front end changed.",
          ],
          picture: {
            name: "bullock-carriage",
            alt: "Painting of two bullocks pulling a domed carriage with red wheels",
            caption: "A bullock carriage, Patna School, 19th century",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "triangle",
      menu: "The town",
      on: "deep",
      title: "A town that was a triangle",
      text: "Tikamgarh used to be called Tehri, a triangle, after three hamlets. The capital came here from Orchha in the 1780s. For loading grain, a rectangle is still the better shape.",
      picture: {
        name: "orchha",
        alt: "The stone palaces of Orchha fort under a wide sky",
        caption: "Orchha Fort, the capital before this one",
      },
    },
    {
      as: "ledger",
      id: "work",
      menu: "The work",
      on: "paper",
      title: "It follows a tractor",
      lead: "The tractor gets the admiring looks. The thing behind it gets the grain home.",
      offers: [
        { name: "Tractor trolleys", detail: "The half of the pair that does the carrying." },
        { name: "Farm equipment", detail: "Made for a district where farming is the main work." },
        { name: "Nine to nine", detail: "Every day of the week, by the map listing." },
        { name: "One number", detail: "91311 28684. Say what has to be carried." },
      ],
      picture: {
        name: "wheat-field",
        alt: "A field of ripening wheat under a clear sky",
        caption: "A wheat field in India, the sort of load that wants a ride",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Where to haul it",
      lead: "Each arrow points the true way from the workshop.",
      stops: [
        ["Shyama Prasad Mukharjee New Bus Stand Tikamgarh", "New Bus Stand"],
        ["Tikamgarh", "Tikamgarh station"],
        ["Dhasan", "Dhasan river"],
        ["Jamni river", "Jamni river"],
        "Baldeogarh",
        "Khargapur",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Twelve hours, seven days",
      lead: "In front of Krishi Colony, on the Vaikunthi Mau road.",
      note: "These are the hours on the map listing. Ring before bringing the tractor: 91311 28684.",
    },
  ],
  ending: { as: "roof", line: "Better as a pair" },
  address: ["In front of Krishi Colony, Vaikunthi Mau Road", "Tikamgarh, Madhya Pradesh 472001"],
  phone: { label: "91311 28684", href: "tel:+919131128684" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/10583688474" },
    {
      label: "Justdial on the firm",
      href: "https://www.justdial.com/Tikamgarh/Luv-Kush-Agro-Industries-In-Front-Of-Krishi-Colony-Tikamgarh-City/9999P7683-7683-190604095009-B3X1_BZDET",
    },
    { label: "Wikipedia on Lava", href: "https://en.wikipedia.org/wiki/Lava_(Ramayana)" },
    { label: "Wikipedia on Tikamgarh", href: "https://en.wikipedia.org/wiki/Tikamgarh" },
    {
      label: "Wikipedia on the district",
      href: "https://en.wikipedia.org/wiki/Tikamgarh_district",
    },
  ],
};

export default story;
