import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "banner",
  name: ["H.R.", "Car Spa"],
  town: "Partap Nagar, Ludhiana",
  title: "H.R. Car Spa, car washing in Partap Nagar, Ludhiana",
  description:
    "A car spa on Street No. 1, Partap Nagar, Ludhiana. The word spa began in a town of springs, and now it looks after cars.",
  intro: "A car wash and dry cleaning spa on Street No. 1, Partap Nagar, Ludhiana.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now. By its map listing, opens {when} at {opens}.",
  },
  action: { label: "Call the spa", href: "tel:+919023700019" },
  places: ["Ludhiana and the country round", "The city", "Around Partap Nagar", "The spa's roof"],
  sections: [
    {
      as: "years",
      id: "word",
      menu: "The word",
      on: "paper",
      title: "Your car is taking the waters",
      lead: "Spa is a town in Belgium. It took a few centuries for the name to reach Street No. 1.",
      chapters: [
        {
          year: "Early",
          title: "A town with springs",
          text: [
            "Since medieval times people had been drinking the iron rich water of Spa for their health. Nobody had yet offered to wash the carriage.",
          ],
          picture: {
            name: "pouhon-1762",
            alt: "Old etching of people walking towards a fountain building in the town of Spa",
            caption: "Going to the Pouhon fountain at Spa, etching of 1762",
          },
        },
        {
          year: "1571",
          title: "England finds its own",
          text: [
            "William Slingsby had been to Spa. At home in Yorkshire he found a spring with iron in it, at the place now called Harrogate.",
          ],
          picture: {
            name: "tewit-well",
            alt: "A round stone well house with pillars and a dome on open grass",
            caption: "The Tewit Well in Harrogate, as it stands today",
          },
        },
        {
          year: "1596",
          title: "The name gets loose",
          text: [
            "Dr Timothy Bright called that resort “The English Spaw”. After that the word could belong to anywhere that looked after you.",
          ],
          picture: {
            name: "pouhon-1827",
            alt: "Architect's drawing of the front of the Pouhon fountain building at Spa",
            caption: "The Pouhon fountain at Spa, drawn in 1827",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "treatments",
      menu: "Treatments",
      on: "field",
      title: "The treatments",
      lead: "No mud, no cucumber slices. This spa is for the four wheeled.",
      offers: [
        { name: "Washing" },
        { name: "Dry cleaning" },
        { name: "Compounding" },
        { name: "Servicing" },
      ],
    },
    {
      as: "lit",
      id: "guest",
      on: "deep",
      title: "Every guest arrives dusty",
      text: "The road hands out dust for free. The idea of a spa is that nobody can tell by the time they leave.",
      picture: {
        name: "ambassadors",
        alt: "A row of white Ambassador cars parked outside a large sandstone building",
        caption: "Ambassador cars outside the Secretariat, New Delhi",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "While the car is pampered",
      lead: "Arrows from the door. Sangeet means music, and the Sangeet Cinema is a few minutes on foot.",
      stops: [
        "Sangeet Cinema",
        "Sharma Sweets",
        "Shukla Sweets",
        "Kalicharan Di Hatti",
        "Basant Park",
        "Bank of Baroda",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "Book the guest in",
      lead: "12148, Street No. 1, Partap Nagar, by the map listing's hours.",
      note: "One directory has Sunday ending at 4, so ring 90237 00019 before a late Sunday visit.",
    },
  ],
  ending: { as: "roof", line: "Leave refreshed" },
  address: ["12148 Street No. 1, Partap Nagar", "Ludhiana, Punjab 141003"],
  phone: { label: "90237 00019", href: "tel:+919023700019" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/9547348671" },
    { label: "The spa on IndiaMART", href: "https://www.indiamart.com/company/28970061/" },
    {
      label: "A directory's hours",
      href: "https://in.locale.online/hr-car-spa-ludhiana-613275332.html",
    },
    { label: "Wiktionary on spa", href: "https://en.wiktionary.org/wiki/spa" },
    { label: "Wikipedia on the Tewit Well", href: "https://en.wikipedia.org/wiki/Tewit_Well" },
  ],
};

export default story;
