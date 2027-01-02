import type { Story } from "@/story/story";

const story: Story = {
  theme: "oxblood",
  photos: "natural",
  opening: "window",
  name: ["Kalikō", "Salon"],
  town: "Columbia, South Carolina",
  title: "Kalikō Salon, a green hair salon on Woodrow Street in Columbia",
  description:
    "Kalikō Salon at 1500 Woodrow Street, Columbia, South Carolina: hair color and style, from a salon that recycles its clippings, color and foils.",
  intro: "A hair salon on Woodrow Street that recycles what it sweeps up.",
  light: {
    open: "Open until {until}, {left} from now, its map says.",
    closed: "Shut, says its map. Opens {when} at {opens}.",
  },
  action: { label: "Call the salon", href: "tel:+18037996699" },
  places: [
    "Columbia and its rivers",
    "Downtown and the east side",
    "Under the trees",
    "Woodrow Street",
  ],
  sections: [
    {
      as: "beside",
      id: "afterlife",
      menu: "Nothing wasted",
      on: "paper",
      title: "Your haircut has plans",
      lead: "A 2019 university student story calls this South Carolina's first green salon, opened in 2016.",
      chapters: [
        {
          title: "The clippings",
          text: [
            "The salon is on Green Circle Salons' list. Green Circle says hair can be composted, made into new things or used in research.",
          ],
          picture: {
            name: "compost",
            alt: "A steaming heap of brown shredded wood compost outdoors",
            caption: "A wood compost heap in Lille, France",
          },
        },
        {
          title: "The color",
          text: [
            "Leftover color goes to licensed handlers, by Green Circle's account, and is turned into energy. A second career for last season's shade.",
          ],
        },
        {
          title: "The foils",
          text: [
            "Foils and color tubes are metal, and Green Circle sends them to be recycled. Highlights today, something sturdier later.",
          ],
          picture: {
            name: "aluminum",
            alt: "A loose pile of crumpled aluminum and foil packaging seen from above",
            caption: "Aluminum waiting to be recycled",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "chair",
      menu: "The chair",
      on: "field",
      title: "Before it hits the floor",
      lead: "First the part you keep. A hair studio with a focus on color and style, one listing says.",
      offers: [
        { name: "Color", detail: "The headline act." },
        { name: "Style", detail: "The other half of the focus." },
        { name: "Kevin Murphy", detail: "The brand Green Circle's directory lists for the salon." },
        { name: "Cash or card", detail: "Credit and debit both." },
        {
          name: "Bitcoin",
          detail: "The map says yes, lightning too. No clippings accepted as tender.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Nearby",
      on: "paper",
      title: "Take the new hair out",
      lead: "Every arrow points the true way from the salon door.",
      stops: [
        "Melrose Park",
        ['"Diamond Hill"', "Diamond Hill"],
        "St. Anna's Park",
        "Richland Library Wheatley",
        "Benedict College",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Ten to seven",
      lead: "Monday to Saturday, by its map listing. 1500 Woodrow Street, Suite B.",
      note: "Another listing says Tuesday to Saturday, so ring before a Monday visit: (803) 799-6699.",
    },
  ],
  ending: {
    as: "picture",
    line: "Nothing wasted",
    picture: {
      name: "bridge",
      alt: "The tall concrete arches of a bridge over a rocky river under a clear sky",
      caption: "The Gervais Street Bridge over the Congaree River",
    },
  },
  address: ["1500 Woodrow Street, Suite B", "Columbia, SC 29205"],
  phone: { label: "(803) 799-6699", href: "tel:+18037996699" },
  sources: [
    {
      label: "Eyewitness, a University of South Carolina student story",
      href: "https://eyewitness.cic.sc.edu/test/waverly/brayln-kelley/",
    },
    {
      label: "Green Circle Salons directory",
      href: "https://greencirclesalons.com/directory/kaliko-salon/",
    },
    { label: "Green Circle's questions and answers", href: "https://greencirclesalons.com/faq/" },
    { label: "Satlantis listing", href: "https://www.satlantis.io/location/146487/info" },
    {
      label: "Loc8NearMe hours",
      href: "https://www.loc8nearme.com/south-carolina/columbia/kalik-salon/3992279/",
    },
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/10977887186" },
  ],
};

export default story;
