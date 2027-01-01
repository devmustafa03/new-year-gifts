import type { Story } from "@/story/story";

const story: Story = {
  theme: "spruce",
  photos: "natural",
  opening: "window",
  name: ["AWS", "Electronics"],
  town: "Jhitkiya, Singheshwar",
  title: "AWS Electronics, electronics repair at Jhitkiya, Singheshwar",
  description:
    "Electronics repair on NH106 at Jhitkiya, Singheshwar, open day and night by its map listing. No cloud involved.",
  intro: "An electronics repair shop on NH106 at Jhitkiya, Singheshwar, in Bihar.",
  light: { open: "Open now, and at every other hour, by its map listing." },
  action: { label: "Call the shop", href: "tel:+918092278346" },
  places: [
    "The green country round Madhepura",
    "Singheshwar and its fields",
    "Jhitkiya along the highway",
    "The repair shop's door",
  ],
  sections: [
    {
      as: "beside",
      id: "cloud",
      menu: "The name",
      on: "paper",
      title: "Not that AWS",
      lead: "Three letters, two very different addresses.",
      chapters: [
        {
          title: "One is a cloud",
          text: [
            "Amazon Web Services, a very large computing cloud, also goes by AWS. It has no connection with this shop.",
            "Nobody has ever carried a broken radio into it.",
          ],
          picture: {
            name: "cloud",
            alt: "A big white cumulus cloud against a deep blue sky",
            caption: "An ordinary cloud, for comparison",
          },
        },
        {
          title: "One is on NH106",
          text: [
            "This one has a door, a telephone and the sort of work that needs a pair of hands.",
            "Electronics go in unwell. The aim is that they come out talking.",
          ],
          picture: {
            name: "board",
            alt: "A circuit board crowded with coils, capacitors, metal heat fins and coloured wires",
            caption: "A circuit board from a computer monitor",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "bench",
      menu: "The bench",
      on: "ground",
      title: "Things you can hold",
      lead: "What the map says of the shop.",
      picture: {
        name: "meters",
        alt: "A hand holding a needle multimeter and a digital one side by side, with red and black leads",
        caption: "Two multimeters, old manners and new",
      },
      offers: [
        {
          name: "Electronics repair",
          detail: "The trade on the listing. Bring the patient.",
        },
        {
          name: "Day and night",
          detail: "Listed as open 24 hours, all seven days.",
        },
        {
          name: "A highway address",
          detail: "NH106 at Jhitkiya. Easy to tell an auto driver.",
        },
        {
          name: "A telephone",
          detail: "80922 78346. Say what stopped working, and when.",
        },
      ],
    },
    {
      as: "lit",
      id: "iron",
      on: "deep",
      title: "Warm work",
      text: "A soldering iron joins wire to board with a dab of molten metal. It is a small tool with a strong opinion about fingers.",
      picture: {
        name: "iron",
        alt: "An old electric soldering iron with a wooden handle, a cloth-covered lead and a two-pin plug",
        caption: "An old electric soldering iron",
      },
    },
    {
      as: "beside",
      id: "neighbour",
      menu: "Singheshwar",
      on: "paper",
      title: "The famous neighbour",
      lead: "Singheshwar was known long before anything needed a plug.",
      chapters: [
        {
          title: "Singheshwar Sthan",
          text: [
            "Legend holds that the sage Shringi set up the Shiva lingam in this temple.",
            "At Shivaratri a fair begins that runs for a month. The district counts it among the largest in the state.",
          ],
          picture: {
            name: "temple",
            alt: "A white temple with a tall conical spire above a courtyard ringed by blue and white pillars",
            caption: "Singheshwar Sthan, Madhepura district",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Down to earth directions",
      lead: "Each arrow points the true way from the door.",
      stops: [
        "Jhitkiya",
        ["Jan Nayak Karpuri Thakur Medical college and Hospital", "Medical college"],
        ["Madhepura", "Madhepura town"],
        ["Dauram Madhepura", "Dauram Madhepura station"],
        "Saharsa Junction",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "No password needed",
      lead: "NH106, Jhitkiya, Singheshwar.",
      note: "Open day and night by the map listing. For a late visit, ring 80922 78346 first.",
    },
  ],
  ending: { as: "roof", line: "Feet on the ground" },
  address: ["NH106, Jhitkiya", "Singheshwar, Bihar 852128"],
  phone: { label: "80922 78346", href: "tel:+918092278346" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13685012701" },
    {
      label: "Madhepura district on Singheshwar",
      href: "https://madhepura.nic.in/places-of-interest/",
    },
    {
      label: "Wikipedia on Amazon Web Services",
      href: "https://en.wikipedia.org/wiki/Amazon_Web_Services",
    },
  ],
};

export default story;
