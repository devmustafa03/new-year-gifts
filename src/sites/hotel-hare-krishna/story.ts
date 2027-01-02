import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  photos: "natural",
  opening: "window",
  name: ["Hotel", "Hare Krishna"],
  town: "Orchha",
  title: "Hotel Hare Krishna, Laxmi Temple Road, Orchha",
  description:
    "A hotel in Shyam Colony, Orchha, behind the Ram Raja Temple, in a town whose best known story begins with a devotee of Krishna and a devotee of Ram.",
  intro: "A hotel in Shyam Colony, Orchha, behind the Ram Raja Temple.",
  light: { open: "Open now, and by its map listing at every other hour too." },
  action: { label: "Call the hotel", href: "tel:+919893447392" },
  places: ["Orchha and the Betwa", "The old town", "Around Shyam Colony", "The hotel's door"],
  sections: [
    {
      as: "beside",
      id: "household",
      menu: "The story",
      on: "paper",
      title: "Krishna and Ram, one household",
      lead: "As Orchha tells it, its king was devoted to Krishna and its queen to Ram. That made travel plans hard.",
      chapters: [
        {
          title: "Mathura or Ayodhya",
          text: [
            "King Madhukar Shah wished to go to Mathura. Queen Ganesh Kunwari wished to go to Ayodhya, and to Ayodhya she went, to bring Ram home.",
          ],
          picture: {
            name: "chaturbhuj",
            alt: "Tall stone temple spires against a pink evening sky",
            caption: "Chaturbhuj Temple, meant to receive him",
          },
        },
        {
          title: "He stayed in the palace",
          text: [
            "By the tradition, Ram came on terms: he would rule, and stay where first set down. The queen kept him overnight in her palace. The palace is now his temple.",
          ],
          picture: {
            name: "ram-raja",
            alt: "A large cream palace with four domed towers around courtyards, seen from above",
            caption: "Ram Raja Temple, the former palace",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "guard",
      on: "deep",
      title: "A neighbour with a guard",
      text: "Ram is worshipped here as a king, and police hold a guard of honour for him every day. Guests of the hotel have a king for a neighbour. Not many front doors can say that.",
      picture: {
        name: "lakshmi",
        alt: "A ceiling painting of Krishna playing the flute under a tree, among women and peacocks",
        caption: "Krishna, painted in Orchha's Lakshmi temple",
      },
    },
    {
      as: "ledger",
      id: "stay",
      menu: "The stay",
      on: "paper",
      title: "Somewhere to put your shoes",
      lead: "What the hotel's booking listings offer a visitor.",
      offers: [
        { name: "Rooms", detail: "Each with its own bathroom and shower." },
        { name: "A terrace", detail: "For sitting down after all that looking up." },
        { name: "A desk that stays up", detail: "Reception is listed as open day and night." },
        { name: "Wi-Fi and parking", detail: "For the photographs, and for whatever brought you." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Nearby",
      title: "All the neighbours, by arrow",
      lead: "Each one points the true way from the hotel's door.",
      stops: [
        ["Ram-Raja", "Ram Raja Temple"],
        ["Chatturbhuja Mandir", "Chaturbhuj Temple"],
        ["Lakshmi-Narayan Temple", "Lakshmi temple"],
        "Raj Mahal",
        ["Jahangiri Mahal", "Jahangir Mahal"],
        ["Water Viewpoint", "A view of the water"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Then come home to Krishna",
      lead: "Shyam Colony, Laxmi Temple Road, behind the Ram Raja Temple.",
      note: "Listings give check in from 2 pm and check out by noon. Ring 98934 47392 to be sure.",
    },
  ],
  ending: {
    as: "picture",
    line: "Room for both in Orchha",
    picture: {
      name: "chhatris",
      alt: "Domed stone cenotaphs along a river, with two people on the rocks",
      caption: "Chhatris on the Betwa at Orchha",
    },
  },
  address: ["Shyam Colony, Laxmi Temple Road", "Orchha, Madhya Pradesh 472246"],
  phone: { label: "98934 47392", href: "tel:+919893447392" },
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/5431059822" },
    {
      label: "Trip.com listing",
      href: "https://www.trip.com/hotels/orchha-hotel-detail-9998698/hotel-hare-krishna/",
    },
    {
      label: "ZenHotels listing",
      href: "https://www.zenhotels.com/hotel/en-us/india/orchha/mid8695494/hotel_hare_krishna_3/",
    },
    {
      label: "Wikipedia on Ram Raja Temple",
      href: "https://en.wikipedia.org/wiki/Ram_Raja_Temple",
    },
    {
      label: "Incredible India on the temple",
      href: "https://www.incredibleindia.gov.in/en/madhya-pradesh/orchha/ram-raja-mandir",
    },
    { label: "Wikipedia on Orchha", href: "https://en.wikipedia.org/wiki/Orchha" },
  ],
};

export default story;
