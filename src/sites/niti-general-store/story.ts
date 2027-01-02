import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "banner",
  name: ["Niti", "General Store"],
  town: "Parel, Mumbai",
  title: "Niti General Store, grocery at Abhyudaya Nagar, Parel",
  description:
    "A grocery store on G D Ambekar Marg at Abhyudaya Nagar, Parel. Niti is the wise conduct of life, and India has been telling stories about it for centuries.",
  intro: "A grocery and general store on G D Ambekar Marg, at Abhyudaya Nagar in Parel.",
  action: { label: "Call the store", href: "tel:+919920783438" },
  places: [
    "Mumbai between two waters",
    "Parel and the mill district",
    "Abhyudaya Nagar",
    "The store's door",
  ],
  sections: [
    {
      as: "years",
      id: "niti",
      menu: "The name",
      on: "paper",
      title: "Five books of niti",
      lead: "Niti is conduct and guidance. The Panchatantra teaches it in five parts, mostly by way of animals.",
      chapters: [
        {
          year: "300",
          title: "Think before you push",
          text: [
            "The book dates from around 300 CE, by an educated guess. In one tale a hare shows an elephant king the moon in a lake, and talks the whole herd into leaving.",
          ],
          picture: {
            name: "elephants",
            alt: "Painting of blue elephants walking over small white hares",
            caption: "The elephants and the hares, Rajasthan, 1700s",
          },
        },
        {
          year: "550",
          title: "Good advice travels",
          text: [
            "By 550 it was in Persian. In another tale the ocean takes a plover's eggs, the birds call for help, and the ocean has to give them back. Keep your receipts.",
          ],
          picture: {
            name: "birds",
            alt: "Painting of many birds beside water full of fish and other creatures",
            caption: "The birds take on the ocean, Rajasthan, 1700s",
          },
        },
        {
          year: "1700s",
          title: "Mind your own mouth",
          text: [
            "A painter of the day caught two geese carrying a tortoise on a stick. Her one job is to hold on with her mouth. People comment, she answers, and that is the end of the flight.",
          ],
          picture: {
            name: "turtle",
            alt: "Painting of people pointing up at birds carrying a tortoise on a stick",
            caption: "The talkative turtle, painted in Rajasthan",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "field",
      title: "The practical side of niti",
      lead: "Stories are all very well. Somebody still has to sell the rice.",
      offers: [
        { name: "Grocery and staples", detail: "The trade the store is listed under." },
        {
          name: "Home delivery",
          detail: "Listed by Justdial. Even a tortoise can wait at home for it.",
        },
        {
          name: "Since 1952",
          detail: "By its Justdial listing. Plenty of time to practise good conduct.",
        },
        {
          name: "A telephone",
          detail: "99207 83438, as listed on magicpin. Ask before you walk over.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "ground",
      title: "Mill country, every way",
      lead: "Parel belongs to Girangaon, the mill village, and the map still marks its mills all round the door.",
      stops: [
        ["Western India Spinning and Weaving Mills", "Western India Mills"],
        "Finlay Mills",
        ["Cotton Green", "Cotton Green station"],
        "Digvijay Mills",
        "Chintamani Ganesh Temple",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Find the moral",
      lead: "37/2602 G D Ambekar Marg, which is also Parel Tank Road, at Abhyudaya Nagar.",
      note: "No hours are given here. Ring 99207 83438 before making a special trip.",
    },
  ],
  ending: { as: "roof", line: "Moral: shop local" },
  address: ["37/2602 G D Ambekar Marg", "Abhyudaya Nagar, Parel, Mumbai"],
  phone: { label: "99207 83438", href: "tel:+919920783438" },
  sources: [
    { label: "The store's map listing", href: "https://www.openstreetmap.org/node/5921458094" },
    {
      label: "magicpin on the store",
      href: "https://magicpin.in/Mumbai/Parel/Grocery/Niti-General-Abhyudaya-Nagar/store/427c83/",
    },
    {
      label: "Justdial on the store",
      href: "https://www.justdial.com/Mumbai/Niti-General-Stores-Kala-Chowki/022PXX22-XX22-120305233903-N2R6_BZDET",
    },
    {
      label: "Wiktionary on niti",
      href: "https://en.wiktionary.org/wiki/%E0%A4%A8%E0%A5%80%E0%A4%A4%E0%A4%BF",
    },
    { label: "Wikipedia on the Panchatantra", href: "https://en.wikipedia.org/wiki/Panchatantra" },
    {
      label: "Wikipedia on the tortoise and the birds",
      href: "https://en.wikipedia.org/wiki/The_Tortoise_and_the_Birds",
    },
    {
      label: "Ryder's Panchatantra",
      href: "https://shreevatsa.appspot.com/sanskrit/panchatantra/ryder-hertel.html",
    },
    { label: "Wikipedia on Girangaon", href: "https://en.wikipedia.org/wiki/Girangaon" },
  ],
};

export default story;
