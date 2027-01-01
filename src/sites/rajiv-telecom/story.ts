import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "banner",
  name: ["Rajiv", "Telecom"],
  town: "Jubilee Hall Lane, Delhi",
  title: "Rajiv Telecom on Jubilee Hall Lane, Delhi University",
  description:
    "A copy shop on Jubilee Hall Lane by Delhi University. A page about the word Telecom, yellow boards, and the calls that waited for ten o'clock.",
  intro: "A copy shop on Jubilee Hall Lane, by Delhi University.",
  action: { label: "Call the shop", href: "tel:+917503670659" },
  places: ["Delhi and the Yamuna", "North Delhi", "By Jubilee Hall", "The shop's door"],
  sections: [
    {
      as: "sheets",
      id: "ten",
      menu: "After ten",
      on: "paper",
      title: "Telecom, said in yellow",
      lead: "The name carries a word from the days when a long call was worth waiting up for.",
      chapters: [
        {
          title: "Boards on every corner",
          text: [
            "PCO means public call office, and STD was calling another city without an operator. Madhu Mehta, who made call meters, recalled “yellow colored STD PCOs cropping up” in corners across the country.",
          ],
          picture: {
            name: "wall-phone",
            alt: "A yellow payphone with a black handset on a post against a rough pale wall",
            caption: "A payphone in India",
          },
        },
        {
          title: "Wait for ten",
          text: [
            "From ten at night to six in the morning, long distance calls went at a quarter of the rate. People remember long queues outside booths.",
            "Home was the same distance away. It simply got cheaper after dinner.",
          ],
          picture: {
            name: "rupee-phone",
            alt: "Close view of a yellow payphone with number keys and a line reading Use One Rupee Coin",
            caption: "One rupee at a time, on a payphone in India",
          },
        },
        {
          title: "The meter kept count",
          text: [
            "Booth meters counted the charge as you talked. Anjaleem's, approved in 1988, printed a receipt, so the sum was there in black and white.",
            "Then phones moved into pockets. The word Telecom stayed on the signs.",
          ],
          picture: {
            name: "coin-box",
            alt: "A red coin telephone with white keys and a coiled cord, fixed to a white wall",
            caption: "A coin box telephone",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "No queue for the quarter rate",
      lead: "What the listings say about the shop today. Daytime is no longer a luxury.",
      offers: [
        { name: "Photocopies", detail: "The map lists a copy shop. Bring the original." },
        { name: "Cyber cafe", detail: "So says its Justdial listing." },
        {
          name: "A telephone",
          detail: "75036 70659. Ring at any civil hour. No quarter rate needed.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the lane",
      lead: "Each one points the true way from the door. Hostels all round, and hostels are where calls home begin.",
      stops: [
        "Gwyer Hall",
        "Jubilee Hall",
        ["Post Graduate Men's Hostel", "PG Men's Hostel"],
        ["India Post", "Post office"],
        "Delhi School of Social Work",
        "University Stadium",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Trunk call to Jubilee Hall Lane",
      lead: "On Jubilee Hall Lane. The hall it is named for was set up in 1947, for the university's silver jubilee.",
      note: "The map lists no hours, so ring 75036 70659 before you set out.",
    },
  ],
  ending: { as: "wall", line: "Your call is complete" },
  address: ["Jubilee Hall Lane", "Delhi 110007"],
  phone: { label: "75036 70659", href: "tel:+917503670659" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14094178524" },
    {
      label: "The shop on Justdial",
      href: "https://www.justdial.com/Delhi/Rajiv-Telecom-Near-School-Of-Open-Learning-University-Enclave/011PXX11-XX11-190715175920-A1T6_BZDET",
    },
    {
      label: "Madhu Mehta on STD booths",
      href: "https://nipun.servicespace.org/docs/stdpco.html",
    },
    {
      label: "Curious Indian on PCO booths",
      href: "https://curiousindian.in/std-pco-booth-india-history/",
    },
    {
      label: "The Federal on PCO booths",
      href: "https://thefederal.com/the-eighth-column/how-the-humble-pco-booth-saved-many-a-job-and-heartbreak",
    },
    {
      label: "The Patriot on Jubilee Hall",
      href: "https://thepatriot.in/delhi-ncr/delhi-universitys-jubilee-hall-what-demolition-could-erase-91555",
    },
  ],
};

export default story;
