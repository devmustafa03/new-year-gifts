import type { Story } from "@/story/story";

const story: Story = {
  theme: "sky",
  photos: "natural",
  opening: "sill",
  name: ["Cyber Zone", "Birloke"],
  town: "Gopalnagar, Khanakul",
  title: "Cyber Zone Birloke, a copy shop at Gopalnagar, Khanakul",
  description:
    "A copy shop with Wi-Fi on the Pursura-Radhanagar Road at Gopalnagar. The word cyber comes from steering a boat, in river country.",
  intro: "A copy shop and internet point on the Pursura-Radhanagar Road at Gopalnagar.",
  action: { label: "Call the shop", href: "tel:+919749995463" },
  places: ["The rivers of Hooghly", "Around Khanakul", "Birloke", "The shop's door"],
  sections: [
    {
      as: "beside",
      id: "helm",
      menu: "The word",
      on: "paper",
      title: "Cyber began in a boat",
      lead: "The signboard word has wet feet. It goes back to the Greek for the person who steers.",
      chapters: [
        {
          title: "A Greek at the back",
          text: [
            "Kybernetes meant a steersman or pilot. It could also mean a guide, which is a fair job for a shop with a screen.",
          ],
          picture: {
            name: "budgerow",
            alt: "Coloured drawing of a long river boat with a cabin, a row of oars and people on the roof",
            caption: "A budgerow, a Bengal river barge, drawn by Solvyns",
          },
        },
        {
          title: "A professor borrows him",
          text: [
            "In 1947 Norbert Wiener and colleagues made “cybernetics” from that steersman. Later the word was clipped to cyber.",
          ],
          picture: {
            name: "tow-boat",
            alt: "Old coloured print of a long low boat with several people sitting under an awning",
            caption: "A tow boat, etched by Solvyns in 1799",
          },
        },
        {
          title: "Home to the rivers",
          text: [
            "Khanakul I block is flood country, with fourteen ferry services by one count. In Bengali a rudder is a হাল, hal.",
          ],
          picture: {
            name: "rupnarayan-bank",
            alt: "A wide brown river beside a grassy bank with palm trees",
            caption: "The Rupnarayan at Deulti, downstream in Howrah",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "What to bring aboard",
      lead: "The map lists a copy shop with wireless internet. The rest is a telephone call away.",
      offers: [
        { name: "Copies", detail: "For the paper that an office wants twice." },
        { name: "Wi-Fi", detail: "Marked on the map. No oars required." },
        { name: "An online errand", detail: "Ring and ask before you set out with your papers." },
        { name: "A telephone", detail: "97499 95463. Quicker than a ferry." },
      ],
    },
    {
      as: "signpost",
      id: "bearings",
      menu: "Bearings",
      on: "paper",
      title: "Take your bearings at Birloke",
      lead: "A steersman wants landmarks. Each arrow points the true way from the door.",
      stops: [
        "Birloke Primary School",
        "Bipin Bihari Singh Public Library",
        "State Bank of India",
        ["Khanakul (post_office)", "Khanakul post office"],
        "Kana Nadi",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come alongside",
      lead: "Pursura-Radhanagar Road, Gopalnagar 712406.",
      note: "No opening hours are listed, so ring 97499 95463 before setting out.",
    },
  ],
  ending: { as: "wall", line: "Steady as she goes" },
  address: ["Pursura-Radhanagar Road", "Gopalnagar, Hooghly 712406"],
  phone: { label: "97499 95463", href: "tel:+919749995463" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12446942947" },
    { label: "Wiktionary on cyber", href: "https://en.wiktionary.org/wiki/cyber-" },
    {
      label: "Wiktionary on kybernetes",
      href: "https://en.wiktionary.org/wiki/%CE%BA%CF%85%CE%B2%CE%B5%CF%81%CE%BD%CE%AE%CF%84%CE%B7%CF%82",
    },
    { label: "Wikipedia on cybernetics", href: "https://en.wikipedia.org/wiki/Cybernetics" },
    {
      label: "Wiktionary on hal",
      href: "https://en.wiktionary.org/wiki/%E0%A6%B9%E0%A6%BE%E0%A6%B2",
    },
    {
      label: "Wikipedia on Khanakul I block",
      href: "https://en.wikipedia.org/wiki/Khanakul_I_(community_development_block)",
    },
    { label: "Wikipedia on the budgerow", href: "https://en.wikipedia.org/wiki/Budgerow" },
  ],
};

export default story;
