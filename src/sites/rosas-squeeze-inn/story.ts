import type { Story } from "@/story/story";

const story: Story = {
  theme: "oxblood",
  opening: "panel",
  name: ["Rosa's", "Squeeze Inn"],
  town: "US 23, Michigan",
  title: "Rosa's Squeeze Inn, Italian dinners on US 23",
  description:
    "A family-owned Italian restaurant near Lake Huron, outside Millersburg, Michigan. Dinner from four, Thursday to Sunday.",
  intro: "Home-style Italian dinners near Lake Huron, Thursday to Sunday from four.",
  light: {
    open: "Rosa's is on. Dinner runs until {until}, {left} from now.",
    closed: "Rosa's is dark for now. The lights come back {when} at {opens}.",
  },
  action: { label: "Come for dinner", href: "#visit" },
  places: ["Lake Huron", "The sunrise side", "US 23", "Rosa's"],
  sections: [
    {
      as: "beside",
      id: "roof",
      menu: "Two in one",
      on: "paper",
      title: "Two restaurants, one roof",
      lead: "Which one you walk into depends on the clock.",
      chapters: [
        {
          title: "By day, the Chuck Wagon",
          text: [
            "While the sun is up, this is the place for an easy daytime plate on the way along the shore.",
          ],
          picture: {
            name: "hoeft-beach",
            alt: "A white rowboat upside down on the sand at P. H. Hoeft State Park",
            caption: "The beach at Hoeft State Park, down the road",
          },
        },
        {
          title: "At four, Rosa's",
          text: [
            "From Thursday to Sunday the same roof turns Italian. The lasagna comes out, and the name explains what happens when everyone arrives at once.",
          ],
          picture: {
            name: "forty-mile-light",
            alt: "The white tower and red brick house of Forty Mile Point Lighthouse among trees",
            caption: "Forty Mile Point Light, nine miles away",
          },
        },
        {
          title: "And one family",
          text: [
            "When the television show Under the Radar Michigan stopped for a hot meal, it found Gary, Joan and Jeff Yaklin keeping Rosa's tradition going, and left calling it two restaurants in one.",
          ],
          picture: {
            name: "ocqueoc-bridge",
            alt: "An old concrete arch bridge over the Ocqueoc River, half hidden by leaves",
            caption: "The Ocqueoc River bridge",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "On the table",
      on: "field",
      title: "What people drive out for",
      lead: "Home-style Italian, a short walk from the lake.",
      offers: [
        { name: "Lasagna", detail: "The one that visitors write about." },
        { name: "Manicotti" },
        { name: "Cannelloni" },
        { name: "Ravioli" },
        { name: "Veal" },
        { name: "The Papa Rosa", detail: "A sampler plate, for anyone who can't decide." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Nearby",
      title: "Places to get hungry",
      lead: "Dinner starts at four. The afternoon is yours.",
      stops: [
        "Ocqueoc Lake",
        "Ocqueoc Falls",
        "Hammond Bay State Harbor",
        "Black Lake",
        "Forty Mile Point Light",
        ["P.H. Hoeft State Park", "Hoeft State Park"],
      ],
    },
    {
      as: "then",
      id: "then",
      title: "US 23 in 1957",
      lead: "A road, a row of cabins and the lake. The woods had everything else.",
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "Four evenings a week",
      lead: "Call ahead for a big table. It is called the Squeeze Inn for a reason.",
    },
  ],
  ending: { as: "roof", line: "The light comes on at four" },
  address: ["16454 US 23 North", "Millersburg, MI 49759"],
  phone: { label: "(989) 734-2991", href: "tel:+19897342991" },
  sources: [
    { label: "Under the Radar Michigan", href: "https://utrmichigan.com/rosas-squeeze-inn-2/" },
    {
      label: "Tripadvisor",
      href: "https://www.tripadvisor.com/Restaurant_Review-g42473-d1491292-Reviews-Rosa_s_Squeeze_Inn-Millersburg_Michigan.html",
    },
  ],
};

export default story;
