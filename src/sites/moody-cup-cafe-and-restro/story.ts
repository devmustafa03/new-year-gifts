import type { Story } from "@/story/story";

const story: Story = {
  theme: "marquee",
  photos: "natural",
  opening: "banner",
  name: ["Moody Cup"],
  town: "Keshavpuram, Kanpur",
  title: "Moody Cup Cafe and Restro, Keshavpuram, Kanpur",
  description:
    "A cafe in Keshavpuram, Kanpur, with chai, coffee, snacks and Chinese. In Sanskrit one word, rasa, means both taste and mood.",
  intro: "A cafe and restaurant in Vikas 1, Keshavpuram, Kanpur.",
  action: { label: "Call the cafe", href: "tel:+917268807166" },
  places: [
    "Kanpur and the Ganga",
    "The north of the city",
    "Around Keshavpuram",
    "The cafe's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "moods",
      menu: "The moods",
      title: "Taste is a mood",
      lead: "Rasa means juice or taste. In Indian theory of art it is also the mood a work leaves you in.",
      chapters: [
        {
          title: "Hasya, laughter",
          text: [
            "The old treatise on theatre, the Natya Shastra, counts eight such flavours. Laughter is one. It is best shared across a table, over something with too much cheese.",
          ],
          picture: {
            name: "spring",
            alt: "Painting of two women picking from blossoming trees beside a stream",
            caption: "Vasanta Ragini, a spring melody, in the National Museum, Delhi",
          },
        },
        {
          title: "Adbhuta, wonder",
          text: [
            "Amazement has its own place on the list. So does whoever first thought of putting honey on chilli potato.",
          ],
          picture: {
            name: "storm",
            alt: "Painting of women on a terrace under dark clouds and forked lightning",
            caption: "A storm painted in Lucknow around 1760, from the V&A, London",
          },
        },
        {
          title: "Shanta, calm",
          text: [
            "Later writers added a ninth: peace. One of them likened it to the string that holds a necklace of the other eight. A cup of tea does similar work.",
          ],
          picture: {
            name: "listening",
            alt: "Painting of women seated and standing on a white terrace under a large tree",
            caption: "Listening to music, painted in Lucknow, 1780 to 1800",
          },
        },
      ],
    },
    {
      as: "menu",
      id: "card",
      menu: "The card",
      on: "paper",
      title: "Something for every temper",
      lead: "From the cafe's printed card.",
      groups: [
        {
          title: "Chai paani",
          items: [
            { name: "Kulhad chai", detail: "Also plain chai, green tea and lemon tea." },
            { name: "Kulhad coffee", detail: "Black coffee too, for the sterner moods." },
            { name: "Virgin mojito" },
            { name: "Masala cold drink" },
          ],
        },
        {
          title: "Moody Cup special",
          items: [{ name: "McCain fries" }, { name: "Cheese potato shots" }],
        },
        {
          title: "Snacks",
          items: [
            { name: "Honey chilli potato" },
            { name: "Paneer pav bhaji" },
            { name: "Masala french fries" },
          ],
        },
        {
          title: "Chinese",
          items: [
            { name: "Chilli garlic noodles" },
            { name: "Paneer fried rice" },
            { name: "Manchurian", detail: "Dry or gravy." },
            { name: "Chilli paneer", detail: "Dry or gravy." },
          ],
        },
        {
          title: "And the rest",
          items: [
            { name: "Maggi", detail: "Veggie, butter or paneer." },
            { name: "Pasta", detail: "Red sauce, white sauce or special." },
            { name: "Sandwiches", detail: "Grilled, cheese or corn." },
            { name: "Pizza", detail: "Onion capsicum, margherita, cheese burst and more." },
          ],
        },
      ],
      note: "The card seen online is dated 2022. Ask at the counter for today's list and prices.",
    },
    {
      as: "lit",
      id: "gallery",
      on: "deep",
      title: "Moods were painted too",
      text: "Painters in India made sets called ragamala, a garland of melodies, giving each tune a scene and a mood. Nobody is known to have painted one for a cold coffee.",
      picture: {
        name: "peacocks",
        alt: "Painting of a woman reaching to a peacock beside a tall pavilion under a dark sky",
        caption: "Madhu Madhavi Ragini, Rajasthan, National Museum, Delhi",
      },
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "paper",
      title: "Before or after the cup",
      lead: "Arrows from the door, for a walk in whatever mood.",
      stops: [
        "Keshav Park",
        ["Indian Institute of Pulses Research", "Pulses Research"],
        ["Vishwavidyalaya", "Vishwavidyalaya metro"],
        ["Chhatrapati Shahu Ji Maharaj University", "Kanpur University"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come in any mood",
      lead: "K-14, Vikas 1, Keshavpuram, Kanpur.",
      note: "Listings disagree about the hours. Ring 72688 07166 before setting out.",
    },
  ],
  ending: { as: "roof", line: "Pick a mood, then a cup" },
  address: ["K-14, Vikas 1, Keshavpuram", "Kanpur, Uttar Pradesh"],
  phone: { label: "72688 07166", href: "tel:+917268807166" },
  sources: [
    { label: "The cafe's map listing", href: "https://www.openstreetmap.org/way/1489353736" },
    {
      label: "The cafe and its card on magicpin",
      href: "https://magicpin.in/Kanpur/Keshavpuram/Restaurant/Moody-Cup-Cafe-and-Restro/store/15729b8/menu",
    },
    { label: "Wikipedia on rasa", href: "https://en.wikipedia.org/wiki/Rasa_(aesthetics)" },
    { label: "Wikipedia on ragamala", href: "https://en.wikipedia.org/wiki/Ragamala_paintings" },
  ],
};

export default story;
