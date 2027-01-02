import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "sill",
  name: ["Nagul", "HardwareCity"],
  town: "Kathari, near Natrampalli",
  title: "Nagul HardwareCity, cement and steel bars at Kathari",
  description:
    "Hardware, cement and TMT bars at Kamarajnagar, Kathari post, near Natrampalli. A city by name, on a nagar by address.",
  intro: "Cement, steel bars and hardware at Kamarajnagar, Kathari, near Natrampalli.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call HardwareCity", href: "tel:+918098500444" },
  places: [
    "The country around Natrampalli",
    "Fields and villages near Kathari",
    "Around Kamarajnagar",
    "HardwareCity's corner",
  ],
  sections: [
    {
      as: "years",
      id: "city",
      menu: "The city",
      on: "paper",
      title: "How to start a city",
      lead: "A nagar is a town or a city. So this is a HardwareCity in Kamarajnagar: a city inside a nagar.",
      chapters: [
        {
          year: "1824",
          title: "The grey powder gets a name",
          text: [
            "Joseph Aspdin patented Portland cement. Set hard, it looked like the pale stone of Portland, an island in England. Kathari gets the name without the sea crossing.",
          ],
        },
        {
          year: "2021",
          title: "A city opens",
          text: [
            "A trade listing dates Nagul HardwareCity to this year and files it as supplier, trader and wholesaler. Most cities take longer to get started.",
          ],
        },
      ],
    },
    {
      as: "ledger",
      id: "shelves",
      menu: "The shelves",
      on: "deep",
      title: "What the city is made of",
      lead: "From its trade listing. A phone call will tell you what is in today.",
      offers: [
        {
          name: "Cement",
          detail: "Penna and Sagar are on the list. Concrete is good at being squeezed.",
        },
        {
          name: "TMT bars",
          detail: "Kamachi and Kothari, 25 mm. Steel takes the pulling that concrete can't.",
        },
        {
          name: "Wire and mesh",
          detail: "GI wire, binding wire and wire mesh. The city's string.",
        },
        { name: "Pipes", detail: "UPVC tubes and square pipes. Every city needs its plumbing." },
      ],
    },
    {
      as: "signpost",
      id: "roads",
      menu: "The roads",
      on: "paper",
      title: "Roads out of the city",
      lead: "Each arrow points the true way from the counter, measured in a straight line.",
      stops: [
        "Jolarpettai Junction",
        "Yelagiri",
        "Vaniyambadi",
        ["Tirupattur (town)", "Tirupattur"],
        "Kuppam",
        "Ambur",
      ],
    },
    {
      as: "sheets",
      id: "around",
      title: "Beyond the city limits",
      lead: "The neighbours are a hill, some fields and a very busy railway junction.",
      chapters: [
        {
          title: "Up the hill",
          text: [
            "Yelagiri stands 1,410 metres high, and the road up has fourteen hairpin bends. Nobody carries cement up it for fun.",
          ],
          picture: {
            name: "hill-road",
            alt: "A tarred road running towards a long green hill under a cloudy sky",
            caption: "Yelagiri Hill",
          },
        },
        {
          title: "Down below",
          text: ["Seen from up there, the country is a patchwork of fields and trees."],
          picture: {
            name: "farms",
            alt: "A wide plain of fields and trees seen from a hill, with distant ridges",
            caption: "Farms seen from the Yelagiri hills",
          },
        },
        {
          title: "Change at Jolarpettai",
          text: [
            "The junction has five platforms, with lines towards Chennai, Bengaluru and Salem. Steel rails, for once not sold by the bar.",
          ],
          picture: {
            name: "junction",
            alt: "Railway platforms and overhead wires with a long hill behind them",
            caption: "Jolarpettai Junction and the Yelagiri hills",
          },
        },
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "The city gates",
      lead: "1/208 Kamarajnagar, Kathari post.",
      note: "Hours are from the map listing. Ring 80985 00444 before bringing the lorry.",
    },
  ],
  ending: {
    as: "picture",
    line: "See you in the city",
    picture: {
      name: "hill-water",
      alt: "A hill and its reflection in still water, with palm trees under a grey sky",
      caption: "Near Yelagiri",
    },
  },
  address: ["1/208 Kamarajnagar", "Kathari post, Tamil Nadu 635852"],
  phone: { label: "80985 00444", href: "tel:+918098500444" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11747924584" },
    {
      label: "TradeIndia listing",
      href: "https://www.tradeindia.com/nagul-hardwarecity-36577434/",
    },
    {
      label: "Wiktionary on nagar",
      href: "https://en.wiktionary.org/wiki/%E0%AE%A8%E0%AE%95%E0%AE%B0%E0%AF%8D",
    },
    {
      label: "Wikipedia on Portland cement",
      href: "https://en.wikipedia.org/wiki/Portland_cement",
    },
    { label: "Wikipedia on rebar", href: "https://en.wikipedia.org/wiki/Rebar" },
    { label: "Wikipedia on Yelagiri", href: "https://en.wikipedia.org/wiki/Yelagiri" },
    {
      label: "Wikipedia on Jolarpettai Junction",
      href: "https://en.wikipedia.org/wiki/Jolarpettai_Junction_railway_station",
    },
  ],
};

export default story;
