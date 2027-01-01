import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "sill",
  name: ["Zan Auto", "Sound"],
  town: "Marathahalli, Bengaluru",
  title: "Zan Auto Sound, car audio on the Outer Ring Road",
  description:
    "Car audio and stereo repair at 95/3 Outer Ring Road, Marathahalli, on a road that gives a driver plenty of time to listen.",
  intro: "Car audio and stereo repair on the Outer Ring Road at Marathahalli, Bengaluru.",
  action: { label: "Call the shop", href: "tel:+918065838277" },
  places: [
    "Bengaluru and its lakes",
    "East Bengaluru",
    "Along the Outer Ring Road",
    "The shop's door",
  ],
  sections: [
    {
      as: "lit",
      id: "road",
      menu: "The road",
      on: "deep",
      title: "Sixty kilometres of listening",
      text: "The Outer Ring Road was meant to keep trucks out of the middle of town. The town has since come out to meet it, and anyone on it has time for a whole album.",
      picture: {
        name: "ring-road-dusk",
        alt: "Red and white trails of traffic along a sunken road at night",
        caption: "The ring road from Marathahalli bridge, 2011",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Something to hear on the way",
      lead: "What the shop lists for the inside of a car.",
      offers: [
        { name: "Car audio", detail: "The one part of a jam that can be turned up." },
        { name: "Stereo repair", detail: "For the one that has gone quiet at the worst signal." },
        { name: "Car docks", detail: "A place for the thing that holds the playlist." },
        { name: "Accessories", detail: "The smaller pieces that go with a car's music player." },
      ],
    },
    {
      as: "years",
      id: "loud",
      menu: "Loud years",
      on: "ground",
      title: "A short history of being heard",
      lead: "A parked car, a jet and a shop on the ring road.",
      chapters: [
        {
          year: "1930",
          title: "Parked at the pier",
          text: [
            "Paul Galvin's firm was not signed up for a radio show in Atlantic City. He parked by the pier, added loudspeakers and let the car radio do the inviting.",
            "His name for it, Motorola, was meant to suggest sound in motion.",
          ],
          picture: {
            name: "steel-pier",
            alt: "Tinted postcard of people on a beach beside a long pier with white buildings",
            caption: "Atlantic City's Steel Pier, on an old postcard",
          },
        },
        {
          year: "1961",
          title: "A louder neighbour",
          text: [
            "The HF-24 Marut, a jet named for storm gods, first flew. Some say Marathahalli took its name from it.",
            "The village has an older stone to argue with, so treat that one as talk.",
          ],
          picture: {
            name: "marut",
            alt: "A jet in brown and sand camouflage, lettered Marut, standing on a paved apron",
            caption: "An HF-24 Marut on the ground",
          },
        },
        {
          year: "2005",
          title: "The shop",
          text: [
            "Zan Auto Sound has been at car sound since this year, by its Justdial listing. No jet engines involved.",
          ],
          picture: {
            name: "bridge-area",
            alt: "A bus, a truck and cars on a wide sunken road with shop signs above its walls",
            caption: "The ring road by Marathahalli bridge, 2008",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "If you miss the turn",
      lead: "Every arrow points the true way from the shop's door.",
      stops: [
        "Paradise Biryani",
        "Kotak Mahindra Bank",
        "Jeevika Hospital",
        ["Government Lower Primary School", "Primary school"],
        ["Chinnappanahalli Lake", "The lake"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Pull in at 95/3",
      lead: "95/3 Outer Ring Road, Marathahalli.",
      note: "Ring before setting out, on 080 6583 8277. Another listing gives 98860 95961.",
    },
  ],
  ending: { as: "roof", line: "Drive on, a little louder" },
  address: ["95/3 Outer Ring Road", "Marathahalli, Bengaluru 560037"],
  phone: { label: "080 6583 8277", href: "tel:+918065838277" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/1024500714" },
    { label: "The shop on IndiaMART", href: "https://www.indiamart.com/zan-auto-sound/" },
    {
      label: "The shop on Justdial",
      href: "https://www.justdial.com/Bangalore/Zan-Auto-Sound-Next-Ot-Malgudi-Dhaba-Restaurant-Marathahalli/080PXX80-XX80-110509170215-Z3T4_BZDET",
    },
    {
      label: "Wikipedia on the Outer Ring Road",
      href: "https://en.wikipedia.org/wiki/Outer_Ring_Road,_Bengaluru",
    },
    {
      label: "Motorola Solutions on the car radio",
      href: "https://www.motorolasolutions.com/en_us/about/history/explore-motorola-heritage/sound-motion.html",
    },
    {
      label: "Wikipedia on the HF-24 Marut",
      href: "https://en.wikipedia.org/wiki/HAL_HF-24_Marut",
    },
    {
      label: "Bengaluru Roadies on Marathahalli",
      href: "https://blrroadies.substack.com/p/the-bengaluru-roadies-28-marathahalli",
    },
  ],
};

export default story;
