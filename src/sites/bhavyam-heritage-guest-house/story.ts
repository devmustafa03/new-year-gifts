import type { Story } from "@/story/story";

const story: Story = {
  theme: "sky",
  photos: "natural",
  opening: "sill",
  name: ["Bhavyam Heritage", "Guest House"],
  town: "Naya Bass, Jodhpur",
  title: "Bhavyam Heritage Guest House in Naya Bass, Jodhpur",
  description:
    "A guest house behind Killi Khana in Jodhpur, up a lane where cars and rickshaws stop short. Below Mehrangarh, with a rooftop.",
  intro: "A guest house up a lane in the old city of Jodhpur, below Mehrangarh Fort.",
  action: { label: "Call the guest house", href: "tel:+919784574640" },
  places: [
    "Jodhpur and the land around it",
    "The old city under the fort",
    "Around Naya Bass",
    "The guest house roof",
  ],
  sections: [
    {
      as: "sheets",
      id: "climb",
      menu: "The climb",
      title: "The last stretch is on foot",
      lead: "Behind Killi Khana in Naya Bass, the wheels give up before the guest house does.",
      chapters: [
        {
          title: "No car, no rickshaw",
          text: [
            "One guest wrote that the house is “at the top of a somewhat steep alley”, out of reach of both.",
            "The same guest reported that the owner sent two of the staff down to help with the bags.",
          ],
          picture: {
            name: "blue-lane",
            alt: "A narrow sunlit lane with blue walls, a green door, cattle and parked motorbikes",
            caption: "A lane in Jodhpur",
          },
        },
        {
          title: "Why so much blue",
          text: [
            "Locals give more than one reason. One says a blue limewash keeps a house cool.",
            "Another credits the copper sulphate in the paint with seeing off termites. Take your pick on the way up.",
          ],
          picture: {
            name: "blue-city",
            alt: "Flat roofed houses packed up a slope, many painted blue, others cream and pink",
            caption: "The blue houses of Jodhpur",
          },
        },
        {
          title: "Then the roof",
          text: [
            "Bhavya is an old word for handsome, beautiful or auspicious. The house has a rooftop for looking at the city and the fort, which helps it live up to the name.",
          ],
          picture: {
            name: "rooftops",
            alt: "A fort on a rocky hill above a crowd of city rooftops under a blue sky",
            caption: "Mehrangarh over the rooftops of Jodhpur",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "top",
      menu: "At the top",
      on: "paper",
      title: "What the climb gets you",
      lead: "Run by a family, by the account of its guests. The legs do the rest of the work.",
      offers: [
        {
          name: "A room for the night",
          detail: "Guests' reviews keep coming back to one word: clean.",
        },
        {
          name: "A rooftop",
          detail: "City on one side of the argument, fort on the other. Nobody has to choose.",
        },
        {
          name: "Morning chai",
          detail: "A wake-up cup is mentioned in the description of the house.",
        },
        {
          name: "A call before the climb",
          detail: "97845 74640. Ask where to leave the rickshaw.",
        },
      ],
    },
    {
      as: "row",
      id: "around",
      menu: "Nearby",
      on: "deep",
      title: "Down again, and look around",
      lead: "Distances are in a straight line from the door. The lanes will add their own opinion.",
      stops: [
        {
          picture: {
            name: "stepwell",
            alt: "A deep stone stepwell with flights of zigzag steps going down to dark water",
          },
          name: "Toorji Ka Jhalra, usually dated 1740",
          away: "230 m",
        },
        {
          picture: {
            name: "gulab-sagar",
            alt: "A city lake with a fountain, buildings on the bank and a fort on the hill behind",
          },
          name: "A spot for seeing Gulab Sagar",
          away: "340 m",
        },
        {
          picture: {
            name: "fort-night",
            alt: "A floodlit fort on a hill at night above the lights of the town",
          },
          name: "Mehrangarh",
          away: "280 m",
        },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Ride as far as wheels go",
      lead: "Behind Killi Khana, Naya Bass, off Fort Road. Then walk up.",
      note: "Ring on 97845 74640 before setting out, and say how many bags are coming.",
    },
  ],
  ending: { as: "roof", line: "Worth the climb" },
  address: ["Behind Killi Khana, Naya Bass, Fort Road", "Jodhpur, Rajasthan 342001"],
  phone: { label: "97845 74640", href: "tel:+919784574640" },
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/13423831013" },
    {
      label: "Wanderlog, with guests' reviews",
      href: "https://wanderlog.com/place/details/10511529/bhavyam-heritage-guest-house",
    },
    {
      label: "Wiktionary on bhavya",
      href: "https://en.wiktionary.org/wiki/%E0%A4%AD%E0%A4%B5%E0%A5%8D%E0%A4%AF",
    },
    {
      label: "Amritara on the blue houses",
      href: "https://www.amritara.co.in/blog/blue-city-jodhpur",
    },
    {
      label: "Wikipedia on Toorji Ka Jhalra",
      href: "https://en.wikipedia.org/wiki/Toorji_Ka_Jhalra",
    },
  ],
};

export default story;
