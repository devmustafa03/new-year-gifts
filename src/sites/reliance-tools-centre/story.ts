import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "banner",
  name: ["Reliance", "Tools Centre"],
  town: "S J P Road, Bengaluru",
  title: "Reliance Tools Centre, brush cutters and chain saws, S J P Road",
  description:
    "A tool shop on Silver Jubilee Park Road, Bengaluru, listed by Husqvarna as a dealer. Husqvarna once made a thing called Reliance too.",
  intro: "Brush cutters and chain saws on Silver Jubilee Park Road, Bengaluru.",
  action: { label: "Call the shop", href: "tel:+918056017572" },
  places: ["Bengaluru", "The old city", "Around S J P Road", "The shop's door"],
  sections: [
    {
      as: "lit",
      id: "grinder",
      menu: "The other one",
      on: "deep",
      title: "The other Reliance from Sweden",
      text: "Husqvarna lists this shop as a dealer. Husqvarna also once cast the word Reliance on a meat grinder. Pure coincidence, and far too good to leave out.",
      picture: {
        name: "grinder",
        alt: "A silver hand cranked meat grinder lettered Reliance, made in Sweden, clamped to a stool",
        caption: "Husqvarna's Reliance No 10, probably mid 20th century",
      },
    },
    {
      as: "years",
      id: "sweden",
      menu: "The maker",
      on: "paper",
      title: "Guns first, grass later",
      lead: "The Swedish firm on the dealer listing took the long way round to your lawn.",
      chapters: [
        {
          year: "1689",
          title: "Beside a waterfall",
          text: [
            "A works was set up at the falls in Huskvarna, in southern Sweden, to drill gun barrels. Brush cutters were not yet on anyone's mind.",
          ],
        },
        {
          year: "1872",
          title: "It learns to sew",
          text: [
            "The rifle contract with the Crown ended, and the factory branched out into sewing machines.",
          ],
          picture: {
            name: "sewing-machine",
            alt: "A green sewing machine lettered Husqvarna Zig-Zag, with a brown handwheel",
            caption: "A later Husqvarna, electric and very green",
          },
        },
        {
          year: "1899",
          title: "Bicycles, with daisies",
          text: ["By now there were bicycles, and a price list pretty enough to frame."],
          picture: {
            name: "bicycle-list",
            alt: "A printed cover reading Husqvarna Velocipeder 1899, surrounded by daisies and green leaves",
            caption: "Husqvarna's bicycle price list of 1899",
          },
        },
        {
          year: "1924",
          title: "Then something to cook on",
          text: [
            "A gas stove for Stockholm, with four burners and the maker's name round the door.",
          ],
          picture: {
            name: "stove",
            alt: "A cream and brass four burner gas stove on thin legs, dated 1924 on the oven door",
            caption: "A Husqvarna stove in a Stockholm museum",
          },
        },
        {
          year: "1959",
          title: "At last, the garden",
          text: [
            "Husqvarna brought out its first chainsaw, and its first lawn mower for the home.",
          ],
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "ground",
      title: "What cuts on S J P Road",
      lead: "From the shop's trade listings. No muskets, no meat grinders.",
      offers: [
        { name: "Brush cutters", detail: "For the grass that has stopped taking hints." },
        { name: "Chain saws", detail: "And their parts: pistons, rings, starters." },
        {
          name: "Sprayers",
          detail: "Power sprayers, for the part of farming that is all walking.",
        },
        { name: "A telephone", detail: "80560 17572. Ask for your part before you travel." },
      ],
    },
    {
      as: "lit",
      id: "park",
      on: "deep",
      title: "A road with a jubilee in it",
      text: "In 1927 Mysore marked a silver jubilee, and the park by City Market took the name. The shop's road carries it still. The park is about a hundred metres from the door.",
      picture: {
        name: "park-path",
        alt: "A brick paved path between tall trees leading to a round fountain",
        caption: "Silver Jubilee Park. Somebody trims this sort of thing",
      },
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Number 33, and bring the part",
      lead: "33 Silver Jubilee Park Road, also written S J P Road.",
      note: "Ring 80560 17572 first, as hours are not listed. Some listings give 93426 33632.",
    },
  ],
  ending: { as: "roof", line: "Rely on it" },
  address: ["33 Silver Jubilee Park Road", "Bengaluru 560002"],
  phone: { label: "80560 17572", href: "tel:+918056017572" },
  sources: [
    {
      label: "Husqvarna's dealer listing",
      href: "https://www.husqvarna.com/in/dealer-locator/dealer/?id=2163f603-f5db-42b6-803a-5ccd21022d61",
    },
    {
      label: "Tradeindia on the shop",
      href: "https://www.tradeindia.com/reliance-tools-center-9622994/",
    },
    {
      label: "Husqvarna Group on its history",
      href: "https://www.husqvarnagroup.com/en/press/husqvarna-group-celebrating-325-years-1314447",
    },
    {
      label: "The News Minute on City Market",
      href: "https://www.thenewsminute.com/karnataka/thriving-bazaar-garbage-strewn-dump-tracing-history-bengalurus-kr-market-65970",
    },
  ],
};

export default story;
