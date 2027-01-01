import type { Story } from "@/story/story";

const story: Story = {
  theme: "tangerine",
  photos: "natural",
  opening: "panel",
  name: ["Roop", "Corner"],
  town: "Wada Road, Rajgurunagar",
  title: "Roop Corner, bags and purses on Wada Road in Rajgurunagar",
  description:
    "School bags, ladies' purses and seasonal goods on Wada Road, Rajgurunagar. Roop means shape, and even the rupee is named after it.",
  intro: "School bags and purses on Wada Road, Rajgurunagar.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Find it", href: "#visit" },
  places: ["The Bhima valley", "Rajgurunagar by the river", "Around Wada Road", "The corner"],
  sections: [
    {
      as: "lit",
      id: "shape",
      menu: "The name",
      on: "paper",
      title: "Roop means shape",
      text: "It means beauty too, unless it is simply somebody's name. And the word rupee grew from it: first shapely, then stamped, then a coin. So every purse has some roop in it.",
      picture: {
        name: "rupee",
        alt: "A silver coloured one rupee coin dated 1978, with an ear of grain on each side of the figure 1",
        caption: "One rupee, 1978",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The bags",
      on: "deep",
      title: "Things that give a day its shape",
      lead: "From the shop's own Facebook page.",
      offers: [
        {
          name: "School bags",
          detail: "Of every kind. A bag has no shape until the books go in.",
        },
        {
          name: "Ladies' purses",
          detail: "Room for the rupee, and for whatever else has been in there since spring.",
        },
        {
          name: "Seasonal goods",
          detail: "This one changes shape with the year. Come and see which it is.",
        },
      ],
      picture: {
        name: "pencil",
        alt: "A badly chewed orange pencil lying across a worn eraser",
        caption: "What turns up at the bottom of a school bag",
      },
    },
    {
      as: "beside",
      id: "river",
      menu: "The river",
      on: "paper",
      title: "The town has a river's shape too",
      lead: "Rajgurunagar sits on the Bhima, which has not travelled far when it gets here.",
      chapters: [
        {
          title: "It starts in this taluka",
          text: [
            "The Bhima rises near Bhimashankar, up in the hills of Khed taluka. Further on, at Pandharpur, people call it the Chandrabhaga.",
          ],
          picture: {
            name: "hills",
            alt: "A narrow stretch of water between green wooded hills under a white misty sky",
            caption: "Monsoon in the Bhimashankar Wildlife Sanctuary",
          },
        },
        {
          title: "Then it reaches town",
          text: [
            "The town was called Khed, and the taluka still is. The town now carries the name of Shivaram Rajguru, who was born here.",
          ],
          picture: {
            name: "bhima",
            alt: "A shallow river with sandbanks and green banks, seen over a low wall",
            caption: "The Bhima seen from Rajguru Wada",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from the corner",
      lead: "Each arrow points the true way from the door. The bus stand is a short walk, bag or no bag.",
      stops: [
        ["RAJGURUNAGAR ST STAND", "ST bus stand"],
        "Atharva Hospital",
        "Good Luck Lunch Home",
        ["Khed Police Station", "Police station"],
        ["Hutatma Rajguru Arts, Science & Commerce College", "Rajguru College"],
        "Mahatma Gandhi Vidhyalay PlayGround",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Visit",
      on: "deep",
      title: "Bring the empty bag",
      lead: "Wada Road, Rajgurunagar. In Marathi a wada is a big old house, and the road carries the word.",
      note: "These are the hours on the map: nine to nine, all seven days.",
    },
  ],
  ending: { as: "roof", line: "In good shape" },
  address: ["Wada Road", "Rajgurunagar, Maharashtra 410505"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/7632092390" },
    { label: "The shop's Facebook page", href: "https://www.facebook.com/roopcorner/" },
    {
      label: "Wiktionary on roop",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B0%E0%A5%82%E0%A4%AA",
    },
    { label: "Wikipedia on the rupee", href: "https://en.wikipedia.org/wiki/Rupee" },
    { label: "Wikipedia on Rajgurunagar", href: "https://en.wikipedia.org/wiki/Rajgurunagar" },
    { label: "Wikipedia on the Bhima", href: "https://en.wikipedia.org/wiki/Bhima_River" },
  ],
};

export default story;
