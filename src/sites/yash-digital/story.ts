import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "window",
  name: ["Yash", "Digital"],
  town: "Pimple Nilakh, Pune",
  title: "Yash Digital, copy and print shop on DP Road, Pimple Nilakh",
  description:
    "Yash Digital in Vishal Nagar, Pimple Nilakh. Yash means success, and a copy shop's success is a second page that looks like the first.",
  intro: "A copy and print shop on New DP Road, in Vishal Nagar, Pimple Nilakh.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now. By its map listing, opens {when} at {opens}.",
  },
  action: { label: "Call the copy shop", href: "tel:+917030889425" },
  places: ["Pune and its rivers", "Pimple Nilakh", "Vishal Nagar", "The copy shop's door"],
  sections: [
    {
      as: "years",
      id: "copies",
      menu: "Copies",
      on: "paper",
      title: "Write it once, print it many",
      lead: "Before a page came out of a machine warm, people tried stone.",
      chapters: [
        {
          year: "1796",
          title: "A stone in Bavaria",
          text: [
            "Alois Senefelder devised lithography, which is Greek for writing on stone. It rests on the fact that oil and water will not mix.",
            "Printed straight off the stone, the page comes out back to front. So the stone has to be made backwards.",
          ],
          picture: {
            name: "mirror-stone",
            alt: "A map drawn in reverse on a printing stone, beside the same map printed on paper",
            caption: "A map of Munich on its stone, and on paper",
          },
        },
        {
          year: "1841",
          title: "An almanac in Marathi",
          text: [
            "Ganpat Krishnaji wrote out a panchang by hand and printed it from stone. It is described as the first printed one in Marathi.",
            "A copy cost eight annas. Readers took a while to come round.",
          ],
        },
        {
          year: "1938",
          title: "Dry writing",
          text: [
            "In a rented room in New York, Chester Carlson's first xerographic copy read “10.-22.-38 ASTORIA.” It was a date and a place.",
            "More than twenty companies turned him down. Xerox comes from the Greek for dry.",
          ],
        },
      ],
    },
    {
      as: "lit",
      id: "name",
      menu: "The name",
      on: "deep",
      title: "Yash means success",
      text: "In Marathi, यश is success, and fame too. In a copy shop success is easy to check: the second page looks like the first.",
      picture: {
        name: "cat-stone",
        alt: "A drawing of a cat bending over a raised paw, on a thick slab of printing stone",
        caption: "A printing stone from a German starch maker's advertising",
      },
    },
    {
      as: "spread",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "What goes over the counter",
      lead: "As the shop's directory listings have it.",
      picture: {
        name: "label-stone",
        alt: "A printing stone covered with black envelope labels in reversed lettering",
        caption: "A stone for envelope labels, from a museum in Edinburgh",
      },
      offers: [
        { name: "Xerox", detail: "The dry writing, minus the rented room." },
        { name: "Printing", detail: "Digital, offset and screen. No stone to carry." },
        { name: "Design", detail: "For the page that does not exist yet." },
        { name: "Photo studio", detail: "The one copy of you that should look its best." },
        { name: "Courier", detail: "For when the paper has somewhere to be." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Banks on the doorstep",
      lead: "Banks like copies. The map marks one thirty metres from the door, and more close by.",
      stops: [
        "State Bank of India",
        "ICICI Bank",
        "HDFC Bank",
        "Cafe Peter",
        "Laxmibai Nandagude School",
        "Rangla Punjab",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Bring the original",
      lead: "Shop 1, Nandanvan Shopping Complex, DP Road, Vishal Nagar.",
      note: "These are the map listing's hours. A directory gives shorter ones, so ring 70308 89425 for an early or late visit.",
    },
  ],
  ending: { as: "roof", line: "Success, in triplicate" },
  address: ["Shop 1, Nandanvan Shopping Complex, DP Road", "Vishal Nagar, Pimple Nilakh 411027"],
  phone: { label: "70308 89425", href: "tel:+917030889425" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/10607465600" },
    {
      label: "magicpin on the shop",
      href: "https://magicpin.in/Pune/Pimple-Nilakh-Aundh/Photo-Studio/Yash-Digital-Printing-and-Business-Solution-Flax-Printing-Xerox-Photo-Studio-Courier-Service/store/26bab43",
    },
    {
      label: "Baner Balewadi directory",
      href: "https://banerbalewadi.com/item/yash-digital-photo-studio-xerox-print-house/",
    },
    { label: "Wiktionary on yash", href: "https://en.wiktionary.org/wiki/%E0%A4%AF%E0%A4%B6" },
    { label: "Wikipedia on lithography", href: "https://en.wikipedia.org/wiki/Lithography" },
    {
      label: "DiscoverMH on Ganpat Krishnaji",
      href: "https://www.discovermh.com/ganapat-krishnaji/",
    },
    {
      label: "Wikipedia on Chester Carlson",
      href: "https://en.wikipedia.org/wiki/Chester_Carlson",
    },
    { label: "Wikipedia on xerography", href: "https://en.wikipedia.org/wiki/Xerography" },
  ],
};

export default story;
