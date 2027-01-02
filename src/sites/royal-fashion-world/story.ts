import type { Story } from "@/story/story";

const story: Story = {
  theme: "oxblood",
  photos: "natural",
  opening: "banner",
  name: ["Royal Fashion", "World"],
  town: "Cherpulassery, Palakkad",
  title: "Royal Fashion World, menswear at Madathiparambu, Cherpulassery",
  description:
    "Men's clothes on the Pattambi road in Cherpulassery, a short way from Vellinezhi, where crowns for Kathakali kings are carved.",
  intro: "A men's clothes shop at Madathiparambu, on the Pattambi road in Cherpulassery.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919947036829" },
  places: ["Cherpulassery and its hills", "The town", "Madathiparambu", "The shop's door"],
  sections: [
    {
      as: "lit",
      id: "crown",
      menu: "The crown",
      on: "deep",
      title: "Royalty dresses slowly",
      text: "At the Kothavil workshop in Vellinezhi, one Kathakali crown takes nearly a month. It is carved from a light white wood and weighs about 450 grams.",
      picture: {
        name: "mannequin",
        alt: "A figure in a tall crown, green face paint and a wide yellow skirt with striped borders",
        caption: "A Kathakali mannequin at Cochin airport",
      },
    },
    {
      as: "beside",
      id: "wardrobe",
      menu: "Wardrobe",
      on: "paper",
      title: "The royal wardrobe is nearby",
      lead: "Vellinezhi is about six kilometres north-east of the shop, as the crow flies.",
      chapters: [
        {
          title: "A village that dresses kings",
          text: [
            "A house there called Kothavil is known for designing and making Kathakali costumes. Its crowns get gold foil and coloured glass stones.",
            "Made of wood, they last for decades. Few shirts can say that.",
          ],
          picture: {
            name: "ornaments",
            alt: "Strings of gold beads, round ornaments and red and green pompoms hanging against cloth",
            caption: "Ornaments at a Kathakali festival in Kannur district",
          },
        },
        {
          title: "Colour means something",
          text: [
            "On the Kathakali stage the colours of a costume follow a shared code. One look tells the audience what sort of person has walked in.",
            "Off stage, a man picking a shirt has more freedom, and more trouble.",
          ],
          picture: {
            name: "skirts",
            alt: "Pleated pieces with banded borders and bright tassels hanging close together",
            caption: "Costume pieces waiting their turn",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "shop",
      menu: "The shop",
      on: "deep",
      title: "Dressing the men of the town",
      lead: "No month of carving and no crown. You can walk in, choose, and walk out dressed.",
      offers: [
        {
          name: "Menswear",
          detail: "“The complete mens hub”, in the words of the shop's own Facebook page.",
        },
        {
          name: "Every day of the week",
          detail: "9 in the morning to 10 at night, by its map listing.",
        },
        {
          name: "On the Pattambi road",
          detail: "At Madathiparambu, in Cherpulassery. Crowns not required.",
        },
        { name: "A number to ring", detail: "99470 36829. Handy before coming from far." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Make your exit this way",
      lead: "Each arrow points the true way from the shop's door.",
      stops: [
        ["Government Upper Primary School, Cherpulassery", "Government UP School"],
        ["Ayyapankavu Temple Pond, Cherpulassery", "Ayyappankavu pond"],
        ["Ayyappan Temple", "Ayyappan temple"],
        "Punjab National Bank",
        "EMS Library",
        ["Community Health Center, Cherpulassery", "Health centre"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "The way to the royal door",
      lead: "Cherpulassery to Pattambi road, Madathiparambu, PIN 679335.",
      note: "Hours are from the shop's map listing. Ring 99470 36829 before a long ride.",
    },
  ],
  ending: { as: "roof", line: "Make an entrance" },
  address: ["Cherpulassery to Pattambi Road", "Cherpulassery, Kerala 679335"],
  phone: { label: "99470 36829", href: "tel:+919947036829" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4273202896" },
    { label: "The shop's Facebook page", href: "https://www.facebook.com/royalfashionworl/" },
    { label: "Wikipedia on Vellinezhi", href: "https://en.wikipedia.org/wiki/Vellinezhi" },
    {
      label: "Gulf News on the costume makers",
      href: "https://gulfnews.com/entertainment/arts-culture/reviving-the-craft-of-kathakali-costumes-1.1941619",
    },
    { label: "Wikipedia on Kathakali", href: "https://en.wikipedia.org/wiki/Kathakali" },
  ],
};

export default story;
