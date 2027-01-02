import type { Story } from "@/story/story";

const story: Story = {
  theme: "orchid",
  photos: "natural",
  opening: "panel",
  name: ["Bhumika", "Beauty Parlour"],
  town: "Sikar, Shekhawati",
  title: "Bhumika Beauty Parlour, opposite Jain Bhawan in Sikar",
  description:
    "A beauty parlour opposite Jain Bhawan in Sikar. Bhumika means a part in a play, and also the groundwork.",
  intro: "A beauty parlour opposite Jain Bhawan in Sikar.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the parlour", href: "tel:+919314057894" },
  places: ["Sikar and its fields", "The city of Sikar", "Around Jain Bhawan", "The parlour's door"],
  sections: [
    {
      as: "beside",
      id: "groundwork",
      menu: "Groundwork",
      on: "paper",
      title: "First, the groundwork",
      lead: "Bhumika can mean a foundation. In painted Shekhawati, even walls are particular about theirs.",
      chapters: [
        {
          title: "Smooth the base",
          text: [
            "Outside walls here were painted into wet lime plaster, burnished with agate and polished with coconut. Few faces get that much attention.",
          ],
          picture: {
            name: "painted-houses",
            alt: "Houses covered in painted figures above a flight of steps in a lane",
            caption: "Painted houses in Nawalgarh, Shekhawati",
          },
        },
        {
          title: "Then the colour",
          text: [
            "Earth ochres did most of the work. Finer rooms got indigo and cinnabar, and later on, bright colours arrived from Germany.",
          ],
          picture: {
            name: "indigo",
            alt: "A leafy green shrub with small oval leaves and thin seed pods",
            caption: "True indigo, photographed in Tamil Nadu",
          },
        },
        {
          title: "Jewellery last",
          text: [
            "Painters sometimes raised the jewellery and other fine points off the surface. Even a wall likes its earrings to stand out.",
          ],
          picture: {
            name: "painted-arches",
            alt: "Painted brackets and arches above a portrait in a frame and riders on horses",
            caption: "Painted work on a haveli in Mandawa",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "part",
      menu: "The part",
      on: "deep",
      title: "The other meaning is a part",
      text: "Bhumika is also a role, the kind played on a stage. Around Sikar the walls are dressed for theirs inside and out. People need only turn up for the occasion.",
      picture: {
        name: "painted-riders",
        alt: "A tall painted wall with a small wooden shutter and a rider on a blue patterned horse",
        caption: "A rider on a haveli wall in Mandawa",
      },
    },
    {
      as: "spread",
      id: "parlour",
      menu: "The parlour",
      on: "paper",
      title: "Back stage, opposite Jain Bhawan",
      lead: "The parlour's map listing is short, but it makes a good script.",
      offers: [
        { name: "Waxing", detail: "Listed by name. A smooth base, as discussed." },
        {
          name: "Air conditioning",
          detail: "Listed too. In a Sikar summer, that is a role in itself.",
        },
        { name: "Sarita", detail: "Named on the listing as the one who runs it." },
        { name: "Cash", detail: "Accepted. Applause is optional." },
      ],
      picture: {
        name: "bangles",
        alt: "A stack of green glass bangles with gold flecks on a red cloth",
        caption: "Green bangles",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Exits and entrances",
      lead: "Each arrow points the true way from the door. Chandpole is one of Sikar's seven old gates.",
      stops: [
        ["सुभाश चौक", "Subhash Chowk"],
        "Ghanta Ghar",
        ["Chaandpol Gate", "Chandpole Gate"],
        ["Islamia PG college", "Islamia College"],
        "Shifa Children Hospital",
        ["Life Line Hospital and Research Center, Sikar", "Life Line Hospital"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "The stage door",
      lead: "Number 3, opposite Jain Bhawan. By its listing, nine to six, all seven days.",
      note: "Before a big day, ring 93140 57894 and ask for a time.",
    },
  ],
  ending: { as: "roof", line: "Now, go play your part" },
  address: ["3, opposite Jain Bhawan", "Sikar, Rajasthan 332001"],
  phone: { label: "93140 57894", href: "tel:+919314057894" },
  sources: [
    { label: "The parlour's map listing", href: "https://www.openstreetmap.org/node/7302440305" },
    {
      label: "Wiktionary on bhumika",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AD%E0%A5%82%E0%A4%AE%E0%A4%BF%E0%A4%95%E0%A4%BE",
    },
    { label: "Wikipedia on Shekhawati", href: "https://en.wikipedia.org/wiki/Shekhawati" },
    {
      label: "Wikipedia on Shekhawati painting",
      href: "https://en.wikipedia.org/wiki/Shekhawati_painting",
    },
    { label: "Wikipedia on Sikar", href: "https://en.wikipedia.org/wiki/Sikar" },
  ],
};

export default story;
