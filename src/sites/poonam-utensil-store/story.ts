import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  photos: "natural",
  opening: "window",
  name: ["Poonam", "Utensil Store"],
  town: "Pipariya",
  title: "Poonam Utensil Store on Pachmarhi Road, Pipariya",
  description:
    "A utensil store on Pachmarhi Road in Pipariya. Poonam is the full moon, so this page starts round and bright and then heads up the road.",
  intro: "A shop for utensils on Pachmarhi Road in Pipariya, Madhya Pradesh.",
  action: { label: "Call the shop", href: "tel:+919893067970" },
  places: [
    "The country around Pipariya",
    "Pipariya town",
    "Around Pachmarhi Road",
    "The shop's door",
  ],
  sections: [
    {
      as: "lit",
      id: "moon",
      menu: "The name",
      on: "deep",
      title: "Poonam is the full moon",
      text: "The word means the night or day of the full moon, and it is a woman's name too. Either way, a utensil store could hardly ask for a rounder one.",
      picture: {
        name: "full-moon",
        alt: "The full moon, grey and bright against a black sky",
        caption: "The full moon, photographed from Alabama",
      },
    },
    {
      as: "ledger",
      id: "store",
      menu: "The store",
      on: "paper",
      title: "Round things welcome",
      lead: "The name promises utensils. The moon is not for sale.",
      offers: [
        { name: "Utensils", detail: "The middle word of the name, and the whole point." },
        {
          name: "On the road",
          detail: "On Pachmarhi Road, which is named for where it can take you.",
        },
        { name: "All month", detail: "The moon is full only for an instant. A plate stays round." },
        {
          name: "A call first",
          detail: "No hours are listed, so ring 98930 67970 before you set out.",
        },
      ],
      picture: {
        name: "carrier",
        alt: "A lacquered tiffin carrier with stacked round compartments",
        caption: "A tiffin carrier from a private collection, round all the way up",
      },
    },
    {
      as: "beside",
      id: "hills",
      menu: "The road",
      on: "deep",
      title: "The road goes up to a queen",
      lead: "Pipariya is where the train stops for Pachmarhi, known as Satpura ki Rani, the Queen of the Satpura.",
      chapters: [
        {
          title: "Up at Pachmarhi",
          text: [
            "The hill station stands 1,067 metres above the sea. Its name is believed to come from words for five caves.",
          ],
          picture: {
            name: "mountains",
            alt: "Layers of forested hills under a pale sky, with a viewing path in front",
            caption: "Mountains of Pachmarhi",
          },
        },
        {
          title: "A fall that hums",
          text: [
            "Bee Falls takes its name from its sound, which from a distance is like a bee. A very large bee, presumably.",
          ],
          picture: {
            name: "bee-falls",
            alt: "A deep green forested valley under a white sky",
            caption: "The view from the top of Bee Falls",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Closer than the hills",
      lead: "Each arrow points the true way from the door.",
      stops: [
        "Hotel Subham",
        ["Police Station, Pipariya", "Police Station"],
        "State Bank of India",
        "Civil Court",
        "Machhwasa Nadi",
        ["PHC/CHC Government Hospital, Pipariya", "Government Hospital"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Stop before the climb",
      lead: "Pachmarhi Road, Pipariya 461775.",
      note: "No need to wait for a full moon.",
    },
  ],
  ending: { as: "roof", line: "Moon or no moon" },
  address: ["Pachmarhi Road", "Pipariya, Madhya Pradesh 461775"],
  phone: { label: "98930 67970", href: "tel:+919893067970" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12863534024" },
    {
      label: "Wiktionary on poonam",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AA%E0%A5%82%E0%A4%A8%E0%A4%AE",
    },
    { label: "Wikipedia on the full moon", href: "https://en.wikipedia.org/wiki/Full_moon" },
    {
      label: "Wikipedia on Pipariya",
      href: "https://en.wikipedia.org/wiki/Pipariya,_Madhya_Pradesh",
    },
    { label: "Wikipedia on Pachmarhi", href: "https://en.wikipedia.org/wiki/Pachmarhi" },
  ],
};

export default story;
