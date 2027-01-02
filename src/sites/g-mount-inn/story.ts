import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "window",
  name: ["G Mount Inn"],
  town: "New Colony, Munnar",
  title: "G Mount Inn, New Colony, Munnar",
  description:
    "An inn in New Colony, Munnar, beside a road named as a shortcut to Top Station, where the hills once sent their tea.",
  intro: "An inn in New Colony, Munnar, beside the Top Station Shortcut Road.",
  action: { label: "Call the inn", href: "tel:+919400292344" },
  places: ["The high ranges of Idukki", "Munnar and its tea", "New Colony", "The inn's door"],
  sections: [
    {
      as: "years",
      id: "shortcut",
      menu: "The road",
      on: "deep",
      title: "A shortcut with a history",
      lead: "The road by the inn is named for Top Station. Getting Munnar's tea up there once took some invention.",
      chapters: [
        {
          year: "1902",
          title: "One rail and a bullock",
          text: [
            "A cart road was cut to Top Station and a monorail laid along it. A small wheel ran on the rail, a big one on the road kept the balance, and bullocks did the pulling.",
          ],
          picture: {
            name: "monorail",
            alt: "Old photograph of a woman in a hat riding a loaded monorail trolley with one large side wheel",
            caption: "Mrs. A.W. John on the monorail, about 1900",
          },
        },
        {
          year: "1908",
          title: "Steam takes over",
          text: [
            "A light railway replaced the monorail, on rails two feet apart, with small steam engines. The bullocks did not complain.",
          ],
        },
        {
          year: "1924",
          title: "The flood",
          text: [
            "The great flood of that year destroyed the line, and it was never rebuilt. The name Top Station stayed at the top.",
          ],
        },
      ],
    },
    {
      as: "beside",
      id: "hills",
      menu: "The hills",
      on: "paper",
      title: "Where the tea went next",
      lead: "Top Station was not where the tea stopped. It was where the tea learned to fly.",
      chapters: [
        {
          title: "Down by ropeway",
          text: [
            "From Top Station a ropeway took the tea chests five kilometres down to Kottagudi, known as Bottom Station. Carts carried them on to the railway.",
          ],
          picture: {
            name: "from-top-station",
            alt: "Rows of tea bushes and a dirt track, with forest and hazy blue mountains beyond",
            caption: "Tea hills seen from the Top Station area",
          },
        },
        {
          title: "Three rivers",
          text: [
            "Back where it started, the town's name means three rivers: the Muthirapuzha, the Nallathanni and the Kundali.",
          ],
          picture: {
            name: "new-houses",
            alt: "Brightly painted houses crowded on a hillside above tea bushes",
            caption: "Houses above the tea in Munnar",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "stay",
      menu: "The stay",
      on: "deep",
      title: "Your own top station",
      lead: "Somewhere to put your bags down, with no bullock required.",
      offers: [
        {
          name: "Budget rooms",
          detail: "The map listing calls them standard budget rooms.",
        },
        {
          name: "Free wireless internet",
          detail: "Marked on the map listing. Tea news travels faster now.",
        },
        {
          name: "New Colony",
          detail: "An address among the Munnar hills, by the Top Station Shortcut Road.",
        },
        {
          name: "A telephone",
          detail: "94002 92344. Ask about a room before the climb.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "field",
      title: "Shorter trips from the door",
      lead: "Each arrow points the true way, measured as the crow flies. Roads in the hills take longer.",
      stops: [
        "Munnar Local bus stand",
        ["Munnar Post Office", "Post office"],
        "Churchill Bridge",
        ["Munnar Daily Vegetable Market", "Vegetable market"],
        ["Munnar Botanical Garden", "Botanical Garden"],
        ["Munnar glass bridge", "Glass bridge"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "No ropeway needed",
      lead: "New Colony, Munnar 685612.",
      note: "Hill roads and map pins can disagree. Ring 94002 92344 for the best way up.",
    },
  ],
  ending: {
    as: "picture",
    line: "Take the shortcut",
    picture: {
      name: "town",
      alt: "A hill town of low buildings under forested slopes and a blue sky",
      caption: "Munnar town from the north east",
    },
  },
  address: ["New Colony", "Munnar, Kerala 685612"],
  phone: { label: "94002 92344", href: "tel:+919400292344" },
  sources: [
    { label: "The inn's map listing", href: "https://www.openstreetmap.org/way/1135626052" },
    {
      label: "Wikipedia on the Kundala Valley Railway",
      href: "https://en.wikipedia.org/wiki/Kundala_Valley_Railway",
    },
    { label: "Wikipedia on Munnar", href: "https://en.wikipedia.org/wiki/Munnar" },
  ],
};

export default story;
