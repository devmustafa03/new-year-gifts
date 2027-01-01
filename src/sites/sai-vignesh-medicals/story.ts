import type { Story } from "@/story/story";

const story: Story = {
  theme: "linen",
  photos: "natural",
  opening: "panel",
  name: ["Sai Vignesh", "Medicals"],
  town: "Puttaparthi",
  title: "Sai Vignesh Medicals, a pharmacy by the OPD gate",
  description:
    "A pharmacy near the outpatients' gate in Puttaparthi, near a free hospital where people wait their turn. Open daily by its listing.",
  intro: "A pharmacy near the OPD gate of the big hospital in Puttaparthi.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Closed just now. Open again {when} at {opens}.",
  },
  action: { label: "Call the pharmacy", href: "tel:+919966878380" },
  places: [
    "Hills and fields of the district",
    "Puttaparthi by its river",
    "The hospital's side of town",
    "The pharmacy's door",
  ],
  sections: [
    {
      as: "beside",
      id: "gate",
      menu: "The gate",
      on: "paper",
      title: "Take your turn",
      lead: "The hospital down the road sees patients in the order they arrive. Waiting is part of the visit.",
      chapters: [
        {
          title: "No counter for the bill",
          text: [
            "The Institute of Higher Medical Sciences treats patients free of charge. It has no billing counter at all, which saves at least one queue.",
          ],
          picture: {
            name: "hospital",
            alt: "A long pink building with a round dome and small corner towers, behind a clipped garden",
            caption: "The hospital in Puttaparthi",
          },
        },
        {
          title: "A geometer drew it",
          text: [
            "The hospital opened on 22 November 1991. Its British architect, Keith Critchlow, was also a student of geometry, so the shapes were meant.",
          ],
          picture: {
            name: "dome",
            alt: "The pink dome of the hospital, ringed with round windows, above a flower bed",
            caption: "The dome in the middle, with its round windows",
          },
        },
        {
          title: "Many came a long way",
          text: [
            "Patients are usually referred by health centres in many parts of India. Some of the waiting starts well before the gate, on a train.",
          ],
          picture: {
            name: "station",
            alt: "An empty railway platform with a yellow name board and tracks under a blue sky",
            caption: "Sri Sathya Sai Prasanthi Nilayam station",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "deep",
      title: "While you are waiting",
      lead: "The pharmacy stands near the OPD gate, which is where people tend to remember things they need.",
      offers: [
        { name: "A pharmacy", detail: "Medicines, near the gate where the day begins." },
        { name: "Eight in the morning", detail: "When the hours begin, by the listing." },
        { name: "Ten at night", detail: "When they end, all seven days." },
        {
          name: "Your prescription",
          detail: "Bring the paper, in whatever state of fold it has reached.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Which way from the gate",
      lead: "Every arrow here points the true way from the pharmacy's door.",
      stops: [
        ["Sri Sathya Sai Institute of Higher Medical Sciences", "The hospital"],
        ["Kottala", "Kottala village"],
        ["Sri Satya Sai Prashanthi Nilayam Railway Station", "Railway station"],
        ["Sri Sathya Sai Institute of Higher Learning", "Institute of Higher Learning"],
        "Puttaparthi",
      ],
    },
    {
      as: "row",
      id: "outside",
      title: "Beyond the hospital walls",
      lead: "For the hour between one thing and the next.",
      stops: [
        {
          picture: { name: "evening", alt: "Orange and grey clouds over dark hills at dusk" },
          name: "Evening sky",
          away: "over Puttaparthi",
        },
        {
          picture: { name: "fields", alt: "Green rice fields with a single tree and hills behind" },
          name: "Rice fields",
          away: "around Puttaparthi",
        },
        {
          picture: {
            name: "river-hills",
            alt: "A wide, still river with low brown hills mirrored in it",
          },
          name: "The Chitravathi",
          away: "beside the town",
        },
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "paper",
      title: "Open all week, by the listing",
      lead: "Near the OPD gate, Puttaparthi.",
      note: "Hours come from the shop's map listing and may change on holidays. Ring 99668 78380 to be sure.",
    },
  ],
  ending: { as: "roof", line: "Your turn will come" },
  address: ["#16-481, near the OPD gate", "Puttaparthi 515134"],
  phone: { label: "99668 78380", href: "tel:+919966878380" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4366502490" },
    { label: "Safaya on the hospital", href: "https://www.sathyasai.org/saihealth/safaya.htm" },
    {
      label: "The hospital's guide for patients",
      href: "https://prasanthigram.sssihms.org/guide-to-patients/re-visit/",
    },
    {
      label: "Wikipedia on Keith Critchlow",
      href: "https://en.wikipedia.org/wiki/Keith_Critchlow",
    },
    { label: "Wikipedia on Puttaparthi", href: "https://en.wikipedia.org/wiki/Puttaparthi" },
  ],
};

export default story;
