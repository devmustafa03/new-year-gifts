import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "window",
  name: ["Baijnath", "Ice Factory"],
  town: "Agar Malwa",
  title: "Baijnath Ice Factory on Baijnath Road, Agar Malwa",
  description:
    "An ice factory on Baijnath Road in Agar Malwa, open from seven in the morning. India once had to wait for a winter night, or a ship, to get what it makes.",
  intro: "An ice factory on Baijnath Road in Agar, Madhya Pradesh.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Open again {when} at {opens}.",
  },
  action: { label: "Call the factory", href: "tel:+919516861303" },
  places: [
    "The country around Agar",
    "Agar and its lakes",
    "Around Baijnath Road",
    "The factory's door",
  ],
  sections: [
    {
      as: "years",
      id: "before",
      menu: "Before",
      on: "deep",
      title: "Ice used to be much harder work",
      lead: "Anyone in India who wanted something cold once needed a winter night, or a very patient ship.",
      chapters: [
        {
          year: "Once",
          title: "Wait for winter",
          text: [
            "At Hooghly and at Allahabad, boiled water was cooled and set out at night in porous clay pots, on straw, in shallow trenches.",
            "By morning, with luck, there was a thin crust of ice. It was often closer to slush.",
          ],
        },
        {
          year: "1833",
          title: "Send to America",
          text: [
            "A brig called the Tuscany set off for Calcutta with 180 tons of American ice. Four months later about 100 tons arrived.",
            "The rest had, so to speak, been delivered to the ocean.",
          ],
          picture: {
            name: "bombay-landing",
            alt: "Engraving of men carrying blocks of ice from a sailing boat up stone steps",
            caption: "Landing ice at Bombay, from an old engraving",
          },
        },
        {
          year: "1870s",
          title: "Make it here",
          text: [
            "Factory ice began to win in India, and soon the natural kind was gone from the market. No sawdust, no sails, no waiting for January.",
          ],
        },
      ],
    },
    {
      as: "lit",
      id: "house",
      on: "ground",
      title: "Calcutta built ice a house",
      text: "The cargoes from America got a large stone building to themselves, to stop them turning back into water. Ice has been fussy about its lodgings ever since.",
      picture: {
        name: "ice-house",
        alt: "Hand-coloured photograph of a tall pale building beside a road, with a carriage",
        caption: "The Ice House in Calcutta, where shipped ice was stored, 1851",
      },
    },
    {
      as: "ledger",
      id: "ice",
      menu: "The ice",
      on: "paper",
      title: "Now it is just down the road",
      lead: "No trench, no brig. An ice factory, open every day of the week.",
      offers: [
        { name: "Ice", detail: "The clue is over the door, and in the name of the firm." },
        { name: "From seven", detail: "Morning, that is. May gets the same hours as December." },
        {
          name: "Until nine",
          detail: "Fourteen hours a day for anything that should not get warm.",
        },
        {
          name: "A telephone",
          detail: "95168 61303. Ring first. Ice is poor at waiting about.",
        },
      ],
      picture: {
        name: "kulfi",
        alt: "Kulfi scattered with pistachios and saffron on a square plate",
        caption: "Kulfi, one of the better arguments for keeping things cold",
      },
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come out along Baijnath Road",
      lead: "46/47 Baijnath Road. The road shares its name with Agar's Baijnath Mahadev temple.",
      note: "Bring something to carry it in, and do not dawdle on the way home.",
    },
  ],
  ending: { as: "roof", line: "No winter required" },
  address: ["46/47 Baijnath Road", "Agar Malwa, Madhya Pradesh 465441"],
  phone: { label: "95168 61303", href: "tel:+919516861303" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/10295697029" },
    { label: "Wikipedia on the ice trade", href: "https://en.wikipedia.org/wiki/Ice_trade" },
    {
      label: "The Heritage Lab on ice in British India",
      href: "https://www.theheritagelab.in/ice-british-india-art/",
    },
    {
      label: "Agar Malwa district on Baijnath Mahadev",
      href: "https://agarmalwa.nic.in/tourist-place/%e0%a4%ac%e0%a5%88%e0%a4%9c%e0%a4%a8%e0%a4%be%e0%a4%a5-%e0%a4%ae%e0%a4%b9%e0%a4%be%e0%a4%a6%e0%a5%87%e0%a4%b5-%e0%a4%ae%e0%a4%82%e0%a4%a6%e0%a4%bf%e0%a4%b0/",
    },
  ],
};

export default story;
