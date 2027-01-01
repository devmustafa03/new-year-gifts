import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  photos: "natural",
  opening: "banner",
  name: ["Rattan's", "Veg & Non Veg"],
  town: "Lal Chowk, Srinagar",
  title: "Rattan's Veg & Non Veg at Lal Chowk, Srinagar",
  description:
    "A restaurant at Lal Chowk in Srinagar serving vegetarian and non-vegetarian food. Ratan means jewel, and the city around it has a few.",
  intro: "A restaurant at Lal Chowk in Srinagar, serving vegetarian and non-vegetarian food.",
  action: { label: "Call Rattan's", href: "tel:+919419150799" },
  places: [
    "Srinagar, its lakes and hills",
    "The city and the Jhelum",
    "The river bends by Lal Chowk",
    "Rattan's on the map",
  ],
  sections: [
    {
      as: "sheets",
      id: "jewels",
      menu: "The jewels",
      title: "Ratan is a word for a jewel",
      lead: "Rattan is very likely just a name. Still, a name like that invites company.",
      chapters: [
        {
          title: "The red one",
          text: [
            "Pampore, known for its saffron, is about 11 kilometres from Lal Chowk.",
            "Each crocus gives three red threads. A kilogram takes about 150,000 flowers, and somebody has to count on patience.",
          ],
          picture: {
            name: "saffron",
            alt: "Botanical plate of a saffron crocus with pale purple flowers, its bulb and its parts",
            caption: "The saffron crocus, from a German book of medicinal plants",
          },
        },
        {
          title: "The wide one",
          text: [
            "Dal Lake is also called Srinagar's Jewel. It is rather large for a ring.",
            "Its shikaras are small paddled boats with canopies.",
          ],
          picture: {
            name: "dal-lake",
            alt: "A lamp post on a stone lakeside wall, with a small boat on still water and hills behind",
            caption: "Dal Lake, Srinagar",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "table",
      menu: "The table",
      on: "paper",
      title: "What comes to the table",
      lead: "Vegetarian and not, as the name says. The listings name these kitchens.",
      offers: [
        { name: "North Indian" },
        { name: "Punjabi" },
        { name: "Mughlai" },
        { name: "Biryani" },
      ],
    },
    {
      as: "beside",
      id: "bridge",
      menu: "The bridge",
      on: "deep",
      title: "The bridge in the address",
      lead: "One listing puts the door at Court Road, Amira Kadal, behind the gurdwara.",
      chapters: [
        {
          title: "Amira Kadal",
          text: [
            "The bridge of that name was built over the Jhelum between 1774 and 1777, under the Afghan governor Amir Khan Jawan Sher.",
            "Kadal is the Kashmiri word you will keep meeting along this river. It means bridge.",
          ],
          picture: {
            name: "jhelum-postcard",
            alt: "Coloured postcard of boats on a river, wooden houses and a tall pointed roof on the bank",
            caption: "The Jhelum at the Shah Hamadan mosque, postcard of about 1910",
          },
        },
        {
          title: "The clock to steer by",
          text: ["Lal Chowk's clock tower is hard to miss. Find it, then ask for the gurdwara."],
          picture: {
            name: "clock-tower",
            alt: "A clock tower lit up against a dark sky",
            caption: "The Ghanta Ghar at Lal Chowk after dark",
          },
        },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Behind the gurdwara",
      lead: "Lal Chowk, by Press Colony, Srinagar.",
      note: "Listed hours differ, and the map pin may be rough. Ring 94191 50799 before setting out.",
    },
  ],
  ending: { as: "roof", line: "One more jewel" },
  address: ["Behind the Gurdwara, Lal Chowk", "Srinagar, Jammu and Kashmir 190001"],
  phone: { label: "94191 50799", href: "tel:+919419150799" },
  sources: [
    {
      label: "The restaurant's map listing",
      href: "https://www.openstreetmap.org/node/8914808471",
    },
    {
      label: "magicpin listing",
      href: "https://magicpin.in/Srinagar/Lal-Chowk/Restaurant/Rattans-Veg-and-Nonveg-Punjabi-Restaurant/store/99770c",
    },
    {
      label: "Zomato listing",
      href: "https://www.zomato.com/srinagar/rattans-veg-non-veg-lal-chowk",
    },
    {
      label: "Wiktionary on ratna",
      href: "https://en.wiktionary.org/wiki/%E0%A4%B0%E0%A4%A4%E0%A5%8D%E0%A4%A8",
    },
    { label: "Wikipedia on Dal Lake", href: "https://en.wikipedia.org/wiki/Dal_Lake" },
    { label: "Wikipedia on Pampore", href: "https://en.wikipedia.org/wiki/Pampore" },
    { label: "Wikipedia on saffron", href: "https://en.wikipedia.org/wiki/Saffron" },
    { label: "Wikipedia on Amira Kadal", href: "https://en.wikipedia.org/wiki/Amira_Kadal" },
    { label: "Wikipedia on Safa Kadal", href: "https://en.wikipedia.org/wiki/Safa_Kadal" },
  ],
};

export default story;
