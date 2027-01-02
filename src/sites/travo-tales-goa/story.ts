import type { Story } from "@/story/story";

const story: Story = {
  theme: "tangerine",
  photos: "natural",
  opening: "banner",
  name: ["Travo", "Tales Goa"],
  town: "Arambol, Goa",
  title: "Travo Tales Goa, a hostel at Girkarwaddo in Arambol",
  description:
    "A hostel in Arambol with Tales in its name, and three travellers who took tales of Goa home, one of them in the 1300s.",
  intro: "A hostel with private rooms too, at Girkarwaddo in Arambol, near Nanu Resort.",
  action: { label: "Call the hostel", href: "tel:+919004900939" },
  places: ["The coast of north Goa", "Arambol and its beach", "Girkarwaddo", "The hostel's roof"],
  sections: [
    {
      as: "years",
      id: "tales",
      menu: "Old tales",
      on: "paper",
      title: "Goa has always sent people talking",
      lead: "Travellers were taking tales away from here long before anybody packed a rucksack.",
      chapters: [
        {
          year: "1300s",
          title: "Thirty-six villages",
          text: [
            "Ibn Battuta of Tangier sailed past Sandabur, which his translator reads as Goa, and wrote of thirty-six villages on the island.",
            "He also noted that the water around it was sweet at low tide and salt at high. Thorough, for a man passing by.",
          ],
          picture: {
            name: "ship",
            alt: "Painting of a sailing ship with people aboard and fish in the waves below",
            caption: "A ship in an Arabic manuscript of the 1200s",
          },
        },
        {
          year: "1583",
          title: "The morning auction",
          text: [
            "Jan Huyghen van Linschoten, a Dutchman, sailed from Lisbon to work for the archbishop of Goa, and kept a diary of the city.",
            "It became a book in 1596, with pictures. One shows the auction held every morning in the main street.",
          ],
          picture: {
            name: "auction",
            alt: "Coloured engraving of a crowded street with red roofed houses, parasols and a horse",
            caption: "The Goa auction, from Linschoten's book",
          },
        },
        {
          year: "1623",
          title: "A letter home",
          text: [
            "Pietro della Valle of Rome wrote to a friend from Goa on April 27. He had watched a feast day procession, held early to stay ahead of the rains.",
            "Anyone who has met the monsoon will see the sense in it.",
          ],
          picture: {
            name: "della-valle",
            alt: "Engraved oval portrait of a bearded man, lettered Pietro Della Valle",
            caption: "Pietro della Valle, engraved",
          },
        },
      ],
    },
    {
      as: "beside",
      id: "notebook",
      menu: "The map",
      on: "deep",
      title: "One of them brought a map",
      lead: "A tale is good. A tale with a drawing is harder to argue with.",
      chapters: [
        {
          title: "The man with the diary",
          text: [
            "Linschoten copied sea charts as carefully as he noted the neighbours. Europe read both.",
          ],
          picture: {
            name: "linschoten",
            alt: "Engraved portrait of a man in a ruff, framed by four small views of coasts",
            caption: "Linschoten, with coasts in the corners",
          },
        },
        {
          title: "The island from above",
          text: [
            "His map shows the city of Goa, its river and the ships waiting. Arambol is well to the north, minding its own business.",
          ],
          picture: {
            name: "goa-view",
            alt: "Old coloured map of an island city with a river full of ships",
            caption: "Linschoten's view of the city of Goa, 1590s",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "stay",
      menu: "Rooms",
      on: "paper",
      title: "Where tonight's tales start",
      lead: "Listed as a hostel set around a lake, about five minutes on foot from the beach.",
      picture: {
        name: "cat",
        alt: "A black and white cat curled up on a sloping tiled roof",
        caption: "A cat on a roof in Arambol",
      },
      offers: [
        {
          name: "Dorm beds",
          detail: "Rooms of four and of six. Bring your best story, and earplugs for the others.",
        },
        { name: "Wooden cottages", detail: "Listed with a view of the lake." },
        { name: "Private rooms", detail: "Lake view rooms and rooms with a balcony." },
        { name: "Food and a bar", detail: "Where a short tale gets longer." },
        { name: "A pool table", detail: "For settling matters that talk could not." },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Your chapter starts here",
      lead: "57/1 Girkarwaddo, near Nanu Resort, Arambol.",
      note: "Ring before you set out, to ask about a bed. The number is 90049 00939.",
    },
  ],
  ending: {
    as: "picture",
    line: "Take a tale home",
    picture: {
      name: "sea",
      alt: "Evening sun shining on the sea, with a small boat on the horizon",
      caption: "The Arabian Sea at Arambol",
    },
  },
  address: ["57/1 Girkarwaddo, near Nanu Resort", "Arambol, Goa 403524"],
  phone: { label: "90049 00939", href: "tel:+919004900939" },
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/way/1482731203" },
    {
      label: "Hostelworld on the hostel",
      href: "https://www.hostelworld.com/hostels/p/336542/travo-tales-goa/",
    },
    { label: "The hostel's Instagram", href: "https://www.instagram.com/travotalescommunity/" },
    {
      label: "The Travels of Ibn Battuta",
      href: "https://archive.org/details/travels-of-ibn-battuta",
    },
    {
      label: "Wikipedia on Linschoten",
      href: "https://en.wikipedia.org/wiki/Jan_Huyghen_van_Linschoten",
    },
    {
      label: "Della Valle's travels in India",
      href: "https://archive.org/details/travelsofpietrod00dell",
    },
  ],
};

export default story;
