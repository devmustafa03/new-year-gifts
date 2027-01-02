import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "panel",
  name: ["Mixoccasion", "Studios"],
  town: "Bhogpur",
  title: "Mixoccasion Studios, recording on Adampur Road, Bhogpur",
  description:
    "A recording studio on Adampur Road in Bhogpur. Punjab has an instrument with one string, which is all this page needs to get started.",
  intro: "A recording studio on Adampur Road in Bhogpur, Punjab.",
  action: { label: "Call the studio", href: "tel:+918528520011" },
  places: ["Fields around Bhogpur", "Bhogpur", "Along Adampur Road", "The studio's door"],
  sections: [
    {
      as: "years",
      id: "string",
      menu: "One string",
      on: "deep",
      title: "One string, and off it went",
      lead: "The tumbi is a stick, a gourd and a single metal string. Punjab has managed plenty with it.",
      chapters: [
        {
          year: "1952",
          title: "Into the microphone",
          text: [
            "Lal Chand Yamla Jatt, who made the tumbi popular in modern times, first recorded for His Master's Voice. He stayed with the label for life.",
          ],
          picture: {
            name: "tumbi",
            alt: "A long wooden instrument with a round gourd at one end and a single string",
            caption: "A tumbi, seen from end to end",
          },
        },
        {
          year: "1963",
          title: "A song that lasted",
          text: [
            "His discography dates “Das Main Ki Pyar Wichon Khatya” to this year. People were still remaking it more than fifty years later.",
          ],
        },
        {
          year: "Later",
          title: "Sampled",
          text: [
            "Panjabi MC borrowed from his music for the album Legalised. A good take gets around.",
          ],
        },
      ],
    },
    {
      as: "beside",
      id: "room",
      menu: "The room",
      on: "paper",
      title: "From the field to the fader",
      lead: "Bhogpur has a grain market and a sugar mill. On Adampur Road it also has somewhere to sing.",
      chapters: [
        {
          title: "Outside",
          text: ["Fields all round. A tune tried out here has plenty of room and no second take."],
          picture: {
            name: "wheat",
            alt: "Green wheat field with rows of bare young poplars under a pale sky",
            caption: "Wheat and young poplars in Punjab",
          },
        },
        {
          title: "Inside, a microphone",
          text: [
            "A recording starts when the room goes quiet. The microphone is not there to be polite about what comes next.",
          ],
          picture: {
            name: "microphone",
            alt: "Two studio microphones on stands, one green with a gold head and one blue",
            caption: "Two AKG condenser microphones",
          },
        },
        {
          title: "Then the desk",
          text: [
            "Voice, dhol and string arrive separately and leave as one song. Somebody has to decide who is louder.",
          ],
          picture: {
            name: "console",
            alt: "A large mixing desk with rows of knobs and sliders lit in orange",
            caption: "A mixing desk at a studio called Off the Wall",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "offer",
      menu: "The studio",
      on: "ground",
      title: "Mix it for the occasion",
      lead: "The name has a mix and an occasion in it. Punjab is rarely short of the second.",
      offers: [
        {
          name: "Audio recording",
          detail: "The map lists it as an audio studio. That is the trade.",
        },
        {
          name: "Adampur Road",
          detail: "Bhogpur, 144201. The railway station is about a kilometre off.",
        },
        {
          name: "Ring first",
          detail: "No opening hours are listed, and nobody likes walking in on a take.",
        },
        {
          name: "85285 20011",
          detail: "Bring the song. Humming down the line is at your own risk.",
        },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Bring your one good line",
      lead: "Adampur Road, Bhogpur, Punjab 144201.",
      note: "Ring 85285 20011 before setting out, to find a time when the room is free.",
    },
  ],
  ending: { as: "roof", line: "One more take" },
  address: ["Adampur Road", "Bhogpur, Punjab 144201"],
  phone: { label: "85285 20011", href: "tel:+918528520011" },
  sources: [
    { label: "The studio's map listing", href: "https://www.openstreetmap.org/node/14252194610" },
    { label: "Wikipedia on the tumbi", href: "https://en.wikipedia.org/wiki/Tumbi" },
    {
      label: "Wikipedia on Lal Chand Yamla Jatt",
      href: "https://en.wikipedia.org/wiki/Lal_Chand_Yamla_Jatt",
    },
    { label: "Wikipedia on Bhogpur", href: "https://en.wikipedia.org/wiki/Bhogpur" },
  ],
};

export default story;
