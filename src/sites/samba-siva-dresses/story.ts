import type { Story } from "@/story/story";

const story: Story = {
  theme: "carmine",
  photos: "natural",
  opening: "window",
  name: ["Samba Siva", "Dresses"],
  town: "Narasaraopet",
  title: "Samba Siva Dresses, a clothes shop in Narasaraopet",
  description:
    "A clothes shop on Old Police Station Road, Narasaraopet, near the hill where villages bring towers dressed in coloured cloth at Shivaratri.",
  intro: "A clothes shop on Old Police Station Road, in the market centre of Narasaraopet.",
  action: { label: "Call the shop", href: "tel:+919618187689" },
  places: [
    "Narasaraopet and the fields around",
    "The town",
    "Around the market centre",
    "The shop's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "towers",
      menu: "The towers",
      title: "Even the towers dress",
      lead: "At Maha Shivaratri, villages take tall prabhalu to Kotappakonda, the hill of Shiva near Narasaraopet.",
      chapters: [
        {
          title: "Bamboo first, then cloth",
          text: [
            "A prabha is built on bamboo, covered in coloured cloth and lit with electric lamps. Deccan Chronicle puts them at 50 to 70 feet. Nobody asks for that in a medium.",
          ],
          picture: {
            name: "prabha",
            alt: "A tall tapering tower lit green and white at night, with a crowd around its foot",
            caption: "A prabha on its way to the hill during the festival",
          },
        },
        {
          title: "A month of getting ready",
          text: [
            "Villages start building a month before the day. Anyone who has left festival clothes to the last evening may take note.",
          ],
          picture: {
            name: "hill-by-day",
            alt: "A large statue seen from behind, a painted temple tower and people on a hill, with plains far below under a cloudy sky",
            caption: "Kotappakonda by day",
          },
        },
        {
          title: "Then the hill fills",
          text: ["A large fair is held by the hill, and people come in from the country around."],
          picture: {
            name: "hill-at-night",
            alt: "A dense crowd at night below lit temple towers on a hillside",
            caption: "Shivaratri celebrations at Kotappakonda",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "Two in one name",
      text: "Samba Siva is a name of Shiva, read as Shiva together with amba, the Mother. It may also simply be a name in the family. Either way, it makes room for more than one.",
      picture: {
        name: "town",
        alt: "Narasaraopet from the air, with flat roofs, long roads and hills on the horizon",
        caption: "Narasaraopet from above, at Mallamma Centre",
      },
    },
    {
      as: "ledger",
      id: "rail",
      menu: "The clothes",
      on: "deep",
      title: "Small sizes and grand occasions",
      lead: "What Justdial lists for the shop, which it dates to 2002.",
      offers: [
        {
          name: "Children's ready made",
          detail: "For customers who keep outgrowing what they have.",
        },
        {
          name: "Men's ethnic wear",
          detail: "For the days when a shirt and trousers will not do.",
        },
        {
          name: "A phone call first",
          detail: "96181 87689. Ask about the size before crossing town.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from the counter",
      lead: "Each arrow points the true way from the shop.",
      stops: [
        ["Central Bank of india", "Central Bank of India"],
        ["Chilakaluripeta Bus Stop", "Chilakaluripet bus stop"],
        ["Vinkonda Bus Stop", "Vinukonda bus stop"],
        "Sri Krishna Chitralaya",
        ["State Bank of India - Kota Centre Branch", "State Bank, Kota Centre"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Come and be dressed",
      lead: "Old Police Station Road, market centre.",
      note: "Listings disagree about the closing time, so ring 96181 87689 before setting out.",
    },
  ],
  ending: { as: "roof", line: "Dressed for the day" },
  address: ["Old Police Station Road, Market Centre", "Narasaraopet, Andhra Pradesh 522601"],
  phone: { label: "96181 87689", href: "tel:+919618187689" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/5444874822" },
    {
      label: "Justdial's listing",
      href: "https://www.justdial.com/Narasaraopet/Samba-Siva-dress-Beside-SBI-BANK-Narasaraopet-Bazar/9999PX863-X863-161214130738-M2D1_BZDET",
    },
    {
      label: "Deccan Chronicle on the prabhalu",
      href: "https://www.deccanchronicle.com/nation/in-other-news/180223/all-set-for-aps-official-festival-mahashivaratri-on-hilltop-kotappa.html",
    },
    { label: "Wikipedia on Narasaraopet", href: "https://en.wikipedia.org/wiki/Narasaraopet" },
    {
      label: "Sri Sathya Sai Balvikas on the name",
      href: "https://sssbalvikas.in/courses/group-ii/shivaratri/lessons/sambashiva/",
    },
  ],
};

export default story;
