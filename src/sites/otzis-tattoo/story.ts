import type { Story } from "@/story/story";

const story: Story = {
  theme: "slate",
  photos: "natural",
  opening: "banner",
  name: ["Otzi's", "Tattoo Studio"],
  town: "Kalamassery, Kochi",
  title: "Otzi's Tattoo Studio on HMT Road, Kalamassery",
  description:
    "A tattoo studio opposite the Government ITI in Kalamassery, sharing a name with the man who has the oldest tattoos known on anyone.",
  intro: "A tattoo studio on HMT Road in Kalamassery, opposite the Government ITI.",
  action: { label: "Call the studio", href: "tel:+919995142619" },
  places: ["Kochi and its rivers", "Kalamassery", "Around HMT Road", "The studio's door"],
  sections: [
    {
      as: "years",
      id: "iceman",
      menu: "The name",
      on: "paper",
      title: "Sixty-one tattoos, kept on ice",
      lead: "The studio shares its name with Ötzi the Iceman, the earliest person known to have had tattoos.",
      chapters: [
        {
          year: "3230",
          title: "BC, that is",
          text: [
            "Around then a man of about 45 died high in the Alps. He was wearing his tattoos, as one does.",
          ],
          picture: {
            name: "similaun-morning",
            alt: "A sharp snow covered peak above snowfields under a blue sky",
            caption: "The Similaun, in the Ötztal Alps",
          },
        },
        {
          year: "1991",
          title: "Two hikers look down",
          text: [
            "Two German hikers found him in the ice near the Tisenjoch pass. The Ötztal mountains gave him the nickname Ötzi.",
          ],
          picture: {
            name: "glacier",
            alt: "A grey glacier beside a field of loose rocks, under low cloud",
            caption: "The Niederjoch glacier, near the Similaun hut",
          },
        },
        {
          year: "2015",
          title: "The full count",
          text: [
            "Researchers photographed him in several kinds of light and mapped every mark. The total came to 61, all lines and crosses.",
          ],
        },
      ],
    },
    {
      as: "lit",
      id: "ink",
      on: "deep",
      title: "The ink was soot",
      text: "It was long said that charcoal was rubbed into small cuts. Experiments in 2024 point to pricking instead, probably with a bone point or a copper awl.",
      picture: {
        name: "clothes",
        alt: "A museum figure dressed in a fur cap, a long hide coat and leggings",
        caption: "His clothes, rebuilt at the Archeoparc in South Tyrol",
      },
    },
    {
      as: "ledger",
      id: "work",
      menu: "The work",
      on: "paper",
      title: "Lines, crosses and much more",
      lead: "Five thousand years on, the choice of designs has widened. This is what the studio is listed for.",
      offers: [
        {
          name: "Tattoos",
          detail: "The main business. Bring an idea, or a wall you have been staring at.",
        },
        {
          name: "Portraits",
          detail: "A face, by its listing. Choose someone you plan to stay fond of.",
        },
        {
          name: "Lip colour",
          detail: "Permanent lip ink is listed too. Ask about the shade first.",
        },
        {
          name: "Tattoo classes",
          detail: "For people who would rather hold the machine.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Find the ITI, then turn around",
      lead: "Each arrow points the true way from the door. The Government ITI is under a hundred metres off.",
      stops: [
        ["Paul's Café", "Paul's Café"],
        "Government ITI",
        "St. Paul's College",
        ["Government Polytechnic College Kalamassery", "Polytechnic College"],
        ["Kalamassery Town", "Kalamassery station"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Where the ink is",
      lead: "Paul's Corner Building, HMT Road, opposite the Government ITI.",
      note: "Listings disagree on the hours, so ring first: 99951 42619 or 98951 42619.",
    },
  ],
  ending: { as: "roof", line: "Made to last" },
  address: ["Paul's Corner Building, HMT Road", "Kalamassery, Kerala"],
  phone: { label: "99951 42619", href: "tel:+919995142619" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13556438201" },
    {
      label: "Justdial listing",
      href: "https://www.justdial.com/Ernakulam/OTZIS-Tattoo-Studio-Opposite-Govt-ITI-Kalamassery/0484PX484-X484-190801141707-K1D7_BZDET",
    },
    { label: "Wikipedia on Ötzi", href: "https://en.wikipedia.org/wiki/%C3%96tzi" },
    { label: "South Tyrol's Iceman museum", href: "https://www.iceman.it/en/oetzi/the-body" },
    {
      label: "Wikipedia on the history of tattooing",
      href: "https://en.wikipedia.org/wiki/History_of_tattooing",
    },
  ],
};

export default story;
