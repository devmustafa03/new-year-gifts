import type { Story } from "@/story/story";

const story: Story = {
  theme: "quarry",
  photos: "natural",
  opening: "sill",
  name: ["c point", "furniture"],
  town: "Nava Naroda, Ahmedabad",
  title: "c point furniture on Nikol-Naroda Road, Ahmedabad",
  description:
    "A furniture shop on Nikol-Naroda Road, listed for PVC and aluminium, in a city famous for its carved wood.",
  intro: "A furniture shop on Nikol-Naroda Road in Ahmedabad.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919375565533" },
  places: [
    "Ahmedabad",
    "The north-east of the city",
    "Around Nikol-Naroda Road",
    "The shop's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "wood",
      menu: "The wood",
      on: "deep",
      title: "This city carved its wood",
      lead: "Old Ahmedabad lives in pols, tight lanes of houses where a plain beam was a missed chance.",
      chapters: [
        {
          title: "Every bracket busy",
          text: [
            "Some of the older houses, a century old and up, are richly ornamented with finely cut timber.",
            "The other materials were mostly local. Only the timber had to be brought from outside.",
          ],
          picture: {
            name: "patasa-pol",
            alt: "Dark carved wooden brackets and columns on old houses in a narrow lane",
            caption: "Carved woodwork in Patasa Pol",
          },
        },
        {
          title: "A gate for every lane",
          text: [
            "The old walled city has about 360 pols. Each had its own gateway, shut at night.",
            "The pols helped Ahmedabad win World Heritage status in 2017.",
          ],
          picture: {
            name: "pol-gate",
            alt: "The narrow gateway of a pol with a blue name board in Gujarati above it",
            caption: "The entrance to a pol in the old city",
          },
        },
        {
          title: "Doors that meant it",
          text: [
            "Timber this good gets looked after. It has to be, since it has admirers with six legs.",
          ],
          picture: {
            name: "door",
            alt: "An old wooden door with iron studs and faded green paint",
            caption: "A heritage door in Ahmedabad",
          },
        },
      ],
    },
    {
      as: "beside",
      id: "other",
      menu: "The other stuff",
      on: "paper",
      title: "Then there is the other stuff",
      lead: "Termite workers digest cellulose, which wood has and metal has not. c point is listed for other stuff.",
      chapters: [
        {
          title: "Aluminium",
          text: ["A metal. A termite may walk up to it, look it over and leave hungry."],
          picture: {
            name: "ingot",
            alt: "A bar of bare aluminium metal",
            caption: "A bar of aluminium, some way off being a chair",
          },
        },
        {
          title: "PVC",
          text: [
            "A German chemist, Eugen Baumann, made it in 1872. It turned up as a white solid in a flask left on a shelf for four weeks.",
            "It does not dissolve in water, a quality nobody in a monsoon will argue with.",
          ],
        },
      ],
    },
    {
      as: "poster",
      id: "made",
      menu: "What's made",
      on: "field",
      title: "Listed as made here",
      lead: "The GharPedia directory lists these under c point. Ring to ask what is ready.",
      offers: [
        { name: "PVC furniture" },
        { name: "Aluminium pieces" },
        { name: "Modular furniture" },
        { name: "PVC wall panels" },
        { name: "PVC ceilings" },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way to the old wood",
      lead: "Each arrow points the true way from the door. The carved city is the long one.",
      stops: [
        ["Shaaheed vir rushikesh park", "Rushikesh park"],
        ["Prasad Hospital, Ahmedabad", "Prasad Hospital"],
        ["Naroda", "Naroda"],
        ["Dada Harir Vav", "Dada Harir stepwell"],
        ["Historic City of Ahmadabad", "The old city"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "No lane gate to get past",
      lead: "20 Sukan Shop, Nikol-Naroda Road.",
      note: "Listed as open every day from 9 to 7. Ring 93755 65533 before setting out.",
    },
  ],
  ending: { as: "roof", line: "No chisel required" },
  address: ["20 Sukan Shop, Nikol-Naroda Road", "Ahmedabad, Gujarat 382350"],
  phone: { label: "93755 65533", href: "tel:+919375565533" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4695589389" },
    { label: "Kaam.com listing", href: "https://kaam.com/b/c-point-furniture-ahmedabad" },
    {
      label: "GharPedia listing",
      href: "https://www.gharpedia.com/nearby-professional/c-point-furniture/",
    },
    { label: "Wikipedia on the pols", href: "https://en.wikipedia.org/wiki/Pol_(housing)" },
    {
      label: "30 Stades on the pols",
      href: "https://30stades.com/2022/03/04/how-old-ahmedabads-pols-that-make-it-unesco-world-heritage-site-are-changing-architecture-histor/",
    },
    { label: "Wikipedia on PVC", href: "https://en.wikipedia.org/wiki/Polyvinyl_chloride" },
    { label: "Wikipedia on termites", href: "https://en.wikipedia.org/wiki/Termite" },
  ],
};

export default story;
