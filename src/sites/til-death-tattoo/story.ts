import type { Story } from "@/story/story";

const story: Story = {
  theme: "crypt",
  photos: "natural",
  opening: "panel",
  name: ["Til Death", "Tattoo"],
  town: "Johnson City, Tennessee",
  title: "Til Death Tattoo on East Market Street, Johnson City",
  description:
    "Til Death Tattoo, an artist-owned studio at 116 East Market Street in downtown Johnson City, Tennessee, with a promise for a name.",
  intro: "An artist-owned tattoo studio on East Market Street, Johnson City.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the studio", href: "tel:+14239007523" },
  places: [
    "Johnson City and its ridges",
    "Downtown Johnson City",
    "Around Market Street",
    "The studio's door",
  ],
  sections: [
    {
      as: "years",
      id: "vow",
      menu: "The name",
      on: "paper",
      title: "Half of a very old promise",
      lead: "Two words of the marriage vow are over the door. The rest of it had an edit.",
      chapters: [
        {
          year: "1549",
          title: "First it said depart",
          text: [
            "“Till death us depart,” said the 1549 English prayer book. Depart meant to separate, so death was doing the parting.",
          ],
          picture: {
            name: "prayer-book",
            alt: "The printed title page of the Book of Common Prayer",
            caption: "A prayer book title page, printed in 1762",
          },
        },
        {
          year: "1662",
          title: "Then it said do part",
          text: [
            "The word had drifted, so the book was changed. Proof that even a good line can use a touch up.",
          ],
        },
        {
          year: "1916",
          title: "The walls go up",
          text: [
            "116 East Market Street is a brick building from 1916. A survey of downtown once found it just a shell, under construction.",
          ],
        },
        {
          year: "2024",
          title: "Til Death moves in",
          text: [
            "The map dates the studio from June 2024. It is artist owned, so the boss can draw.",
          ],
        },
      ],
    },
    {
      as: "beside",
      id: "eagle",
      menu: "The eagle",
      on: "deep",
      title: "An eagle keeps the promise",
      lead: "The studio's owner is Official Artist to the Talon Ridge Raptor Institute. Til Death sponsors it.",
      chapters: [
        {
          title: "Drawn with mountains",
          text: [
            "The institute's promotional logo has a golden eagle and an Appalachian landscape. Golden eagles usually mate for life, which is very on brand.",
          ],
          picture: {
            name: "eagle",
            alt: "A golden eagle gliding with its wings spread against a blue sky",
            caption: "A golden eagle, Seedskadee wildlife refuge",
          },
        },
        {
          title: "People wear rings",
          text: [
            "Humans have tried metal for the same job. Rings come off. Ask about the other method on Market Street.",
          ],
          picture: {
            name: "ring",
            alt: "A gold ring with a raised oval face on a stand against a dark background",
            caption: "A Frankish wedding ring, Cluny museum, Paris",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "studio",
      on: "field",
      title: "Pick your witness",
      lead: "Every vow needs someone to sign it. Look at their work, then choose.",
      offers: [
        {
          name: "Six artists",
          detail: "By the shop's own link page. Each has a link of their own there.",
        },
        {
          name: "Write first",
          detail: "The studio says you can message any of its artists directly.",
        },
        { name: "Adults only", detail: "Listed as 18 and up. Vows need witnesses of age." },
        {
          name: "Tinsel and Tattoos",
          detail: "The shop's yearly Christmas gift drive for children, as WJHL reported it.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Nearby",
      on: "paper",
      title: "Before the ink, a walk",
      lead: "Every arrow points the true way from the studio door.",
      stops: [
        "Wallace Theatre",
        "Majestic Park",
        "Lady of the Fountain",
        "Dos Gatos Coffee Bar",
        "Johnson City Sign",
        "Johnson City Public Library",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Two late nights a week",
      lead: "Noon to eight Monday to Thursday, noon to ten Friday and Saturday.",
      note: "Call before a long drive: 423-900-7523.",
    },
  ],
  ending: {
    as: "picture",
    line: "I do",
    picture: {
      name: "market",
      alt: "A downtown street with parked cars, brick storefronts and hanging flower baskets",
      caption: "Market Street, looking west from Buffalo Street",
    },
  },
  address: ["116 East Market Street", "Johnson City, TN 37604"],
  phone: { label: "(423) 900-7523", href: "tel:+14239007523" },
  sources: [
    {
      label: "Downtown Johnson City's directory",
      href: "https://www.downtownjctn.com/business-directory/blog/til-death-tattoo",
    },
    { label: "The shop's link page", href: "https://linktr.ee/Tildeathtattoojcity" },
    {
      label: "Talon Ridge Raptor Institute",
      href: "https://www.talonridgeraptors.org/heathur-sawyer-official-artist",
    },
    {
      label: "WJHL on Tinsel and Tattoos",
      href: "https://www.wjhl.com/news/local/til-death-tattoo-shop-in-need-of-20-sponsors-for-christmas-childrens-program/",
    },
    { label: "Wikipedia on marriage vows", href: "https://en.wikipedia.org/wiki/Marriage_vows" },
    { label: "Wikipedia on the golden eagle", href: "https://en.wikipedia.org/wiki/Golden_eagle" },
    {
      label: "National Register nomination for downtown",
      href: "https://npgallery.nps.gov/GetAsset?assetID=fb2a7a9c-ebb5-4472-ae77-c12d58f6ab1d",
    },
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11445317851" },
  ],
};

export default story;
