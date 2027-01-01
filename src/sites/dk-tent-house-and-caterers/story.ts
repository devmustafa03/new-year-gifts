import type { Story } from "@/story/story";

const story: Story = {
  theme: "marquee",
  photos: "natural",
  opening: "sill",
  name: ["D.K. Tent", "House"],
  town: "Madhu Vihar, Delhi",
  title: "D.K. Tent House and Caterers, Madhu Vihar, Delhi",
  description:
    "A tent house and caterer at F-48 Madhu Vihar, east Delhi. The Mughal court moved with two sets of tents, and one red one still survives.",
  intro: "A tent house and caterer in Madhu Vihar, Patparganj, in east Delhi.",
  action: { label: "Call for a tent", href: "tel:+911145085844" },
  places: ["Delhi and the Yamuna", "East of the river", "Madhu Vihar", "The tent house door"],
  sections: [
    {
      as: "beside",
      id: "court",
      menu: "Old tents",
      on: "paper",
      title: "Palaces that pack up",
      lead: "A tent house builds a room where there was none. Delhi has seen this done on a very large scale.",
      chapters: [
        {
          title: "Two of everything",
          text: [
            "The Mughal court travelled with two sets of tents, so that one could be pitched ahead at the next halt. Nobody waited for the walls.",
          ],
          picture: {
            name: "encampment",
            alt: "Watercolour of a wide plain filled with white tents under a large sky",
            caption: "A Mughal encampment, painted by Sita Ram around 1814",
          },
        },
        {
          title: "A roof for the occasion",
          text: [
            "A good canopy says where to look. Under this one a prince is weighed against gold and silver on his birthday. The gold went to the poor, and the canopy got the best part of the picture.",
          ],
          picture: {
            name: "birthday",
            alt: "Painting of a young prince sitting in a great pair of scales under a wide red canopy, with courtiers around him",
            caption: "Prince Khurram's birthday, painted around 1615",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "red",
      menu: "Red tent",
      on: "deep",
      title: "One red tent stayed up",
      text: "Jodhpur's Mehrangarh museum has a Mughal tent wall and canopy in silk velvet. It calls them the only such ensemble still surviving.",
      picture: {
        name: "tent-panel",
        alt: "A tall embroidered tent panel showing a standing woman under an arch",
        caption: "A different tent: a panel of the late 1500s, Khalili",
      },
    },
    {
      as: "poster",
      id: "offer",
      menu: "What goes up",
      on: "field",
      title: "What goes up for the day",
      lead: "From the shop's name and its directory listing.",
      offers: [
        { name: "Tents" },
        { name: "Mandap and stage" },
        { name: "Weddings" },
        { name: "Birthdays" },
        { name: "Catering" },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Around Madhu Vihar",
      lead: "Every arrow points the true way from the door. Justdial dates the business here to 2008.",
      stops: [
        ["Gurudwara", "Gurudwara"],
        "Mitra Rangmanch",
        ["DDA Market", "DDA market"],
        "Community Hall",
        "Old Dussehra Ground",
        ["Max Superspeciality Hospital", "Max hospital"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "This one stays up",
      lead: "F-48 Madhu Vihar, near Sai Chowk.",
      note: "Planning a function? Ring first, on 011 4508 5844.",
    },
  ],
  ending: { as: "roof", line: "Pitched right here" },
  address: ["F-48 Madhu Vihar", "Patparganj, Delhi 110092"],
  phone: { label: "011 4508 5844", href: "tel:+911145085844" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11993705219" },
    {
      label: "Sulekha listing",
      href: "https://www.sulekha.com/dk-tent-house-madhu-vihar-delhi-contact-address",
    },
    {
      label: "Justdial listing",
      href: "https://www.justdial.com/Delhi/D-K-Tent-House-Caterers-Near-Masjid-Madhu-Vihar-Patparganj/011PXX11-XX11-140930111646-B5B8_BZDET",
    },
    {
      label: "V&A on the Mughal court",
      href: "https://www.vam.ac.uk/articles/the-arts-of-the-mughal-empire",
    },
    {
      label: "World History Commons on the weighing",
      href: "https://worldhistorycommons.org/emperor-jahangir-weighing-his-son-khurram-gold",
    },
    {
      label: "DailyArt on the birthday",
      href: "https://www.getdailyart.com/en/23291/manohar/emperor-jahangir-weighs-prince-khurram-in-gold",
    },
    {
      label: "Mehrangarh Museum textiles",
      href: "https://www.mehrangarh.org/collection/textiles/",
    },
  ],
};

export default story;
