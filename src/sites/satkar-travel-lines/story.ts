import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "banner",
  name: ["Satkar", "Travel Lines"],
  town: "Kidwai Nagar East, New Delhi",
  title: "Satkar Travel Lines, buses and coaches in Kidwai Nagar East",
  description:
    "A bus and coach operator in South Market, Kidwai Nagar East, New Delhi, with a name that means welcome.",
  intro: "Buses and coaches for hire, from South Market in Kidwai Nagar East.",
  action: { label: "Call the travel line", href: "tel:+919810064119" },
  places: ["Delhi and the Yamuna", "South Delhi", "Kidwai Nagar East", "The travel line's door"],
  sections: [
    {
      as: "poster",
      id: "seats",
      menu: "The seats",
      on: "paper",
      title: "Satkar means welcome",
      lead: "By its trade listing, there are buses in four sizes to be welcomed into, since 1980.",
      offers: [
        { name: "18 seats", detail: "The family and the cousins who said yes." },
        { name: "27 seats", detail: "The cousins who said maybe have come too." },
        { name: "35 seats", detail: "An office, including whoever sits by the printer." },
        { name: "41 seats", detail: "Bring everyone. Somebody will still ask for the window." },
      ],
    },
    {
      as: "years",
      id: "mail",
      menu: "The night mail",
      on: "deep",
      title: "Home before breakfast",
      lead: "Rafi Ahmed Kidwai shares his name with this quarter. As minister he gave the mail a night timetable in 1949.",
      chapters: [
        {
          year: "21:25",
          title: "Delhi takes off",
          text: [
            "From 30 January 1949 a plane left Delhi each night with the post. Bombay, Calcutta and Madras each sent one too.",
          ],
          picture: {
            name: "dakota",
            alt: "A propeller plane in tan and blue with the Indian flag on its tail, flying in a clear sky",
            caption: "A Dakota of the Indian Air Force, photographed in flight",
          },
        },
        {
          year: "01:00",
          title: "Everyone meets at Nagpur",
          text: [
            "Nagpur is near the middle of the map. Four planes landed, swapped their mailbags and turned round. Nobody missed the connection by choice.",
          ],
          picture: {
            name: "zero-mile",
            alt: "A tall stone pillar and a bust behind a railing, with trees and blue sky",
            caption: "The Zero Mile pillar in Nagpur",
          },
        },
        {
          year: "06:05",
          title: "Back in Delhi",
          text: [
            "The Delhi plane left Nagpur at half past two and was home just after six, carrying everyone else's news. As bus timetables go, it is a fine one.",
          ],
        },
      ],
    },
    {
      as: "beside",
      id: "road",
      menu: "The trips",
      on: "paper",
      title: "Where the buses come in",
      lead: "The line's own listing names staff runs, tours across India and holiday packages.",
      chapters: [
        {
          title: "The daily one",
          text: [
            "Staff transport by the month, for companies, government offices and factories. Same people, same seats, fresh complaints about the traffic.",
          ],
          picture: {
            name: "connaught-place-1963",
            alt: "Black and white street with an old bus, cyclists and a scooter before a colonnaded building",
            caption: "A bus in Connaught Place, 1963",
          },
        },
        {
          title: "The long one",
          text: [
            "Tours and coach hire, with air conditioned and semi Volvo coaches listed. Say where, and how many, when you ring.",
          ],
        },
      ],
    },
    {
      as: "lit",
      id: "neighbour",
      on: "deep",
      title: "An old neighbour",
      text: "Darya Khan Lohani's tomb is under two hundred metres away. It has watched a lot of traffic and has not booked a seat yet.",
      picture: {
        name: "darya-khan",
        alt: "Domed stone pavilions on a raised platform with steps, among young trees and grass",
        caption: "Darya Khan Lohani's tomb, Delhi",
      },
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Departures on foot",
      lead: "Each arrow points the true way from the door.",
      stops: [
        ["Dariya Khan Lohani's Tomb", "Darya Khan's tomb"],
        ["Bade Khan ka Gumbad", "Bade Khan's dome"],
        "Thyagaraj Stadium",
        ["South Extension", "South Extension metro"],
        "Lodhi Colony",
        ["Mubarak Shah Sayyid's Tomb", "Mubarak Shah's tomb"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Board here",
      lead: "F-22, South Market, Kidwai Nagar East, New Delhi.",
      note: "Listings give different shop numbers in South Market, so ring first: 98100 64119 or 98105 28850.",
    },
  ],
  ending: { as: "roof", line: "Welcome aboard" },
  address: ["F-22, South Market", "Kidwai Nagar East, New Delhi 110023"],
  phone: { label: "98100 64119", href: "tel:+919810064119" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13969467575" },
    {
      label: "The line's IndiaMART page",
      href: "https://www.indiamart.com/satkar-travellines/aboutus.html",
    },
    {
      label: "The line's TradeIndia page",
      href: "https://www.tradeindia.com/satkar-travel-lines-1944181/",
    },
    {
      label: "Wiktionary on satkar",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B8%E0%A4%A4%E0%A5%8D%E0%A4%95%E0%A4%BE%E0%A4%B0",
    },
    {
      label: "Stamps of India on the night air mail",
      href: "https://stampsofindia.com/readroom/b016.html",
    },
  ],
};

export default story;
