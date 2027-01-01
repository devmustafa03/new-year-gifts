import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  photos: "natural",
  opening: "window",
  name: ["Kailash", "Chemist & Druggist"],
  town: "Moti Bagh, New Delhi",
  title: "Kailash Chemist & Druggist, Basrurkar Market, Moti Bagh",
  description:
    "Shop No. 1 in Basrurkar Market, Moti Bagh. A chemist listed for medicines for people and for animals, with three phone numbers.",
  intro: "A chemist at Shop No. 1, Basrurkar Market, Moti Bagh, New Delhi.",
  action: { label: "Call the chemist", href: "tel:+919650554494" },
  places: ["New Delhi", "Moti Bagh and its trees", "Around Basrurkar Market", "Shop No. 1"],
  sections: [
    {
      as: "sheets",
      id: "patients",
      menu: "Who it's for",
      on: "paper",
      title: "Not every patient has two legs",
      lead: "The directory entry says it plainly: human drugs, veterinary drugs and cosmetics.",
      chapters: [
        {
          title: "The patient who won't sit",
          text: [
            "A dog cannot say where it hurts, and will not carry its own prescription. Somebody has to do both, and then come to the counter.",
          ],
          picture: {
            name: "dog",
            alt: "Close view of a white and tan dog looking straight at the camera",
            caption: "A street dog in Howrah",
          },
        },
        {
          title: "The patient who won't come",
          text: [
            "A cat has never once agreed to visit a chemist. This one is busy. Its person can ring ahead and ask what is in.",
          ],
          picture: {
            name: "cat",
            alt: "A ginger cat stretched out asleep on a rusty corrugated roof",
            caption: "A cat on a market roof in Old Delhi",
          },
        },
        {
          title: "Even the map noticed",
          text: [
            "One map files this chemist as a pet shop. People with colds may go in all the same. They are very much on the list.",
          ],
          picture: {
            name: "dog-asleep",
            alt: "A brown dog curled up tight and resting on paving stones",
            caption: "A street dog in Pune, off duty",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "ground",
      title: "Across one counter",
      lead: "As its listings describe it. Bring the prescription, whoever it is for.",
      offers: [
        { name: "Medicines for people", detail: "Tablets, capsules, syrups and injections." },
        { name: "Medicines for animals", detail: "Veterinary drugs. The owner does the talking." },
        { name: "Cosmetics", detail: "For the patient who is feeling much better." },
        {
          name: "Three phone numbers",
          detail: "96505 54494, 96509 70189 and 93197 78020. One of them should get through.",
        },
      ],
    },
    {
      as: "beside",
      id: "market",
      menu: "The market",
      on: "deep",
      title: "Shop No. 1",
      lead: "Moti Bagh has two main markets, and this is the first door of one of them, at least by number.",
      chapters: [
        {
          title: "A colony named for a garden",
          text: [
            "Bagh is a garden, and the quarter takes its name from an old one. The market is called Basrurkar. The other main market is Begum Zaidi's.",
          ],
          picture: {
            name: "colony-road",
            alt: "A quiet tree lined road with an iron railing in hazy morning light",
            caption: "A road in the Railway Board Colony, Moti Bagh",
          },
        },
        {
          title: "Small trains nearby",
          text: [
            "The National Rail Museum is about half a kilometre off. Its little engines are a fine reward for anyone who was brave about a syrup.",
          ],
          picture: {
            name: "toy-engine",
            alt: "A small green locomotive with a copper topped chimney standing under trees",
            caption: "A toy train engine at the National Rail Museum",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "way",
      on: "paper",
      title: "Which way from the door",
      lead: "Every arrow points the true way from Shop No. 1.",
      stops: [
        "Tikona Park",
        "South Campus Police Station",
        ["Sir M. Vishweshwaraiah Moti Bagh", "Moti Bagh metro"],
        "National Rail Museum",
        "Safdarjung Hospital",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "ground",
      title: "First shop, easy to say",
      lead: "Shop No. 1, Basrurkar Market. Even a worried pet owner can remember that.",
      note: "No opening hours could be found, so ring before setting out: 96505 54494. The map marks wheelchair access as limited.",
    },
  ],
  ending: { as: "wall", line: "Good health, on any legs" },
  address: ["Shop No. 1, Basrurkar Market", "Moti Bagh, New Delhi 110021"],
  phone: { label: "96505 54494", href: "tel:+919650554494" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13042880734" },
    {
      label: "Maps of India on the shop",
      href: "https://www.mapsofindia.com/whitepages/businesses/index/Kailashchemistdruggist",
    },
    {
      label: "The shop on TradeIndia",
      href: "https://www.tradeindia.com/kailash-chemist-druggist-25461504/",
    },
    { label: "Wikipedia on Moti Bagh", href: "https://en.wikipedia.org/wiki/Moti_Bagh" },
  ],
};

export default story;
