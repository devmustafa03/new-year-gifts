import type { Story } from "@/story/story";

const story: Story = {
  theme: "walnut",
  photos: "natural",
  opening: "panel",
  name: ["Ngai's", "Record"],
  town: "Churachandpur, Manipur",
  title: "Ngai's Record, a music studio on Tedim Road, Churachandpur",
  description:
    "A music recording studio at Hmarveng, Churachandpur. A page about the two words on its name: to long for, to listen, and to remember.",
  intro: "A music recording studio at Hmarveng, on Tedim Road in Churachandpur.",
  action: { label: "Call the studio", href: "tel:+919612874180" },
  places: [
    "Churachandpur among its hills",
    "The town and its winding water",
    "Around Tedim Road",
    "The studio's door",
  ],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "Two words with long memories",
      lead: "Ngai may well be somebody's name. It is also a word, and a good one to find over a studio.",
      chapters: [
        {
          title: "Ngai: to long for",
          text: [
            "In Mizo, ngai means to yearn for somebody or something. Plenty of songs start right there.",
          ],
          picture: {
            name: "dam",
            alt: "Wide blue water with low wooded hills on the far side under a clear sky",
            caption: "Water behind a dam at Churachandpur",
          },
        },
        {
          title: "Ngai: to listen",
          text: [
            "The same word also means to listen. A studio could hardly ask for more from four letters.",
          ],
          picture: {
            name: "booth",
            alt: "A studio microphone with a round pop screen in front of a curved sound shield",
            caption: "A microphone set up for recording",
          },
        },
        {
          title: "Record: by heart",
          text: [
            "The English word goes back to the Latin for remember, which has the word for heart tucked inside.",
            "So a record was about the heart long before it was round.",
          ],
          picture: {
            name: "edison",
            alt: "Black and white photograph of a seated man in a suit beside an early phonograph",
            caption: "Edison with an early phonograph, probably 1878",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "studio",
      menu: "The studio",
      on: "field",
      title: "Bring the song, and the somebody",
      lead: "The map lists it as a music studio. What goes into the microphone is your department.",
      offers: [
        { name: "A place to record", detail: "A music studio on Tedim Road." },
        {
          name: "A song for someone",
          detail: "If there is a person you ngai, you could tell them in tune.",
        },
        {
          name: "A second listen",
          detail: "A voice note vanishes up the chat. A recording is made to be kept.",
        },
        {
          name: "A call first",
          detail: "No hours are listed, so ring 96128 74180 before you warm up.",
        },
      ],
      picture: {
        name: "console",
        alt: "A black mixing desk with rows of knobs and coloured sliders",
        caption: "A mixing desk",
      },
    },
    {
      as: "lit",
      id: "lamka",
      menu: "Lamka",
      on: "deep",
      title: "Where the roads meet",
      text: "Lamka, as the town is also called, means a road junction. Here the Tedim Road meets the Tipaimukh Road. Songs travel both.",
      picture: {
        name: "waterfall",
        alt: "A waterfall spilling in several streams over dark rocks among green leaves",
        caption: "Ngaloi Waterfall, Churachandpur district",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Within earshot, and a bit beyond",
      lead: "Each arrow points the true way from the door.",
      stops: [
        ["E.F.C.I Church", "EFCI Church"],
        ["I.C.I Church", "ICI Church"],
        ["Hmarveng Football field", "Hmarveng football field"],
        ["Sielmat river", "Sielmat River"],
        ["Sielmat Christian Hospital and Research Center", "Sielmat Christian Hospital"],
        "Khuga River",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Take your voice to Tedim Road",
      lead: "Hmarveng, Tedim Road, Churachandpur.",
      note: "Ring 96128 74180 before setting out. The song can wait in your head until then.",
    },
  ],
  ending: { as: "roof", line: "Sing it, then keep it" },
  address: ["Hmarveng, Tedim Road", "Churachandpur, Manipur 795128"],
  phone: { label: "96128 74180", href: "tel:+919612874180" },
  sources: [
    { label: "The studio's map listing", href: "https://www.openstreetmap.org/node/8080393107" },
    { label: "Wiktionary on ngai", href: "https://en.wiktionary.org/wiki/ngai" },
    { label: "Wiktionary on record", href: "https://en.wiktionary.org/wiki/record" },
    {
      label: "Wikipedia on the phonograph record",
      href: "https://en.wikipedia.org/wiki/Phonograph_record",
    },
    { label: "Wikipedia on Churachandpur", href: "https://en.wikipedia.org/wiki/Churachandpur" },
  ],
};

export default story;
