import type { Story } from "@/story/story";

const story: Story = {
  theme: "walnut",
  photos: "natural",
  opening: "panel",
  name: ["MV", "Footwear"],
  town: "Althan, Surat",
  title: "MV Footwear, shoes at Atlanta Shopping Mall, Surat",
  description:
    "A footwear shop at G-66, Atlanta Shopping Mall, Surat, on a page about how shoes learned left from right.",
  intro: "A footwear shop at G-66, Atlanta Shopping Mall, Althan, Surat.",
  light: {
    open: "Open until {until} by its listing, {left} from now.",
    closed: "Shut just now. By its listing it opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919887400013" },
  places: ["Surat and the Tapi", "The south of the city", "Around the mall", "The shop's block"],
  sections: [
    {
      as: "beside",
      id: "straights",
      menu: "Left, right",
      on: "paper",
      title: "Once there was no left shoe",
      lead: "Nor a right one. Before 1800, both feet were often handed the same shape and told to get on.",
      chapters: [
        {
          title: "Straights",
          text: [
            "Roman soldiers had marched in lefts and rights. Later on, until around 1800, many shoes were made alike for both feet. They are now called straights.",
            "The feet did the rest of the shoemaking, over several uncomfortable weeks, one imagines.",
          ],
          picture: {
            name: "red-shoes",
            alt: "A pair of small red leather shoes with flat heels and wide straps",
            caption: "European shoes of the late 1700s, now in a New York museum",
          },
        },
        {
          title: "One block for two",
          text: [
            "A shoe is shaped on a form called a last. One straight last served either foot.",
            "Since the early 1800s, lasts have usually come in pairs. Toes have not complained since, or not about that.",
          ],
          picture: {
            name: "lasts",
            alt: "Four wooden foot shapes with iron handles laid in a row on cloth",
            caption: "A shoemaker's wooden forms, from Philadelphia",
          },
        },
        {
          title: "Telling them apart",
          text: [
            "By the end of that century a fine pair could be laced, beaded and in no doubt which was which.",
          ],
          picture: {
            name: "satin-oxfords",
            alt: "Two pointed cream satin lace-up shoes with gold beading and curved heels",
            caption: "Wedding shoes from the United States, about 1890",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "shop",
      menu: "The shop",
      on: "deep",
      title: "Today they come in pairs",
      lead: "Listed for formal shoes, at G-66 in Atlanta Shopping Mall.",
      offers: [
        {
          name: "Formal shoes",
          detail: "For the days that expect you to look as if you meant it.",
        },
        { name: "One for the left", detail: "A fairly recent luxury. Enjoy it." },
        { name: "One for the right", detail: "Included, as is now the custom." },
        { name: "Cash, card or phone", detail: "Google Pay, Paytm and PhonePe are listed too." },
      ],
    },
    {
      as: "lit",
      id: "lunch",
      on: "paper",
      title: "Even shoemakers stop for lunch",
      text: "This one has put the work down to eat, with a small assistant on the floor. The shop, by its listing, carries on from nine to nine.",
      picture: {
        name: "shoemaker-israels",
        alt: "Painting of a man in a cap eating at a table, a small child sitting on the floor",
        caption: "The Shoemaker, by the Dutch painter Jozef Israëls",
      },
    },
    {
      as: "signpost",
      id: "around",
      on: "field",
      title: "Somewhere to walk them",
      lead: "New shoes want an outing. Each arrow points the true way from the mall.",
      stops: [
        "McDonald's",
        ["Siddharaj Jaysinh Solanki Garden", "Solanki Garden"],
        "Greenlife Garden",
        ["Joshi Eye Hospital and Psychiatric Clinic", "Joshi Eye Hospital"],
        ["SMC Swimming Pool", "SMC swimming pool"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "ground",
      title: "Best foot to G-66",
      lead: "Atlanta Shopping Mall, Althan, Surat 395017.",
      note: "Listed as open 9:00 to 21:00, every day. Ring first on 98874 00013.",
    },
  ],
  ending: {
    as: "picture",
    line: "Start on the right foot",
    picture: {
      name: "cobbler-tile",
      alt: "Painted tile numbered 34 of a man in a hat working on a shoe at a low bench",
      caption: "A shoemaker on a Catalan tile",
    },
  },
  address: ["G-66, Atlanta Shopping Mall, Althan", "Surat, Gujarat 395017"],
  phone: { label: "98874 00013", href: "tel:+919887400013" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/10736296357" },
    {
      label: "Magicpin's listing",
      href: "https://magicpin.in/Surat/Pandesara/Fashion/Mv-Footwear/store/725335",
    },
    { label: "Wikipedia on shoes", href: "https://en.wikipedia.org/wiki/Shoe" },
    { label: "Wikipedia on the shoe last", href: "https://en.wikipedia.org/wiki/Shoe_last" },
  ],
};

export default story;
