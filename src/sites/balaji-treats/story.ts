import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "sill",
  name: ["Balaji", "Treats"],
  town: "Wadgaon Budruk, Pune",
  title: "Balaji Treats, a restaurant on Sinhagad Road, Pune",
  description:
    "A restaurant near Prayeja City on Sinhagad Road, Wadgaon Budruk, on the way that leads to the fort and back.",
  intro: "A restaurant near Prayeja City, on Sinhagad Road in Wadgaon Budruk, Pune.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call Balaji Treats", href: "tel:+919423060606" },
  places: ["Pune and its hills", "Along Sinhagad Road", "Near Prayeja City", "Balaji Treats"],
  sections: [
    {
      as: "sheets",
      id: "climb",
      menu: "The climb",
      title: "Climb first, treats after",
      lead: "The road in the address is named for a fort, and people who go up it come back hungry.",
      chapters: [
        {
          title: "Up the road",
          text: [
            "Sinhagad stands about 28 km south-west of Pune. Wadgaon sits on the way between the city and the fort.",
          ],
          picture: {
            name: "ghat-road",
            alt: "A winding road between thick green trees with a blue hill beyond",
            caption: "The ghat road going up to Sinhagad",
          },
        },
        {
          title: "The lion's fort",
          text: [
            "It was once called Kondhana. The name it has now means the lion's fort, and the top is 1,317 metres above the sea. Knees notice.",
          ],
          picture: {
            name: "from-the-fort",
            alt: "Dry brown ridges seen from a height with a river winding through the valley",
            caption: "The view from Sinhagad",
          },
        },
        {
          title: "Lunch at the top",
          text: [
            "Up there the custom is pithla bhakri and curd in clay pots. Down here, the treats have a fixed address and chairs that stay put.",
          ],
          picture: {
            name: "fort-pond",
            alt: "A still green pond with grass and bushes round it under a pale sky",
            caption: "A pond at Sinhagad fort",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "banyan",
      on: "deep",
      title: "A village named for shade",
      text: "Vad is the banyan, and Wadgaon had plenty of them. It was a small farming village until the city walked out to meet it. Shade is still a good reason to stop.",
      picture: {
        name: "banyan",
        alt: "Old engraving of a banyan tree standing on many hanging trunks",
        caption: "A banyan, engraved for a French book of 1605",
      },
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "field",
      title: "Sit out, carry off, or stay in",
      lead: "Regional and Indian cooking, with chicken and vegetarian food both on the listing.",
      offers: [
        { name: "Chicken", detail: "For those who count the climb as training." },
        { name: "Vegetarian food", detail: "For those who climbed and still feel virtuous." },
        { name: "Seats outside", detail: "Sinhagad Road air, no trekking boots required." },
        { name: "Takeaway", detail: "The treat travels. Downhill is easiest." },
        { name: "Delivery", detail: "For days when even the stairs are a fort." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "paper",
      title: "Every arrow from the table",
      lead: "Each points the true way from the door. A canal runs close by, about 130 metres off.",
      stops: [
        "Mutha Right Bank Canal",
        "Sinhagad Road",
        "Sinhagad Vikas Udyan",
        "Abhiruchi City Pride",
        "Sinhagad Road Police Station",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Open all seven days",
      lead: "Near Prayeja City, Sinhagad Road, Wadgaon Budruk.",
      note: "Hours are from the map listing. Coming a long way? Ring 94230 60606.",
    },
  ],
  ending: { as: "roof", line: "Well climbed" },
  address: ["S No 71/9B, near Prayeja City", "Sinhagad Road, Wadgaon Bk, Pune 411041"],
  phone: { label: "94230 60606", href: "tel:+919423060606" },
  sources: [
    {
      label: "The restaurant's map listing",
      href: "https://www.openstreetmap.org/node/6265665728",
    },
    { label: "Wikipedia on Vadgaon Budruk", href: "https://en.wikipedia.org/wiki/Vadgaon_Budruk" },
    { label: "Wikipedia on Sinhagad", href: "https://en.wikipedia.org/wiki/Sinhagad" },
    { label: "Pune Diary on Sinhagad", href: "https://punediary.com/forts/sinhagad-fort/" },
  ],
};

export default story;
