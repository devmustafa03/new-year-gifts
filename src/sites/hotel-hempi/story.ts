import type { Story } from "@/story/story";

const house = {
  name: "mud-house",
  alt: "A low house with a thatched roof, green walls and a covered front, with two hens outside",
  caption: "A Karbi mud house",
};

const story: Story = {
  theme: "marquee",
  photos: "natural",
  opening: "window",
  name: ["Hotel", "Hempi"],
  town: "Diphu, Karbi Anglong",
  title: "Hotel Hempi on the Diphu Manja Road, Diphu",
  description:
    "Hotel Hempi at Birla on the Diphu Manja Road. In Karbi, hempi means the main house, and guests of the house sleep indoors.",
  intro: "A hotel with a restaurant at Birla, on the Diphu Manja Road in Diphu.",
  action: { label: "Call the hotel", href: "tel:+919395494523" },
  places: ["The hills of Karbi Anglong", "Diphu", "Along the Manja Road", "The hotel's roof"],
  sections: [
    {
      as: "sheets",
      id: "house",
      menu: "The name",
      on: "paper",
      title: "Hempi, the main house",
      lead: "In Karbi, hem is a house, and the hempi is the main one. A fine thing to call a hotel.",
      chapters: [
        {
          title: "Facing the gate",
          text: [
            "The hempi traditionally stands at the back of the compound, looking at the entrance, so it sees who is coming.",
          ],
          picture: house,
        },
        {
          title: "Guests sleep inside",
          text: [
            "In front is an open platform, good for the day's work. By the house rule, neither family nor guest is made to sleep out there. A hotel could hardly ask for a better ancestor.",
          ],
          picture: {
            name: "landscape",
            alt: "Forested hills running to a blue horizon under a clear sky with a few small clouds",
            caption: "Hills in Karbi Anglong",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "inside",
      menu: "Inside",
      on: "field",
      title: "What is under this roof",
      lead: "As the booking listings tell it.",
      offers: [
        { name: "Rooms", detail: "Air-conditioned, and firmly indoors." },
        { name: "A restaurant", detail: "Indian and Chinese cooking, and seafood in the hills." },
        {
          name: "A terrace",
          detail: "The nearest thing to a front platform. Sleep inside anyway.",
        },
        { name: "Free Wi-Fi", detail: "To tell people at home that you have arrived." },
        { name: "Free parking", detail: "The car may sleep outside. Only the car." },
      ],
    },
    {
      as: "strip",
      id: "road",
      menu: "The road up",
      on: "deep",
      title: "Come up to Diphu",
      lead: "The town sits on a hilly plateau. By road it is about 270 kilometres from Guwahati.",
      chapters: [
        {
          title: "By train",
          text: [
            "Diphu station is on the line from Lumding to Dibrugarh, a little over four kilometres from the hotel.",
          ],
          picture: {
            name: "station",
            alt: "Railway tracks running between two platforms with blue and white roofs",
            caption: "Diphu railway station",
          },
        },
        {
          title: "A day out",
          text: ["Manja, at the other end of the road in the hotel's address, has a waterfall."],
          picture: {
            name: "waterfall",
            alt: "White water tumbling over rocks between green trees into a pool",
            caption: "Langvoku waterfall, Manja",
          },
        },
        {
          title: "In February",
          text: ["The Karbi Youth Festival fills Taralangso, in Diphu, from the 15th to the 19th."],
          picture: {
            name: "diphu-hills",
            alt: "A wooded hill reflected in still water under a grey clouded sky",
            caption: "The Diphu hills",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Out of the front door",
      lead: "Every arrow points the true way from the hotel.",
      on: "paper",
      stops: [
        "Diphu River",
        ["Diphu", "Diphu town"],
        "Manja",
        ["East Karbi Anglong WLS", "East Karbi Anglong sanctuary"],
        ["Marat Longri WLS", "Marat Longri sanctuary"],
        "Dimapur",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "On the Manja Road",
      lead: "At Birla, near the Bharat Petrol Pump, Diphu.",
      note: "Coming for the festival in February? Ring early for a room: 93954 94523.",
    },
  ],
  ending: { as: "roof", line: "Come in, sleep inside" },
  address: ["Diphu Manja Road, Birla", "Diphu, Assam 782460"],
  phone: { label: "93954 94523", href: "tel:+919395494523" },
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/12799040601" },
    { label: "The hotel's Facebook page", href: "https://www.facebook.com/HotelHempi/" },
    { label: "Stay Magnifico on Diphu", href: "https://staymagnifico.com/town/diphu" },
    {
      label: "The Karbi house and its rules",
      href: "https://karbi.wordpress.com/2006/12/17/the-house-and-its-rules/",
    },
    { label: "Wikipedia on Diphu", href: "https://en.wikipedia.org/wiki/Diphu" },
    {
      label: "Wikipedia on the Karbi Youth Festival",
      href: "https://en.wikipedia.org/wiki/Karbi_Youth_Festival",
    },
  ],
};

export default story;
