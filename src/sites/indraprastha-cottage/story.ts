import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "sill",
  name: ["Indraprastha", "Cottage"],
  town: "Dhungri, Manali",
  title: "Indraprastha Cottage, a guest house at Dhungri, Manali",
  description:
    "A guest house at Dhungri near the Hadimba temple in Manali. Its name is the city of the Pandavas, and its neighbour married one of them.",
  intro: "A guest house at Dhungri in Manali, a walk from the Hadimba temple.",
  light: { open: "Open now, and by its map listing at every hour." },
  action: { label: "Call the cottage", href: "tel:+917266050000" },
  places: [
    "Manali's valley and its snow",
    "Manali along the Beas",
    "Dhungri village",
    "The cottage's roof",
  ],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "The name has a neighbour",
      lead: "One epic joins this cottage's name to the temple up among the cedars.",
      chapters: [
        {
          title: "A city",
          text: [
            "In the Mahabharata, Indraprastha is the capital of the Pandavas. The name means the city, or the plain, of Indra.",
            "Delhi's Purana Qila is often taken for its site, though digging has not turned up the epic city.",
          ],
          picture: {
            name: "old-fort",
            alt: "Old sepia photograph of a ruined stone fort with bastions on a low mound",
            caption: "An old photograph of a fort at Delhi",
          },
        },
        {
          title: "A marriage",
          text: [
            "Bhima, one of the five Pandavas, married Hidimbi, whom Manali knows as Hadimba Devi. Their son Ghatotkacha has a shrine beside her temple.",
          ],
          picture: {
            name: "temple",
            alt: "A wooden temple with tiered roofs in a forest of tall cedars",
            caption: "The Hadimba temple at Manali",
          },
        },
        {
          title: "A temple",
          text: [
            "Maharaja Bahadur Singh had it built in 1553. Three roofs of timber tiles and one of brass rise among the cedars, above carved doors.",
          ],
          picture: {
            name: "carved-pillar",
            alt: "A weathered wooden pillar carved with rows of square flower patterns",
            caption: "Carving on a pillar of the Hidimba Devi temple",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "rooms",
      menu: "The rooms",
      on: "deep",
      title: "Quarters, if not a palace",
      lead: "The Pandavas had a capital. The listing for this one has rooms, a lawn and a bonfire.",
      offers: [
        {
          name: "Standard rooms",
          detail: "Listed with a kitchen, for those who travel with recipes.",
        },
        { name: "Cottage rooms", detail: "Each with its own washroom attached." },
        {
          name: "A lawn",
          detail: "For sitting still. Guests write of the quiet and the mountain view.",
        },
        { name: "A bonfire", detail: "Ask for it when you ring. The evenings will explain why." },
        { name: "Parking", detail: "Listed, which in Manali is worth a line of its own." },
      ],
    },
    {
      as: "sheets",
      id: "walk",
      menu: "The walk",
      title: "Through the deodars",
      chapters: [
        {
          title: "To the neighbour",
          text: [
            "The temple is about six hundred metres off, as the map measures it, in a forest of cedars. Walk quietly. It is a place of worship first.",
          ],
          picture: {
            name: "forest-path",
            alt: "A paved path running between railings through tall cedar trees",
            caption: "The path at the Hadimba temple, 2022",
          },
        },
        {
          title: "And back",
          text: [
            "Guests write of a quiet spot away from the crowd, with a morning view of the mountains.",
          ],
          picture: {
            name: "hills",
            alt: "Steep green mountain slopes under heavy white cloud",
            caption: "Cloud on the mountains at Manali",
          },
        },
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "No hour is too late",
      lead: "On the Hadimba temple side of Manali, at Dhungri village.",
      note: "The map listing says open at all hours. Ring 72660 50000 before a late arrival.",
    },
  ],
  ending: { as: "wall", line: "A capital place to sleep" },
  address: ["Hadimba Road, Dhungri", "Manali, Himachal Pradesh 175131"],
  phone: { label: "72660 50000", href: "tel:+917266050000" },
  sources: [
    { label: "The cottage's map listing", href: "https://www.openstreetmap.org/node/5400354921" },
    {
      label: "Cleartrip on Indraprastha Cottage",
      href: "https://www.cleartrip.com/hotels/details/indraprastha-cottage-manali-389069",
    },
    { label: "Wikipedia on Indraprastha", href: "https://en.wikipedia.org/wiki/Indraprastha" },
    {
      label: "Wikipedia on the Hidimba Devi Temple",
      href: "https://en.wikipedia.org/wiki/Hidimba_Devi_Temple",
    },
  ],
};

export default story;
