import type { Story } from "@/story/story";

const story: Story = {
  theme: "spruce",
  photos: "natural",
  opening: "banner",
  name: ["Parul", "Pharmacy"],
  town: "Saket, Indore",
  title: "Parul Pharmacy, chemist in Saket, Indore",
  description:
    "A chemist at 347 Saket, Indore, listed as open day and night. Parul is also the sister in a Bengali tale who calls her brothers awake.",
  intro: "A chemist at 347 Saket in Indore.",
  light: { open: "Open now, and by its listing at every other hour too." },
  action: { label: "Call the pharmacy", href: "tel:+919907312655" },
  places: ["Indore and its fields", "The city's roads", "Around Saket", "The pharmacy's door"],
  sections: [
    {
      as: "beside",
      id: "tale",
      menu: "The tale",
      on: "paper",
      title: "Seven brothers and one Parul",
      lead: "An old Bengali tale has a sister of that name, and she is the one who is awake.",
      chapters: [
        {
          title: "Saat Bhai Champa",
          text: [
            "Seven brothers are turned into champa flowers. Their sister is Parul. The tale appears in Thakurmar Jhuli, a book of 1907 with an introduction by Tagore.",
          ],
          picture: {
            name: "champa",
            alt: "A row of long cream flower buds with green stalks on a pale surface",
            caption: "Champa buds",
          },
        },
        {
          title: "The call",
          text: [
            "“Seven Champa brothers, awake!” calls Parul, as one retelling on Otibeguni has it. They answer, “Why do you call, sister Parul?”",
            "Brothers can be like that. She still gets them up.",
          ],
        },
      ],
    },
    {
      as: "lit",
      id: "flower",
      menu: "The flower",
      on: "deep",
      title: "April for the flower",
      text: "Parul is also a tree. The Daily Star of Bangladesh says it starts blooming in early April. The pharmacy of that name does not wait for April.",
      picture: {
        name: "parul-buds",
        alt: "Frilled pale yellow flowers and dark buds hanging from thin stalks",
        caption: "Flowers of a Stereospermum, the parul's group of trees",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "No closing time on the list",
      lead: "The map listing gives it as open all day and all night, every day of the week.",
      picture: {
        name: "parul-painting",
        alt: "Black and white botanical drawing of leaves, trumpet flowers and a long seed pod",
        caption: "Stereospermum chelonoides, drawn by Govindoo, 1873",
      },
      offers: [
        {
          name: "Medicines",
          detail: "At the hours when the kitchen cupboard turns out to be empty.",
        },
        { name: "Your prescription", detail: "Bring the paper. It need not be daylight." },
        { name: "99073 12655", detail: "Ring and ask whether it is on the shelf." },
        { name: "The night", detail: "Listed along with the day. No need to call any brothers." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Who is near Parul",
      lead: "Each arrow points the true way from the door. The first stop is barely a step.",
      stops: [
        "Eureka Hospital",
        "Chai kappi",
        "Patrakar Colony Garden",
        "Saket Swimming Pool",
        "Patrakar Chouraha",
        "Saket Garden",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come by at any hour",
      lead: "347 Saket, Indore.",
      note: "Hours are as the map listing gives them. Ring on 99073 12655 before a long trip at night.",
    },
  ],
  ending: { as: "roof", line: "Parul is still awake" },
  address: ["347 Saket", "Indore, Madhya Pradesh 452001"],
  phone: { label: "99073 12655", href: "tel:+919907312655" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/6208995423" },
    {
      label: "Wikipedia on Saat Bhai Champa",
      href: "https://en.wikipedia.org/wiki/Saat_Bhai_Champa",
    },
    {
      label: "Otibeguni's retelling",
      href: "https://otibeguni.com/stories/seven-champa-brothers/",
    },
    {
      label: "Wikipedia on the parul tree",
      href: "https://en.wikipedia.org/wiki/Stereospermum_chelonoides",
    },
    {
      label: "The Daily Star on parul",
      href: "https://www.thedailystar.net/backpage/rare-parul-spotted-1268398",
    },
  ],
};

export default story;
