import type { Story } from "@/story/story";

const story: Story = {
  theme: "slate",
  photos: "natural",
  opening: "panel",
  name: ["Sri Satyanarayana", "Swami Medical"],
  town: "Manuguru",
  title: "Sri Satyanarayana Swami Medical, chemist on Main Road, Manuguru",
  description:
    "A chemist on Main Road in Manuguru. After the Sri, the name on the board starts with the word for truth, so this page keeps to what can be checked.",
  intro: "A chemist on Main Road in Manuguru, the coal town by the Godavari.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Find the counter", href: "#visit" },
  places: ["The Godavari country", "Manuguru", "Around Main Road", "The chemist's door"],
  sections: [
    {
      as: "beside",
      id: "truth",
      menu: "Under the town",
      on: "paper",
      title: "It begins with truth",
      lead: "Satyanarayana is a form of Vishnu, and satya means truth. So here is the true story of the ground underfoot.",
      chapters: [
        {
          title: "The ground is black",
          text: [
            "Manuguru has Singareni coal mines. They are opencast, so the town does not have to take anyone's word for what lies underneath.",
          ],
          picture: {
            name: "mine-bank",
            alt: "The stepped bank of an opencast coal mine, with machines on top and hills behind",
            caption: "Singareni opencast coal mines at Manuguru",
          },
        },
        {
          title: "Some of it flies",
          text: [
            "A ropeway carries coal from the Manuguru mine to the heavy water plant at Aswapuram. It sounds made up. It isn't.",
          ],
          picture: {
            name: "mine-terraces",
            alt: "Wide terraces of an opencast coal mine under a pale sky",
            caption: "Another view of the opencast mines at Manuguru",
          },
        },
        {
          title: "Coal and a river",
          text: [
            "The plant was put here to be near the Singareni coal and the Godavari. It was commissioned in December 1991.",
          ],
          picture: {
            name: "river",
            alt: "A very wide river with grass at the near bank and hills across the water",
            caption: "The Godavari at Parnashala",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "True things about the counter",
      lead: "No tall tales. A chemist has enough to read already.",
      offers: [
        {
          name: "Medicines",
          detail: "It is a chemist. That one was easy to check.",
        },
        {
          name: "Your prescription",
          detail: "Bring the paper. Memory is a fine thing, but paper spells better.",
        },
        {
          name: "Ten to ten",
          detail: "Every day of the week, by its map listing.",
        },
        {
          name: "Hospitals close by",
          detail: "The map marks Sri Pragathi Hospital 42 metres from the door.",
        },
      ],
    },
    {
      as: "signpost",
      id: "way",
      menu: "Which way",
      on: "paper",
      title: "Every arrow tells the truth",
      lead: "Each points the true way from the door. One cinema even shares the first word.",
      stops: [
        "Sri Pragathi Hospital",
        "Sravya Nursing Home",
        ["Satya Bhaskara", "Satya Bhaskara cinema"],
        ["Seetha Rama", "Seetha Rama cinema"],
        "Manuguru cheruvu",
      ],
    },
    {
      as: "lit",
      id: "board",
      on: "deep",
      title: "Said three times",
      text: "The station board gives the town's name in Telugu, English and Hindi. When something is true, it bears repeating.",
      picture: {
        name: "station",
        alt: "An electric locomotive beside a yellow station board reading Manuguru in three scripts",
        caption: "Manuguru station",
      },
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "And here is the door",
      lead: "8-1-85 Main Road, Manuguru.",
      note: "Listed as open from 10 in the morning to 10 at night, every day.",
    },
  ],
  ending: { as: "roof", line: "And that is the truth" },
  address: ["8-1-85 Main Road", "Manuguru, Telangana 507117"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4564666792" },
    { label: "Wikipedia on Satyanarayana", href: "https://en.wikipedia.org/wiki/Satyanarayana" },
    {
      label: "Wiktionary on satyamu",
      href: "https://en.wiktionary.org/wiki/%E0%B0%B8%E0%B0%A4%E0%B1%8D%E0%B0%AF%E0%B0%AE%E0%B1%81",
    },
    { label: "Wikipedia on Manuguru", href: "https://en.wikipedia.org/wiki/Manuguru" },
    {
      label: "Wikipedia on the Heavy Water Board",
      href: "https://en.wikipedia.org/wiki/Heavy_Water_Board",
    },
    { label: "Wikipedia on Aswapuram", href: "https://en.wikipedia.org/wiki/Aswapuram" },
  ],
};

export default story;
