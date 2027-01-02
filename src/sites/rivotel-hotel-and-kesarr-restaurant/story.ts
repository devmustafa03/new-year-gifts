import type { Story } from "@/story/story";

const story: Story = {
  theme: "tangerine",
  photos: "natural",
  opening: "panel",
  name: ["Rivotel Hotel", "Kesarr Restaurant"],
  town: "Chakan, Pune",
  title: "Rivotel Hotel and Kesarr Restaurant on Pune Nashik Road, Chakan",
  description:
    "A hotel and restaurant on Pune Nashik Road in Chakan, open round the clock by its map listing. Kesar is saffron, so here is where the threads come from.",
  intro: "A hotel with a restaurant on Pune Nashik Road in Chakan.",
  light: { open: "Open now, and by its map listing at every other hour too." },
  action: { label: "Call the hotel", href: "tel:+918208143278" },
  places: ["Chakan and its country", "Chakan town", "By the Pune Nashik Road", "The hotel's roof"],
  sections: [
    {
      as: "beside",
      id: "kesar",
      menu: "Kesar",
      on: "paper",
      title: "One r is saffron. Two is dinner",
      lead: "Kesar is saffron. The old Sanskrit word also meant hair, which is just what the spice looks like.",
      chapters: [
        {
          title: "A flower before breakfast",
          text: [
            "Saffron comes from a crocus. It opens at dawn and wilts as the day goes on, so the pickers do not sleep in.",
          ],
          picture: {
            name: "flower",
            alt: "A pale purple crocus flower with long red threads, growing from bare soil",
            caption: "A saffron crocus in flower, in France",
          },
        },
        {
          title: "Three to a flower",
          text: [
            "Each bloom gives three crimson stigmas. An old herbal drew them to one side, in case anyone missed the point.",
          ],
          picture: {
            name: "herbal",
            alt: "A coloured engraving of a crocus with its bulb, leaves, flower and three red threads drawn apart",
            caption: "Saffron, from A Curious Herbal, 1737",
          },
        },
        {
          title: "150 flowers a gram",
          text: [
            "That is about 450 threads for one gram. Somebody counted, so nobody else has to.",
          ],
          picture: {
            name: "dried-threads",
            alt: "A small heap of dried red saffron threads on white",
            caption: "Dried saffron threads from Iran",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "inside",
      menu: "Inside",
      on: "deep",
      title: "To bed, or to the table",
      lead: "What the map and the booking listings put under this one name.",
      offers: [
        { name: "Rooms", detail: "Air conditioned, each with a bathroom of its own." },
        { name: "A restaurant", detail: "Kesarr, with the second r. Room service is listed too." },
        { name: "A desk that stays up", detail: "Reception is listed as open day and night." },
        { name: "Parking", detail: "Free and on the premises, by the listings." },
        { name: "Wi-Fi", detail: "Listed as free, and no flowers were picked for it." },
      ],
    },
    {
      as: "lit",
      id: "fort",
      on: "paper",
      title: "A fort that took its time",
      text: "Chakan's fort, Sangramdurg, is about 750 metres from the door. In 1660 its 320 defenders held out for 56 days against an army of 20,000. It is now a protected ruin, open to visitors.",
      picture: {
        name: "fort",
        alt: "A ruined round bastion of dark stone with grass growing on and around it",
        caption: "Chakan Fort, photographed in 2007",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Arrows from the front desk",
      lead: "Each one points the true way from the door.",
      stops: [
        ["Chakan Market Yard", "Market Yard"],
        ["Chakan Post Office", "Post Office"],
        ["Sangramdurga Fort", "Chakan Fort"],
        ["Anand Hospital, Chakan", "Anand Hospital"],
        ["Chakan (bus_station)", "Bus station"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Pull in off the Nashik road",
      lead: "1 Pune Nashik Road, Chakan. The booking listings say next to Bank of Baroda.",
      note: "Open round the clock by its map listing. Ring 82081 43278 before a late arrival.",
    },
  ],
  ending: { as: "roof", line: "Worth every thread" },
  address: ["1 Pune Nashik Road", "Chakan, Maharashtra 410501"],
  phone: { label: "82081 43278", href: "tel:+918208143278" },
  sources: [
    { label: "The hotel's map listing", href: "https://www.openstreetmap.org/node/14080646501" },
    {
      label: "Trip.com's listing",
      href: "https://sg.trip.com/hotels/retavadi-hotel-detail-135526433/rivotel-the-luxury-hotel/",
    },
    {
      label: "Wiktionary on kesar",
      href: "https://en.wiktionary.org/wiki/%E0%A4%95%E0%A5%87%E0%A4%B8%E0%A4%B0",
    },
    { label: "Wikipedia on saffron", href: "https://en.wikipedia.org/wiki/Saffron" },
    { label: "Wikipedia on Chakan Fort", href: "https://en.wikipedia.org/wiki/Chakan_Fort" },
  ],
};

export default story;
