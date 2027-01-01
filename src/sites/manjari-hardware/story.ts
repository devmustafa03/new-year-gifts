import type { Story } from "@/story/story";

const story: Story = {
  theme: "spruce",
  photos: "natural",
  opening: "window",
  name: ["Manjari", "Hardware"],
  town: "Araul, Kanpur district",
  title: "Manjari Hardware, a hardware shop in Araul",
  description:
    "A hardware shop in Araul on the Grand Trunk Road. Manjari means a cluster of blossoms, a soft name for a shop that deals in hard things.",
  intro: "A hardware shop in Araul, on the Grand Trunk Road in Kanpur district.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+917905051281" },
  places: ["The Ganga and its fields", "Araul and its roads", "Around Araul", "The hardware shop"],
  sections: [
    {
      as: "sheets",
      id: "name",
      menu: "The name",
      title: "Hardware, in flower",
      lead: "Manjari is Sanskrit for a cluster of blossoms. A gentle word to paint above a stock of iron.",
      chapters: [
        {
          title: "On the mango",
          text: [
            "Mango flowers arrive in crowds, on sprays that can run to forty centimetres. Each one is small, white and five petalled.",
          ],
          picture: {
            name: "mango-blossom",
            alt: "A branching spray of tiny pale mango flowers beside broad green leaves",
            caption: "Mango blossom in Umaria district, Madhya Pradesh",
          },
        },
        {
          title: "On the tulsi",
          text: [
            "The tulsi stacks its small flowers in rings up a slender spike. It is about as neat as a well sorted shelf.",
          ],
          picture: {
            name: "tulsi",
            alt: "An upright green spike of tulsi with rings of buds and small white flowers",
            caption: "A tulsi flower spike",
          },
        },
        {
          title: "On the potato",
          text: [
            "Potato farming matters in Araul, and the town is a hub for keeping potatoes cold. The crop flowers too, in white, pink, blue or purple.",
          ],
          picture: {
            name: "potato-flowers",
            alt: "A cluster of purple potato flowers with yellow centres among green leaves",
            caption: "Potato flowers, photographed in Ukraine",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "The less flowery side",
      lead: "Its Justdial listing files the shop under hardware dealers and plumbers.",
      picture: {
        name: "padlock",
        alt: "A large old iron padlock and two long keys on a yellow museum stand",
        caption: "A lock and keys in the Franz Mayer Museum, Mexico City",
      },
      offers: [
        {
          name: "Hardware",
          detail: "The small iron things a house notices only when one is missing.",
        },
        { name: "Plumbing", detail: "For water that has found its own plans." },
        { name: "A call ahead", detail: "79050 51281. Say the size before making the trip." },
        {
          name: "The old piece",
          detail: "Bring it along. It explains itself better than anyone can.",
        },
      ],
    },
    {
      as: "lit",
      id: "fields",
      on: "deep",
      title: "Potato country",
      text: "Farming, and potatoes above all, helps keep Araul going. Fields need pumps, sheds need latches, and somebody in town has to have the right bolt.",
      picture: {
        name: "potato-field",
        alt: "Long straight rows of young potato plants running toward trees under a pale sky",
        caption: "A potato field in India",
      },
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "paper",
      title: "Where the road goes",
      lead: "Araul sits on the Grand Trunk Road, with the Ganga alongside. Each arrow points the true way from the door.",
      stops: [["Aroul", "Araul station"], "Mani Mau", "Bilhaur", "Kannauj", "Bangarmau"],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Nine till eight, all week",
      lead: "Araul, Kanpur district. The map puts it by the highway, and Justdial says Kothi Road, near Indian Bank.",
      note: "These are the hours on its map listing. Ring 79050 51281 if coming from far.",
    },
  ],
  ending: { as: "roof", line: "Hard goods, soft name" },
  address: ["Kothi Road, Araul", "Kanpur, Uttar Pradesh 209202"],
  phone: { label: "79050 51281", href: "tel:+917905051281" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11549168519" },
    {
      label: "Justdial's Kanpur listings",
      href: "https://www.justdial.com/Kanpur/Plywood-Dealers/nct-10378472/page-3",
    },
    {
      label: "Wiktionary on manjari",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AE%E0%A4%9E%E0%A5%8D%E0%A4%9C%E0%A4%B0%E0%A5%80",
    },
    { label: "Wikipedia on Araul", href: "https://en.wikipedia.org/wiki/Araul" },
    { label: "Wikipedia on the mango", href: "https://en.wikipedia.org/wiki/Mango" },
    { label: "Wikipedia on tulsi", href: "https://en.wikipedia.org/wiki/Ocimum_tenuiflorum" },
    { label: "Wikipedia on the potato", href: "https://en.wikipedia.org/wiki/Potato" },
  ],
};

export default story;
