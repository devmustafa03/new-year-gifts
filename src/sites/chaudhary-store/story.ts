import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "window",
  name: ["Chaudhary", "Store"],
  town: "Nirmali, Bihar",
  title: "Chaudhary Store, wholesale and retail at Kabir Chowk in Nirmali",
  description:
    "An all in one shop at Kabir Chowk in Nirmali, open nine to nine, a short walk from a station where the line once stopped and now goes through.",
  intro: "Grocery, stationery and more, wholesale and retail, at Kabir Chowk near Nirmali station.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Closed just now. Open {when} at {opens}.",
  },
  action: { label: "Call the store", href: "tel:+916206459724" },
  places: [
    "The Kosi and its sandbanks",
    "Nirmali on the railway",
    "Beside the line",
    "Kabir Chowk",
  ],
  sections: [
    {
      as: "years",
      id: "line",
      menu: "The line",
      on: "paper",
      title: "Where the line stopped",
      lead: "For most of a lifetime, no train crossed the Kosi from Nirmali. The station is 300 metres from this shop.",
      chapters: [
        {
          year: "1887",
          title: "The trains arrive",
          text: [
            "Rail services began here under British rule, and the line carried on past Nirmali to the far side of the Kosi country.",
          ],
          picture: {
            name: "old-engine",
            alt: "A preserved black and green steam engine behind a railing",
            caption: "A steam engine built in 1913, on show at Darbhanga station",
          },
        },
        {
          year: "1934",
          title: "The link is lost",
          text: [
            "Heavy floods and a great earthquake washed away the line between Nirmali and Saraigarh. After more damage in 1937, trains ended here.",
            "To reach the other side by rail meant going 298 kilometres round.",
          ],
          picture: {
            name: "kosi-map-1907",
            alt: "An old line map of the mountain country drained by the Kosi river",
            caption: "The Himalayan country the Kosi drains, mapped in 1907",
          },
        },
        {
          year: "2020",
          title: "A bridge over the Kosi",
          text: [
            "On 18 September the new Kosi rail bridge was opened, about 1.9 kilometres long. The way to Saraigarh became 22 kilometres.",
          ],
          picture: {
            name: "river-boat",
            alt: "Long wooden boats drawn up on the bank of a wide brown river",
            caption: "Boats on the Koshi",
          },
        },
        {
          year: "2022",
          title: "And the trains again",
          text: [
            "In May, daily trains began running through Nirmali towards Saharsa, the first time since 1934. The neighbours had been on the long way round for 88 years.",
          ],
          picture: {
            name: "station-board",
            alt: "Yellow station board reading Nirmali beside the tracks",
            caption: "The board at Nirmali station, photographed in 2019",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "shop",
      menu: "The shop",
      on: "field",
      title: "Everything, one stop",
      lead: "Its own page calls it an all in one shop. The trains take care of the other stops.",
      offers: [
        { name: "Grocery", detail: "For a kitchen, or for another shop's shelves." },
        { name: "Stationery", detail: "For homework that was remembered at the last minute." },
        { name: "Soft drinks and chocolates", detail: "Often bought before the other things." },
        { name: "Sports items", detail: "For the evenings after the homework." },
        { name: "Beauty products", detail: "And other things besides, says the listing." },
        { name: "Wholesale and retail", detail: "One of it, or a great many of it." },
      ],
    },
    {
      as: "row",
      id: "way",
      menu: "Down the line",
      on: "paper",
      title: "Saharsa, without the detour",
      lead: "Three places to set out for, measured from the door in a straight line.",
      stops: [
        {
          picture: {
            name: "darbhanga-station",
            alt: "Red and blue benches on a wide covered platform",
          },
          name: "Darbhanga Junction",
          away: "69 km west",
        },
        {
          picture: {
            name: "kosi-barrage",
            alt: "The long barrage on its pillars, reflected in still water at sunset",
          },
          name: "Koshi Barrage, in Nepal",
          away: "43 km north-east",
        },
        {
          picture: {
            name: "saharsa-board",
            alt: "Yellow station board reading Saharsa Junction above a long platform",
          },
          name: "Saharsa Junction",
          away: "47 km south",
        },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Get down at Nirmali",
      lead: "Kabir Chowk, on Kunwar Singh Marg. Open nine in the morning to nine at night, every day.",
      note: "Buying in bulk? Ring ahead and save yourself a second trip.",
    },
  ],
  ending: { as: "roof", line: "The line goes on. Stop here." },
  address: ["Kabir Chowk, Kunwar Singh Marg", "Nirmali, Bihar 847452"],
  phone: { label: "62064 59724", href: "tel:+916206459724" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11104708330" },
    {
      label: "The shop's Facebook page",
      href: "https://www.facebook.com/people/Chaudhary-Stores/100067731883536/",
    },
    {
      label: "RailPost on the Kosi bridge",
      href: "https://www.railpost.in/kosi-mahasetu-a-challenging-project-on-the-ever-shifting-kosi-river-history-and-project-timeline/",
    },
    {
      label: "Daily Pioneer on the trains of 2022",
      href: "https://www.dailypioneer.com/2022/pioneer-exclusive/mithila---s-rail-connectivity-restored-after-88-yrs.html",
    },
  ],
};

export default story;
