import type { Story } from "@/story/story";

const story: Story = {
  theme: "marquee",
  photos: "natural",
  opening: "banner",
  name: ["New Manjeet", "Chemist"],
  town: "Malwa Mill, Indore",
  title: "New Manjeet Chemist, at Malwa Mill Chauraha in Indore",
  description:
    "A chemist at Malwa Mill Chauraha, Indore, open daily till half past ten. The mill it is named for has closed, but its lights still join the parade once a year.",
  intro: "A chemist at Malwa Mill Chauraha in Indore, open every day till half past ten.",
  light: {
    open: "Lights on until {until}, {left} from now.",
    closed: "Shut for the night. Back {when} at {opens}.",
  },
  action: { label: "Call the chemist", href: "tel:+919424700000" },
  places: ["Indore", "North-east of Rajwada", "Malwa Mill", "The chemist's door"],
  sections: [
    {
      as: "years",
      id: "mill",
      menu: "The mill",
      on: "paper",
      title: "The crossing kept the name",
      lead: "New Manjeet Chemist stands at a crossing named for a cotton mill. The mill is a story worth the walk.",
      chapters: [
        {
          year: "1909",
          title: "Cloth first",
          text: [
            "Malwa Mill opens, the first privately owned textile mill in Indore. The crossing would go by its name, and still does.",
          ],
          picture: {
            name: "cotton-plant",
            alt: "Old painting of a cotton branch with a pale flower and open white bolls",
            caption: "Cotton, painted in Suriname in 1811",
          },
        },
        {
          year: "1923",
          title: "Then a procession",
          text: [
            "By one account this is when Seth Hukumchand starts a tableau at his mill for Anant Chaturdashi. Workers give a day's wages to it. Malwa Mill and others take up the custom.",
          ],
          picture: {
            name: "looms",
            alt: "Rows of weaving looms under tube lights inside a mill shed",
            caption: "Looms in a cotton mill at Manpur, Bihar",
          },
        },
        {
          year: "1930",
          title: "Then little bulbs",
          text: [
            "The early tableaux set out in the afternoon and met the dark with gas lamps. Now a few tiny electric bulbs appear, to light up a figure's eyes. Generators follow about 1940.",
          ],
        },
        {
          year: "2025",
          title: "Still going out",
          text: [
            "The mills have closed. Their workers have kept the tableaux going, and Amar Ujala counts 91 years of them from Malwa Mill.",
          ],
          picture: {
            name: "road-at-night",
            alt: "A busy city road after dark with streaks of head lamps and street lights",
            caption: "M G Road, Indore, after dark",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "night",
      menu: "The night",
      title: "Indore stays up for it",
      text: "On the night of Anant Chaturdashi the tableaux pass Rajwada, and crowds watch from six in the evening to six in the morning. The chemist, sensibly, shuts at half past ten.",
      picture: {
        name: "rajwada-lit",
        alt: "The tall front of Rajwada palace at night, hung with coloured lights",
        caption: "Rajwada lit up, Indore",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "New, on an old crossing",
      lead: "What a chemist's counter is for, at a square that has seen a lot of people go by.",
      offers: [
        {
          name: "Medicines",
          detail: "The plain business of the place, from half past nine in the morning.",
        },
        {
          name: "Your prescription",
          detail: "Bring the paper, even if the family has given up on the handwriting.",
        },
        {
          name: "Every day of the week",
          detail: "Sunday included. Colds have never observed it.",
        },
        {
          name: "A call before you come",
          detail: "94247 00000. Ask if it is on the shelf, and save a trip round the square.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "All roads off the square",
      lead: "Every arrow points the true way from the door.",
      stops: [
        "Malwa Mill Square",
        "City Hospital and Research Centre",
        "Khan tributary",
        "Keshav Vatika",
        "SGSITS",
        "Rajkumar Bridge",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Plot 30, by the square",
      lead: "Scheme No. 91, Malwa Mill Chauraha.",
      note: "The map listing gives 9:30 in the morning to 10:30 at night, every day. Late in the evening, ring first.",
    },
  ],
  ending: { as: "roof", line: "Lights on till half past ten" },
  address: ["Plot No. 30, Scheme No. 91", "Malwa Mill Chauraha", "Indore 452001"],
  phone: { label: "94247 00000", href: "tel:+919424700000" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/6202175996" },
    {
      label: "Amar Ujala on the mill tableaux",
      href: "https://www.amarujala.com/madhya-pradesh/indore/anant-chaturdashi-today-indore-s-102-year-old-tradition-of-ganesh-visarjan-jhaankis-2025-09-06",
    },
    {
      label: "Lalluram on the procession",
      href: "https://lalluram.com/mp-news-101-year-old-tradition-of-tableaux-on-anant-chaturdashi-in-indore-legacy-of-seth-hukumchand-still-alive/",
    },
  ],
};

export default story;
