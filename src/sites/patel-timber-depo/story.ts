import type { Story } from "@/story/story";

const story: Story = {
  theme: "quarry",
  photos: "natural",
  opening: "panel",
  name: ["Patel Timber", "Depo"],
  town: "Khammam",
  title: "Patel Timber Depo, sawmill on Venkatagiri Road, Khammam",
  description:
    "A sawmill on Venkatagiri Road in Khammam, and the way a round log turns into a flat door.",
  intro: "A sawmill on Venkatagiri Road in Khammam.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Find the sawmill", href: "#visit" },
  places: [
    "Khammam and its fields",
    "The town beside the Munneru",
    "Around Venkatagiri Road",
    "At the sawmill",
  ],
  sections: [
    {
      as: "sheets",
      id: "log",
      menu: "The log",
      on: "paper",
      title: "Every door starts round",
      lead: "Between the tree and the front step stands a saw.",
      chapters: [
        {
          title: "Read the end first",
          text: [
            "The sawn end of a trunk shows its rings, one inside another. A door is flat and square. Somebody has to settle the difference.",
          ],
          picture: {
            name: "rings",
            alt: "A round slice of a tree trunk showing growth rings inside its bark",
            caption: "Growth rings on a sawn trunk, photographed in Kolkata",
          },
        },
        {
          title: "Then the saw goes in",
          text: [
            "Here is the job as Hokusai drew it in Japan: one enormous beam, propped in the air, with a sawyer on top and another underneath. The one underneath gets the sawdust.",
          ],
          picture: {
            name: "sawyers",
            alt: "Japanese woodblock print of sawyers cutting a huge squared timber propped on trestles, a mountain behind",
            caption: "Hokusai, from Thirty-six Views of Mount Fuji",
          },
        },
        {
          title: "Out come boards",
          text: [
            "Stack them and the rings are still there at the ends, now in slices. Every board remembers which part of the log it came from.",
          ],
          picture: {
            name: "board-ends",
            alt: "Stacked sawn boards seen end on, with curved grain on each end",
            caption: "The end grain of stacked boards",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "cuts",
      menu: "The cuts",
      on: "field",
      title: "Three ways through a log",
      lead: "The same trunk gives different boards, depending on how it meets the blade.",
      offers: [
        {
          name: "Plain sawing",
          detail:
            "Plank after plank, straight through. The cheapest cut, and the one that moves most afterwards.",
        },
        {
          name: "Quarter sawing",
          detail:
            "The log is quartered first. More waste and narrower boards, but they hold their shape best.",
        },
        {
          name: "Rift sawing",
          detail:
            "Each board cut toward the heart. Straight grain on all four sides, and plenty of wedges left over.",
        },
      ],
    },
    {
      as: "beside",
      id: "door",
      menu: "The door",
      on: "paper",
      title: "From leaf to front gate",
      lead: "In India, teak is a great favourite for doors and window frames.",
      chapters: [
        {
          title: "The tree",
          text: [
            "Teak carries its own oils, which termites dislike. It also carries silica, which saw blades dislike.",
          ],
          picture: {
            name: "teak-leaves",
            alt: "Large broad green leaves of a young teak branch",
            caption: "Teak leaves",
          },
        },
        {
          title: "The bench",
          text: ["After the saw come the plane and the chisel, and a long run of shavings."],
          picture: {
            name: "workshop",
            alt: "Old coloured photograph of young men working wood in a long room",
            caption: "A carpenter's shop in Cawnpore, about 1914",
          },
        },
        {
          title: "The door",
          text: [
            "Panels, carving, a bolt across the middle. The log has quite forgotten it was round.",
          ],
          picture: {
            name: "palace-door",
            alt: "A tall reddish wooden door with carved panels in a carved white frame",
            caption: "A door at Chowmahalla Palace, Hyderabad",
          },
        },
        {
          title: "And the town's own",
          text: ["Khammam Fort, on its hill above the city, has ten gates."],
          picture: {
            name: "fort-arch",
            alt: "A stone entrance arch in the walls of a fort",
            caption: "An entrance arch of Khammam Fort",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Timber that way, town this way",
      lead: "Each arrow points the true way from the sawmill on Venkatagiri Road.",
      stops: [
        "St. Joseph's Cathedral",
        "Mont Fort High School",
        ["Jamapuram Kesava Rao Park", "Kesava Rao Park"],
        "Municipal Library",
        ["Nartaki Theatre", "Nartaki Theatre"],
        ["Vegitable Market", "Vegetable market"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "Come in by the road",
      lead: "2-3-240 Venkatagiri Road, Khammam. Sundays the saws rest.",
      note: "Hours are from the map listing. Bring your measurements, and bring them twice.",
    },
  ],
  ending: { as: "wall", line: "Close the door behind you" },
  address: ["2-3-240 Venkatagiri Road", "Khammam, Telangana 507004"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14101990501" },
    { label: "Wikipedia on ways of sawing", href: "https://en.wikipedia.org/wiki/Quarter_sawing" },
    { label: "Wikipedia on teak", href: "https://en.wikipedia.org/wiki/Teak" },
    { label: "Wikipedia on Khammam Fort", href: "https://en.wikipedia.org/wiki/Khammam_Fort" },
    { label: "Wikipedia on Khammam", href: "https://en.wikipedia.org/wiki/Khammam" },
  ],
};

export default story;
