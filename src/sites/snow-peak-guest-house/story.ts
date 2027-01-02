import type { Story } from "@/story/story";

const story: Story = {
  theme: "mustard",
  photos: "natural",
  opening: "banner",
  name: ["Snow Peak", "Guest House"],
  town: "Pahalgam, Kashmir",
  title: "Snow Peak Guest House on Chandanwari Road, Pahalgam",
  description:
    "A nine room guest house in Pahalgam, Kashmir, and the snow peak up the valley: Kolahoi, whose local name is read as a cat or a goddess.",
  intro: "A guest house of nine rooms on Chandanwari Road in Pahalgam, Kashmir.",
  action: { label: "Call the guest house", href: "tel:+911936243155" },
  places: ["The mountains", "The Lidder valley", "Pahalgam", "The guest house door"],
  sections: [
    {
      as: "beside",
      id: "peak",
      menu: "The peak",
      on: "paper",
      title: "The peak is a cat, or a goddess",
      lead: "Kolahoi is about 15 km off. Its local name is read as Illuminated Cat, or as Goddess of Light.",
      chapters: [
        {
          title: "5,425 metres of it",
          text: [
            "A pyramid of rock with ice falls and ice fields at its foot. It was first climbed in 1912, by Dr Ernest Neve and Kenneth Mason.",
          ],
          picture: {
            name: "kolahoi",
            alt: "A pointed rocky summit above a broad glacier under a cloudy blue sky",
            caption: "Mount Kolahoi and its glacier from the north",
          },
        },
        {
          title: "Then it comes down",
          text: [
            "The Kolahoi glacier is the main source of the Lidder. The river runs past Pahalgam and on to join the Jhelum near Khanabal.",
          ],
          picture: {
            name: "lidder",
            alt: "A pale green river rushing between stony banks and trees towards mountains",
            caption: "The Lidder at Pahalgam",
          },
        },
        {
          title: "Village of the shepherds",
          text: [
            "That is what Pahalgam means in Kashmiri. Anyone who cannot sleep will find there is a tradition of things to count.",
          ],
          picture: {
            name: "sheep",
            alt: "A flock of sheep grazing on a stony river bank below wooded hills",
            caption: "Sheep on the banks of the Lidder",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "house",
      menu: "The rooms",
      on: "deep",
      title: "Nine rooms below the snow",
      lead: "The peak does the scenery. The guest house does the indoor part.",
      offers: [
        { name: "Nine rooms", detail: "Few enough to count without waking a single sheep." },
        { name: "Internet, free", detail: "By its map listing, for sending home the mountains." },
        { name: "Chandanwari Road", detail: "The address to give the driver." },
        { name: "A telephone", detail: "01936 243155. Ask about rooms, rates and the weather." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way is the peak?",
      lead: "Each arrow points the true way from the door. The last one is a long walk.",
      stops: [
        ["Pahalgam", "Pahalgam town"],
        ["Pahalgam Club & Convention Centre", "Pahalgam Club"],
        "Gaurishankar Temple",
        ["Aru", "Aru village"],
        "Kolahoi Peak",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Base camp for a good night",
      lead: "Chandanwari Road, Pahalgam 192126.",
      note: "Coming over the hills? Ring ahead on 01936 243155.",
    },
  ],
  ending: {
    as: "picture",
    line: "Sleep under the snow peak",
    picture: {
      name: "aru",
      alt: "A stream through green meadow with pine trees and snowy mountains behind",
      caption: "Aru, up the Lidder valley",
    },
  },
  address: ["Chandanwari Road", "Pahalgam, Jammu and Kashmir 192126"],
  phone: { label: "01936 243155", href: "tel:+911936243155" },
  sources: [
    {
      label: "The guest house's map listing",
      href: "https://www.openstreetmap.org/node/10989550837",
    },
    {
      label: "Trip.com listing",
      href: "https://in.trip.com/hotels/pahalgam-hotel-detail-28516390/snow-peak-guest-house/",
    },
    { label: "Wikipedia on Pahalgam", href: "https://en.wikipedia.org/wiki/Pahalgam" },
    { label: "Wikipedia on Kolahoi Peak", href: "https://en.wikipedia.org/wiki/Kolahoi_Peak" },
    {
      label: "Ernest Neve on climbing Kolahoi",
      href: "https://www.himalayanclub.org/hj/12/10/memories-of-early-kashmir-climbing/",
    },
    {
      label: "Kashmir Network on its local name",
      href: "https://kashmirnetwork.com/justju/?page_id=173",
    },
  ],
};

export default story;
