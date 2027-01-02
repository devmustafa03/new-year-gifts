import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "sill",
  name: ["Shiva Ganga", "Comforts"],
  town: "Balepet, Bengaluru",
  title: "Shiva Ganga Comforts, Hospital Road, Bengaluru",
  description:
    "A hotel at 71 Hospital Road in Balepet, Bengaluru. A hill called Shivagange shows a different shape from each side, and this page climbs it.",
  intro: "A hotel at 71 Hospital Road, in Balepet, part of old Bengaluru.",
  action: { label: "Call the hotel", href: "tel:+918022254347" },
  places: ["Bengaluru", "The old city", "Balepet", "The hotel's door"],
  sections: [
    {
      as: "beside",
      id: "hill",
      menu: "The hill",
      on: "paper",
      title: "One name, and a hill to match",
      lead: "Shivagange is a peak of 1,368 metres, 54 kilometres from Bengaluru, to the north west.",
      chapters: [
        {
          title: "East and west",
          text: [
            "Seen from the east, the hill is said to look like a bull. Seen from the west, like Ganesha. It has not moved. Only the visitor has.",
          ],
          picture: {
            name: "hill",
            alt: "A rocky hill rising above flat green fields and pools under a cloudy sky",
            caption: "The Shivagange hills from the plain",
          },
        },
        {
          title: "North and south",
          text: [
            "From the north it is read as a serpent, from the south as a linga. That is four portraits from one rock.",
          ],
          picture: {
            name: "mantapa",
            alt: "A small pillared stone hall built on a slope among large boulders",
            caption: "Stonework at Shivagange",
          },
        },
        {
          title: "The founder's repairs",
          text: [
            "Kempe Gowda, who founded Bengaluru, also strengthened the fortifications on this hill.",
          ],
          picture: {
            name: "steps",
            alt: "Stone steps with railings climbing between large boulders",
            caption: "Steps up the Shivagange hills",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "ganga",
      menu: "The name",
      on: "deep",
      title: "Or it may be the river",
      text: "A spring near the hill is called Ganga, and gives the place half its name. The words also recall Shiva receiving the river Ganga in his hair.",
      picture: {
        name: "ganga",
        alt: "Painting of Shiva seated as a great sweep of white water passes through his hair",
        caption: "Shiva receives the Ganga, painted at Guler about 1740",
      },
    },
    {
      as: "ledger",
      id: "stay",
      menu: "The stay",
      on: "paper",
      title: "Comforts, no climbing needed",
      lead: "The name may point at a hill. The door is on a flat city road.",
      offers: [
        { name: "71 Hospital Road", detail: "In Balepet. Listings add: next to Swagath Hotel." },
        { name: "A landline", detail: "080 2225 4347. Ask about rooms and rates." },
        { name: "A mobile", detail: "98805 66352, for the guest still finding the way." },
        { name: "A place to stop", detail: "After a long day in the city, a bed beats a summit." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Bangles, drums and buses",
      lead: "Balepet is named for its sellers of bangles and musical instruments. Here is what is near.",
      stops: [
        ["Sri Adinatha Digambar Jain Temple", "Adinatha Jain Temple"],
        "Ganesha Temple",
        ["Upparpet Traffic Police Station", "Traffic police"],
        ["Nadaprabhu Kempegowda Station, Majestic (Green Line)", "Majestic metro"],
        ["KSRTC Bus Terminal 1", "KSRTC bus terminal"],
        ["Lokmanya Tilak Park", "Tilak Park"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Your own side of the hill",
      lead: "71 Hospital Road, Balepet, Bengaluru.",
      note: "Arriving late? Ring ahead: 080 2225 4347.",
    },
  ],
  ending: { as: "roof", line: "Every side a welcome" },
  address: ["71 Hospital Road, Balepet", "Bengaluru, Karnataka 560053"],
  phone: { label: "080 2225 4347", href: "tel:+918022254347" },
  sources: [
    { label: "The hotel's map listing", href: "https://www.openstreetmap.org/node/13483468599" },
    {
      label: "TheTripGuide listing",
      href: "https://thetripguide.in/hotels/bengaluru/shivaganga-comforts",
    },
    { label: "Wikipedia on Shivagange", href: "https://en.wikipedia.org/wiki/Shivagange" },
    {
      label: "Wikipedia on the areas of the pete",
      href: "https://en.wikipedia.org/wiki/List_of_areas_in_Bengaluru_Pete",
    },
  ],
};

export default story;
