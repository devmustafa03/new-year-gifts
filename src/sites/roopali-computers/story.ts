import type { Story } from "@/story/story";

const story: Story = {
  theme: "slate",
  photos: "natural",
  opening: "banner",
  name: ["Roopali", "Computers"],
  town: "Kila Road, Meerut",
  title: "Roopali Computers, internet café on Kila Road, Meerut",
  description:
    "An internet café on Kila Road in Meerut. Kila means fort, and this page follows the road to find out which one.",
  intro: "A computer centre and internet café on Kila Road in Meerut.",
  action: { label: "Call the centre", href: "tel:+919359557549" },
  places: ["Meerut and its fields", "The city of Meerut", "Around Kila Road", "The centre's door"],
  sections: [
    {
      as: "beside",
      id: "fort",
      menu: "The fort",
      on: "paper",
      title: "This road ends in a fort",
      lead: "Kila means fort. Longer addresses give the road its full name, Kila Parikshitgarh Road.",
      chapters: [
        {
          title: "Twenty kilometres east",
          text: [
            "Parikshitgarh means Parikshit's fort. Parikshit was Arjun's grandson, and one legend says he built it.",
          ],
          picture: {
            name: "parikshit",
            alt: "Painting of a haloed figure on a red seat speaking to two rows of seated sages",
            caption: "Shuka speaking to Parikshit and the sages, Kishangarh school",
          },
        },
        {
          title: "A later life",
          text: [
            "Raja Nain Singh restored the fort in the eighteenth century. It was later taken down to serve as a police station, which is a change of career.",
          ],
        },
      ],
    },
    {
      as: "row",
      id: "road",
      menu: "The road",
      on: "deep",
      title: "The first stop is Abdullapur",
      lead: "Set off east and the road soon reaches Abdullapur, with old brickwork to show for itself.",
      stops: [
        {
          picture: {
            name: "shakir-mahal",
            alt: "Black and white view of an old building with scalloped arches and a stone balustrade above",
          },
          name: "Shakir Mahal",
          away: "Abdullapur",
        },
        {
          picture: {
            name: "pond-track",
            alt: "A dirt track between trees and a lone brick pillar, leading into an open hollow",
          },
          name: "Ruins among the trees",
          away: "Abdullapur",
        },
        {
          picture: {
            name: "baradari",
            alt: "Black and white view of a long old brick building with arches and a tall mobile mast behind",
          },
          name: "The 52 Dari",
          away: "About 3 km east",
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Nearer than any fort",
      lead: "What the listings say is behind the door at 28/2.",
      offers: [
        { name: "Internet café", detail: "For the errand that has to be done online." },
        {
          name: "Computer training",
          detail: "Listed among the institutes. Bring your own patience.",
        },
        { name: "93595 57549", detail: "Ring before coming. No horse required." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Errands this side of the fort",
      lead: "Each arrow points the true way from the door. None of them needs an army.",
      stops: [
        "Ravi Medical Store",
        "Rose Academy",
        "DTDC",
        "St. Xavier School",
        "Mani Deep Inter College",
        ["Sir Chhotu Ram Institute of Engineering & Technology", "Chhotu Ram Institute"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Stop before the fort",
      lead: "28/2 Kila Road, Meerut.",
      note: "No hours are listed, so ring 93595 57549 first.",
    },
  ],
  ending: { as: "roof", line: "Your stop on Fort Road" },
  address: ["28/2 Kila Road", "Meerut, Uttar Pradesh 250001"],
  phone: { label: "93595 57549", href: "tel:+919359557549" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11518521997" },
    {
      label: "Justdial's list of computer classes",
      href: "https://www.justdial.com/Meerut/Computer-Training-Institutes/nct-10124277/page-12",
    },
    { label: "Wikipedia on the word qila", href: "https://en.wikipedia.org/wiki/Qila" },
    { label: "Kila Road on the map", href: "https://www.openstreetmap.org/way/1229645003" },
    { label: "Petrol pumps on the road", href: "https://rasutrip.com/petrol-pumps/meerut" },
    { label: "Wikipedia on Parikshitgarh", href: "https://en.wikipedia.org/wiki/Parikshitgarh" },
  ],
};

export default story;
