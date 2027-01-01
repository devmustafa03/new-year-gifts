import type { Story } from "@/story/story";

const story: Story = {
  theme: "tangerine",
  photos: "natural",
  opening: "banner",
  name: ["Surya", "Ultra Nest"],
  town: "Autonagar, Vijayawada",
  title: "Surya Ultra Nest, roofing on 100 Feet Road, Vijayawada",
  description:
    "Roofing sheets in Autonagar, Vijayawada, from a firm named for the sun. The page goes roof by roof.",
  intro: "Roofing and roofing sheets on 100 Feet Road in Autonagar, Vijayawada.",
  action: { label: "Call about a roof", href: "tel:+919885255560" },
  places: [
    "Vijayawada beside the Krishna",
    "The east of the city",
    "Autonagar, roof after roof",
    "The roof on the map",
  ],
  sections: [
    {
      as: "sheets",
      id: "roofs",
      menu: "Roof by roof",
      title: "Surya is the sun",
      lead: "Every roof answers two questions: what to do about the sun, and where to send the rain.",
      chapters: [
        {
          title: "First, leaves",
          text: [
            "Where palms are plentiful, their fronds make thatch. Layers send the rain off, and air trapped in a thick roof slows the heat. It asks to be renewed.",
          ],
          picture: {
            name: "thatch",
            alt: "A wide thatched roof on wooden posts over green grass, a motorcycle parked beside it",
            caption: "A thatched building at Pamulapalli, Khammam district",
          },
        },
        {
          title: "Then clay",
          text: [
            "In 1865 a mission factory in Mangalore began turning out interlocking tiles. Set on a slope they pass rain downhill, and one tile holds the next.",
          ],
          picture: {
            name: "tiled-house",
            alt: "A long white house with a sloping red tiled roof and a silver car parked in front",
            caption: "A Mangalore tiled roof in Coimbatore district",
          },
        },
        {
          title: "Then the wave",
          text: [
            "Henry Palmer patented corrugated metal in London in 1829. The ridges stiffen a thin sheet and give the rain its lanes.",
          ],
          picture: {
            name: "tin-roofs",
            alt: "Many grey corrugated roofs with brick chimneys among green trees",
            caption: "Corrugated roofs in Mount Lawley, Western Australia",
          },
        },
      ],
    },
    {
      as: "spread",
      id: "sheets",
      menu: "The sheets",
      on: "paper",
      title: "Today it comes curved",
      lead: "From the firm's own trade listing. Ring for sizes and price.",
      offers: [
        { name: "Dome roof sheets", detail: "Galvalume from Jindal India, bent to an arch." },
        {
          name: "Half a millimetre",
          detail: "0.5 mm, which is not much to put between you and May.",
        },
        { name: "Blue or off white", detail: "Listed as Blue, Pepsi Blue and Off White." },
        { name: "Roofing", detail: "The map has the firm down as a roofer." },
      ],
      picture: {
        name: "monsoon",
        alt: "Dark grey clouds over a tree-lined road with street lamps",
        caption: "Monsoon clouds over Kakinada",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Out from under the eaves",
      lead: "Arrows that point the true way from the door. Carry a hat.",
      stops: [
        "Star Weigh Bridge",
        "Sri Surya Vamsi Hydraulics",
        "Hotel V.R SaiRam",
        "Apple Pharmacy & Clinic",
        "Sri Durga Fruit Juice",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come in under the roof",
      lead: "54-9-7/1, opposite Union Bank, 100 Feet Road, Autonagar, as Justdial writes it.",
      note: "The map files it under PSC Bose Road, near the Star Weigh Bridge. Ring 98852 55560 first.",
    },
  ],
  ending: { as: "roof", line: "Sun outside, shade within" },
  address: ["54-9-7/1, opposite Union Bank, 100 Feet Road", "Autonagar, Vijayawada 520007"],
  phone: { label: "98852 55560", href: "tel:+919885255560" },
  sources: [
    { label: "The firm's map listing", href: "https://www.openstreetmap.org/node/12991111283" },
    {
      label: "Justdial listing",
      href: "https://www.justdial.com/Vijayawada/Surya-Ultra-Nest-Roofing-Solutions-Opp-Union-Bank-Auto-Nagar/0866PX866-X866-210422190944-N6U7_BZDET",
    },
    {
      label: "The firm's IndiaMART listing",
      href: "https://www.indiamart.com/proddetail/dome-roof-sheet-23216040897.html",
    },
    { label: "Wikipedia on thatching", href: "https://en.wikipedia.org/wiki/Thatching" },
    {
      label: "Wikipedia on Mangalore tiles",
      href: "https://en.wikipedia.org/wiki/Mangalore_tiles",
    },
    {
      label: "Wikipedia on corrugated iron",
      href: "https://en.wikipedia.org/wiki/Corrugated_galvanised_iron",
    },
    {
      label: "Wikipedia on the Solar dynasty",
      href: "https://en.wikipedia.org/wiki/Solar_dynasty",
    },
  ],
};

export default story;
