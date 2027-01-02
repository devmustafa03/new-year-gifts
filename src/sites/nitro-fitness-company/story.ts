import type { Story } from "@/story/story";

const story: Story = {
  theme: "slate",
  photos: "natural",
  opening: "window",
  name: ["Nitro Fitness", "Company"],
  town: "Andheri West, Mumbai",
  title: "Nitro Fitness Company, gym in SVP Nagar, Andheri West",
  description:
    "A unisex gym in a bungalow at SVP Nagar, Andheri West. Nitrogen is most of the air, and none of it reaches a muscle without a meal.",
  intro: "A unisex gym in a bungalow on Hanuman Mandir Road, SVP Nagar, Andheri West.",
  action: { label: "Call the gym", href: "tel:+918850695975" },
  places: ["Mumbai and the Arabian Sea", "Versova and Andheri West", "SVP Nagar", "The gym's door"],
  sections: [
    {
      as: "beside",
      id: "nitrogen",
      menu: "The name",
      on: "paper",
      title: "Nitro is in every breath",
      lead: "Nitrogen is about 78 per cent of the air. Muscles would like some. Breathing will not deliver it.",
      chapters: [
        {
          title: "Found in 1772",
          text: [
            "Daniel Rutherford, a Scottish doctor, gets the credit. The French chemist Lavoisier liked the name azote, meaning no life. He had clearly not seen a leg day.",
          ],
          picture: {
            name: "rutherford",
            alt: "Painted portrait of a man with white hair in a dark coat",
            caption: "Daniel Rutherford, 1749 to 1819",
          },
        },
        {
          title: "Locked up tight",
          text: [
            "The gas travels in pairs of atoms, held so firmly that most living things cannot use it. It can still be made to glow.",
          ],
          picture: {
            name: "nitrogen-glow",
            alt: "A glass vial glowing violet against black",
            caption: "Pure nitrogen in a vial, glowing",
          },
        },
        {
          title: "Who can open it",
          text: [
            "Lightning manages some. Bacteria do more, including ones that live in little knots on the roots of beans and their cousins.",
          ],
          picture: {
            name: "root-nodule",
            alt: "Close view of a small root nodule cut open, pink inside",
            caption: "A root nodule cut open, on a Medicago plant",
          },
        },
        {
          title: "Then it reaches you",
          text: [
            "People get their nitrogen by eating it, mostly as protein. About 3 per cent of a human body is nitrogen. The gym does the lifting, lunch does the delivery.",
          ],
          picture: {
            name: "dal",
            alt: "Close view of yellow dal with whole dried chillies on top",
            caption: "Dal tadka, nitrogen in a friendlier form",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "floor",
      menu: "The floor",
      on: "field",
      title: "Where the protein gets a job",
      lead: "From the gym's directory listing. One reviewer counted three floors of workouts.",
      offers: [
        { name: "Barbells and dumbbells", detail: "Gravity is included at no extra charge." },
        { name: "Bench and chest press", detail: "Flat and decline benches, plus a dips station." },
        { name: "Cables", detail: "A crossover and a row, for pulling with purpose." },
        {
          name: "Elliptical and ropes",
          detail: "For breathing in a great deal of nitrogen, quickly.",
        },
        {
          name: "Shower and changing room",
          detail: "Air conditioned, with separate washroom and water cooler.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "ground",
      title: "Warm up on the way over",
      lead: "Every arrow points the true way from the door.",
      stops: [
        ["Shri Ichhapurti Hanuman Mandir", "Hanuman Mandir"],
        ["Bharatratna Doctor Babasaheb Ambedkar Kridangan", "Ambedkar Kridangan"],
        ["Saint Mary's High School", "St Mary's School"],
        ["7 Bungalows Bus Depot", "Seven Bungalows buses"],
        ["Versova", "Versova metro"],
        ["Kokilaben Dhirubhai Ambani Hospital, Mumbai", "Kokilaben Hospital"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Bungalow 31/31",
      lead: "Hanuman Mandir Road, SVP Nagar, opposite Laxmi Dairy and Sweets.",
      note: "Listings give 6 am to 11 or 11.30 pm, Monday to Saturday. Sundays are shorter and the listings disagree, so ring first.",
    },
  ],
  ending: {
    as: "picture",
    line: "Breathe out. Then eat.",
    picture: {
      name: "versova",
      alt: "Evening sun breaking through dark clouds over a grey sea",
      caption: "Sunset on Versova beach",
    },
  },
  address: ["Bungalow 31/31, Old MHADA, SVP Nagar", "Andheri West, Mumbai 400053"],
  phone: { label: "88506 95975", href: "tel:+918850695975" },
  sources: [
    { label: "The gym's map listing", href: "https://www.openstreetmap.org/node/12328165746" },
    { label: "Fit Square on the gym", href: "https://fitsquare.in/gym/nitro-fitness" },
    {
      label: "Yappe on the gym",
      href: "https://yappe.in/maharashtra/mumbai/nitro-fitness-company/147919",
    },
    { label: "Wikipedia on nitrogen", href: "https://en.wikipedia.org/wiki/Nitrogen" },
    {
      label: "Wikipedia on nitrogen fixation",
      href: "https://en.wikipedia.org/wiki/Nitrogen_fixation",
    },
    {
      label: "Wikipedia on the nitrogen cycle",
      href: "https://en.wikipedia.org/wiki/Nitrogen_cycle",
    },
  ],
};

export default story;
