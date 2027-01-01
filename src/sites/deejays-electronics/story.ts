import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "window",
  name: ["Deejay's", "Electronics"],
  town: "Mapusa, Goa",
  title: "Deejay's Electronics, by the Maruti Temple in Mapusa",
  description:
    "An electronics shop in Mapusa with a radio sort of name, in the state whose first microphone is said to have sat in a coconut shell.",
  intro: "An electronics shop on Hutatma Vinayak Sapte Marg in Mapusa, by the Maruti Temple.",
  action: { label: "Call Deejay's", href: "tel:+918322952066" },
  places: ["North Goa and its rivers", "Mapusa", "The middle of town", "The shop's corner"],
  sections: [
    {
      as: "years",
      id: "air",
      menu: "On air",
      on: "deep",
      title: "The microphone was a coconut",
      lead: "Deejay is a radio sort of word. Goa's own radio story starts with half a coconut.",
      chapters: [
        {
          year: "1946",
          title: "Testing, testing",
          text: [
            "On 28 May a radio club in Goa made its first broadcast. The first makeshift microphone is said to have sat in a coconut shell.",
            "The station became Emissora de Goa, and talked mostly in Portuguese and Konkani.",
          ],
          picture: {
            name: "coconut-shell",
            alt: "Half a brown coconut shell with a jagged edge on a wet surface",
            caption: "A coconut shell, minus the microphone",
          },
        },
        {
          year: "1948",
          title: "Up the hill",
          text: [
            "The studio and transmitter moved to Altinho, a hill overlooking Panjim. Radio likes a high seat.",
          ],
          picture: {
            name: "panjim",
            alt: "A wide river with boats, a wooded far bank and treetops, seen from a window",
            caption: "The river at Panjim",
          },
        },
        {
          year: "1962",
          title: "A new name on the dial",
          text: ["On 10 January the station came back on the air as All India Radio."],
          picture: {
            name: "radio-1938",
            alt: "A wooden table radio with a woven front, a round dial and two knobs",
            caption: "A Philips set of 1938, in a Rotterdam radio museum",
          },
        },
      ],
    },
    {
      as: "beside",
      id: "inside",
      menu: "The parts",
      on: "paper",
      title: "It is usually one small part",
      lead: "Open any set and there is a crowd in there. It takes only one of them to stop the music.",
      chapters: [
        {
          title: "Behind the cloth",
          text: [
            "A speaker, a row of valves and a lot of wire. Radios of that age did not travel light.",
          ],
          picture: {
            name: "radio-inside",
            alt: "The inside of an old radio, with a round speaker, glass valves and wires",
            caption: "Inside a Philips radio of 1956",
          },
        },
        {
          title: "The quiet ones",
          text: [
            "Resistors have no moving parts and no fans. Somebody still has to know one from another.",
          ],
          picture: {
            name: "resistors",
            alt: "Four dark cylinder resistors with wire leads laid out on squared paper",
            caption: "Four resistors on squared paper",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "What to ask for",
      lead: "Directories file the shop under electronics, electrical goods and components.",
      offers: [
        {
          name: "Electronics",
          detail: "One reviewer praised the range of brands and the demonstrations.",
        },
        {
          name: "Cables and converters",
          detail: "For two machines that refuse to speak to each other. Bring the old cable.",
        },
        {
          name: "Components",
          detail: "For the repair that needs one thing the size of a grain of rice.",
        },
        {
          name: "A telephone",
          detail: "0832 295 2066. Ask whether it is in before crossing town.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Tune in from any direction",
      lead: "Every arrow points the true way from the shop's pin on the map.",
      stops: [
        ["Chacha Nehru Park", "Chacha Nehru Park"],
        ["Mapusa Post Office", "Post Office"],
        ["Dr. Ram Manohar Lohia Garden", "Lohia Garden"],
        ["Mapusa Police Station", "Police Station"],
        ["Mapusa Fire Station", "Fire Station"],
        ["Mapusa KTC Bus Stand", "KTC Bus Stand"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come in on this frequency",
      lead: "Shivsagar Apartment, near the Maruti Temple, on Hutatma Vinayak Sapte Marg.",
      note: "Ring before setting out: 0832 295 2066. Directories also print 0832 225 0009.",
    },
  ],
  ending: {
    as: "picture",
    line: "Stay tuned",
    picture: {
      name: "hutatma-chowk",
      alt: "A brick path between clipped hedges facing a tall hotel and a pink building",
      caption: "Hutatma Chowk, Mapusa",
    },
  },
  address: ["Shivsagar Apartment, near Maruti Temple", "Mapusa, Goa 403507"],
  phone: { label: "0832 295 2066", href: "tel:+918322952066" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4299401806" },
    {
      label: "Sulekha's listing and reviews",
      href: "https://www.sulekha.com/deejay-s-electronics-mapusa-goa-contact-address",
    },
    {
      label: "Shortwave Central on Goa's radio",
      href: "https://mt-shortwave.blogspot.com/2024/11/the-radio-history-of-goa-india.html",
    },
  ],
};

export default story;
