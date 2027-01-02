import type { Story } from "@/story/story";

const story: Story = {
  theme: "mustard",
  photos: "natural",
  opening: "sill",
  name: ["Spring Street", "Sandwich Co."],
  town: "Johnson City, Tennessee",
  title: "Spring Street Sandwich Company, a deli and bar in an old bank",
  description:
    "Spring Street Sandwich Company, a deli and bar in a historic bank building on the corner of Spring Street in downtown Johnson City, Tennessee.",
  intro: "A deli and bar in an old bank building in downtown Johnson City.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the sandwich shop", href: "tel:+14232628335" },
  places: [
    "Johnson City and its ridges",
    "Downtown Johnson City",
    "Around the rail lines",
    "The corner at Spring Street",
  ],
  sections: [
    {
      as: "years",
      id: "bank",
      menu: "The bank",
      on: "paper",
      title: "The sandwiches are in the bank",
      lead: "The corner of Main and Spring has handled money and medicine. Lunch was a good next move.",
      chapters: [
        {
          year: "1856",
          title: "First, a water tank",
          text: [
            "Henry Johnson put up a store, depot and post office where the railroad was to run. The place was called Johnson's Tank, for the water it gave the steam engines.",
          ],
          picture: {
            name: "panorama",
            alt: "A wide old black and white view of a town among low hills",
            caption: "Johnson City, 1910",
          },
        },
        {
          year: "Next",
          title: "A bank in stone",
          text: [
            "The Tennessee National Bank put up its building here, with two-story Doric pilasters, columns set flat against the wall. Banks liked to look as if they were staying.",
          ],
        },
        {
          year: "Later",
          title: "Then a drugstore",
          text: [
            "The bank building became the Jones-Vance Drug Store, which stayed on East Main Street until 1960.",
          ],
        },
        {
          year: "2022",
          title: "Then lunch",
          text: [
            "Spring Street Sandwich Company opened late in the year. The downtown association says details from the banking days are still there to see.",
          ],
          picture: {
            name: "main-street",
            alt: "A railroad crossing signal and brick buildings along a downtown street under a blue sky",
            caption: "Looking east down Main Street, 2008",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "Deposits go between bread",
      lead: "What the general manager told WJHL when the shop opened. Ask what is on today.",
      offers: [
        { name: "Subs", detail: "The simplest account to open." },
        { name: "Bruschetta and hummus", detail: "Made in the shop, the manager said." },
        { name: "Chicken salad", detail: "Also made in house. No teller required." },
        {
          name: "Sauces and toppings",
          detail: "A lot of them come out of the shop's own kitchen.",
        },
        { name: "Boar's Head", detail: "For the meats and such that aren't made here." },
        { name: "Cocktails", detail: "Bankers' hours were never like this." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Nearby",
      on: "paper",
      title: "Change for a walk",
      lead: "Every arrow points the true way from the bank's door.",
      stops: [
        "Lady of the Fountain",
        "Spring Street Park",
        "Wallace Theatre",
        "Majestic Park",
        "Johnson City Sign",
        "Founders Park",
        "Johnson City Public Library",
      ],
    },
    {
      as: "then",
      id: "then",
      on: "ground",
      title: "Downtown in 1935",
      lead: "The rail lines run right past the blocks where the bank stood.",
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Longer than bankers' hours",
      lead: "Listed as 11 in the morning to 1 at night, every day of the week.",
      note: "The shop's Instagram says 18 and up after 9 PM.",
    },
  ],
  ending: {
    as: "picture",
    line: "Worth the deposit",
    picture: {
      name: "greetings",
      alt: "A postcard reading Greetings from Johnson City, Tenn., with small scenes inside the large letters",
      caption: "A large letter postcard of Johnson City",
    },
  },
  address: ["100 Spring Street", "Johnson City, TN 37604"],
  phone: { label: "(423) 262-8335", href: "tel:+14232628335" },
  sources: [
    {
      label: "Downtown Johnson City's directory",
      href: "https://www.downtownjctn.com/business-directory/blog/spring-street-sandwich-company",
    },
    {
      label: "WJHL on the opening",
      href: "https://www.wjhl.com/news/local/first-at-four/new-to-town-spring-street-sandwich-company-in-johnson-city/",
    },
    {
      label: "National Register nomination for downtown",
      href: "https://npgallery.nps.gov/GetAsset?assetID=fb2a7a9c-ebb5-4472-ae77-c12d58f6ab1d",
    },
    {
      label: "A photo of the bank on the corner",
      href: "https://www.flickr.com/photos/bamaboy1941/33324388090",
    },
    {
      label: "Yesteryear on Jones-Vance Drug",
      href: "https://bcyesteryear.com/jones-vance-drug-company-was-a-credit-to-the-city-and-the-proprietors/",
    },
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11280279918" },
  ],
};

export default story;
