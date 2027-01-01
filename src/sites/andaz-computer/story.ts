import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "sill",
  name: ["Andaz", "Computer"],
  town: "Itwa, Siddharthnagar",
  title: "Andaz Computer, laptop repair on Barhni Road, Itwa",
  description:
    "A laptop and computer repair shop on Barhni Road in Itwa. Andaz means style, and one vowel further on, andaza is a good guess.",
  intro: "A laptop and computer repair shop on Barhni Road in Itwa, Siddharthnagar.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+917310141573" },
  places: [
    "The fields of Siddharthnagar",
    "Itwa and its roads",
    "The crossing at Itwa",
    "The repair shop's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "name",
      menu: "The name",
      title: "Style, with an educated guess",
      lead: "The name over this repair shop is a word worth opening up.",
      chapters: [
        {
          title: "Andaz",
          text: [
            "In Urdu and in Hindi it means style, a manner of doing things. Both took it from Persian.",
            "A laptop has plenty of its own, right down to the way the keys light up.",
          ],
          picture: {
            name: "lit-keys",
            alt: "A black laptop keyboard with its keys lit from beneath in orange",
            caption: "A lit laptop keyboard",
          },
        },
        {
          title: "Andaza",
          text: [
            "Add one vowel and Hindi gives you a guess, an estimate, a theory about what caused something.",
            "Every repair starts there. The screen is black. The owner swears nobody touched it. Somebody has to guess well.",
          ],
          picture: {
            name: "motherboard",
            alt: "A bare blue laptop circuit board crowded with chips and sockets, on a white surface",
            caption: "A Samsung laptop motherboard, seen from behind",
          },
        },
        {
          title: "Then look underneath",
          text: [
            "A keyboard is several thin layers pretending to be one thing. One spilled cup of tea can visit all of them.",
          ],
          picture: {
            name: "keyboard-layers",
            alt: "A laptop keyboard taken apart and fanned out into its keys, printed sheets and metal plate",
            caption: "A laptop keyboard, layer by layer",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "bench",
      menu: "Repairs",
      on: "paper",
      title: "First the guess, then the fix",
      lead: "What to bring up the stairs. Its Justdial listing places the shop above Swaraj Agency.",
      offers: [
        { name: "Laptop repair", detail: "For the one that was working perfectly a minute ago." },
        { name: "Computer repair", detail: "The big box under the table counts too." },
        {
          name: "Charging and screens",
          detail:
            "The Justdial listing mentions charging faults and display repair. Ring to check yours.",
        },
        { name: "A call first", detail: "73101 41573. Describe the symptom and save a guess." },
      ],
    },
    {
      as: "row",
      id: "district",
      menu: "The district",
      on: "deep",
      title: "What the district is known for",
      lead: "Itwa is a tehsil town of Siddharthnagar, 26 kilometres from the border with Nepal.",
      stops: [
        {
          picture: {
            name: "itwa-bazar",
            alt: "Rooftops, shuttered shopfronts and painted signs in a town under a grey sky",
            caption: "Itwa bazaar from above",
          },
          name: "Itwa bazaar",
          away: "right here",
        },
        {
          picture: {
            name: "kalanamak",
            alt: "A hand holding a heap of small white rice grains",
            caption: "Kalanamak, a scented rice with a black husk",
          },
          name: "Kalanamak rice",
          away: "grown in this district",
        },
        {
          picture: {
            name: "piprahwa-stupa",
            alt: "Low brick walls and a stepped brick mound on green lawns, with trees behind",
            caption: "Piprahwa stupa, linked by some scholars with Kapilavastu",
          },
          name: "Piprahwa",
          away: "about 44 km east",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "No guessing the way",
      lead: "These arrows are measured, not estimated. Each points the true way from the door.",
      stops: [
        ["Itwa", "Itwa centre"],
        "Domariaganj",
        ["Barhni", "Barhni station"],
        "Utraula",
        "Bansi",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Every day, ten to nine",
      lead: "Barhni Road, Itwa.",
      note: "These are the hours on its map listing. Ring 73101 41573 before a long ride.",
    },
  ],
  ending: { as: "roof", line: "A good guess, well fixed" },
  address: ["Barhni Road", "Itwa, Uttar Pradesh 272192"],
  phone: { label: "73101 41573", href: "tel:+917310141573" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14071102786" },
    {
      label: "The shop on Justdial",
      href: "https://www.justdial.com/Sidhart-Nagar/Andaz-Computer-Service-Janta-Tent-House-Gali-Above-Swaraj-Agency-ITWA-Sidhart-Nagar/9999P5544-5544-171023083501-W7H6_BZDET",
    },
    {
      label: "Wiktionary on andaz",
      href: "https://en.wiktionary.org/wiki/%D8%A7%D9%86%D8%AF%D8%A7%D8%B2",
    },
    {
      label: "Wiktionary on andaza",
      href: "https://en.wiktionary.org/wiki/%E0%A4%85%E0%A4%82%E0%A4%A6%E0%A4%BE%E0%A4%9C%E0%A4%BC%E0%A4%BE",
    },
    { label: "Wikipedia on Itwa", href: "https://en.wikipedia.org/wiki/Itwa_(Siddharth_Nagar)" },
    { label: "Wikipedia on Piprahwa", href: "https://en.wikipedia.org/wiki/Piprahwa" },
    { label: "Wikipedia on Kalanamak rice", href: "https://en.wikipedia.org/wiki/Kalanamak_rice" },
  ],
};

export default story;
