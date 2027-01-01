import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "banner",
  name: ["Gemco", "Pumps & Spares"],
  town: "Vengara, Malappuram",
  title: "Gemco Pumps & Spares, pumps in Vengara, Malappuram",
  description:
    "A pump shop on Vengara Road, Vengara, in a state thick with open wells. Pumpsets, cables, pipes and starter service, by the shop's own page.",
  intro: "A pump and spares shop on Vengara Road in Vengara, Malappuram.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Closed now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+917561868788" },
  places: ["Around Vengara", "Vengara town", "Along Vengara Road", "The shop's door"],
  sections: [
    {
      as: "lit",
      id: "depth",
      menu: "The depth",
      on: "deep",
      title: "Twelve metres down",
      text: "In April 2020, before the rains, the Central Ground Water Board measured a dug well in Vengara. The water stood 12.68 metres below the ground. Somebody has to bring it up.",
      picture: {
        name: "digging",
        alt: "Looking down a wide round well being dug in red earth, with two people at the bottom",
        caption: "A well being dug, photographed in Kerala",
      },
    },
    {
      as: "beside",
      id: "lifting",
      menu: "The lift",
      on: "paper",
      title: "Ways to fetch it",
      lead: "Kerala's midlands have about 150 open wells a square kilometre, says the State Planning Board.",
      chapters: [
        {
          title: "A rope and a bucket",
          text: [
            "The original method. No wiring, no starter, and arms like a boatman's after a year.",
          ],
          picture: {
            name: "rope-well",
            alt: "Looking into a deep stone-lined well as a metal bucket is pulled up on a rope",
            caption: "Drawing water at Taliparamba, Kannur",
          },
        },
        {
          title: "The thudi",
          text: [
            "A wooden drum on an axle, used in Kerala to wind water out of wells. A fine piece of work. It still expects somebody to do the pulling.",
          ],
          picture: {
            name: "thudi",
            alt: "A slatted wooden drum on an iron axle",
            caption: "A thudi, the wooden winch for a well",
          },
        },
        {
          title: "A pipe and a motor",
          text: [
            "Press a switch and the water does the climbing. This is the part with a shop in it.",
          ],
          picture: {
            name: "pipe-water",
            alt: "Water gushing from a white pipe beside a stone wall",
            caption: "Water arriving by pipe, in Kerala",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "Everything between well and tap",
      lead: "What the shop's own pages list.",
      offers: [
        { name: "Pumpsets", detail: "Several makes. The pages name CRI, Kirloskar and Texmo." },
        {
          name: "Cables",
          detail: "A pump at the far end of the yard is only as good as its wire.",
        },
        { name: "Pipes", detail: "The only road the water takes." },
        { name: "Accessories", detail: "The small part that stops the whole morning." },
        { name: "Starter service", detail: "Panel boxes and starters, looked after too." },
      ],
    },
    {
      as: "sheets",
      id: "river",
      on: "paper",
      title: "A river town with wells",
      chapters: [
        {
          title: "The Kadalundi goes by",
          text: [
            "Vengara spreads along the banks of the Kadalundi River. The river has its own way of moving water. Your yard needs a little help.",
          ],
          picture: {
            name: "river",
            alt: "A calm green river between thick trees",
            caption: "The Kadalundi River",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "No pipe needed to get there",
      lead: "Each arrow points the true way from the shop's door.",
      stops: [
        "Federal Bank",
        "Vengara public library",
        ["bus stand vengara", "Vengara bus stand"],
        ["Vengara post office", "Post office"],
        ["Community Health Centre, Vengara", "Health centre"],
        ["Police Station, Vengara", "Police station"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come before the tank runs dry",
      lead: "Vengara Road, Vengara, Malappuram 676304.",
      note: "These are the hours on the map. Ring 75618 68788 before a long trip.",
    },
  ],
  ending: { as: "roof", line: "Now bring it up" },
  address: ["Vengara Road, Vengara", "Malappuram, Kerala 676304"],
  phone: { label: "75618 68788", href: "tel:+917561868788" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12908914861" },
    { label: "Gemco Pumps & Spares on Facebook", href: "https://www.facebook.com/GEMCOPUMPS/" },
    { label: "Gemco Vengara on Facebook", href: "https://www.facebook.com/GemcoVengara/" },
    {
      label: "Central Ground Water Board, April 2020",
      href: "https://groundwater.kerala.gov.in/wp-content/uploads/2018/04/Water-Level-Report-_APRIL-2020-USING-SGWDDATA.pdf",
    },
    {
      label: "Kerala Economic Review on wells",
      href: "https://spb.kerala.gov.in/economic-review/ER2013/Chapter9/chapter09.html",
    },
    {
      label: "Wikipedia on Vengara",
      href: "https://en.wikipedia.org/wiki/Vengara,_Malappuram_district",
    },
  ],
};

export default story;
