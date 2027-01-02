import type { Story } from "@/story/story";

const story: Story = {
  theme: "mustard",
  photos: "natural",
  opening: "panel",
  name: ["Vinayak", "Guest House"],
  town: "Bani Park, Jaipur",
  title: "Vinayak Guest House on Kabir Marg, Bani Park, Jaipur",
  description:
    "A guest house with a rooftop restaurant at 4 Kabir Marg, Jaipur, on a road that shares its name with a poet who wanted no guest left hungry.",
  intro: "A guest house with a rooftop restaurant at 4 Kabir Marg, Bani Park.",
  action: { label: "Call the guest house", href: "tel:+911412205260" },
  places: ["Jaipur and its hills", "The city by the railway", "Bani Park", "The guest house roof"],
  sections: [
    {
      as: "sheets",
      id: "kabir",
      menu: "Kabir",
      on: "paper",
      title: "A good road for a guest",
      lead: "The address is Kabir Marg. The poet Kabir had views on feeding visitors.",
      chapters: [
        {
          title: "Just enough, please",
          text: [
            "In a well known couplet Kabir asks for only as much as will feed the family.",
            "It ends “sadhu na bhookha jaye”: let no holy visitor go away hungry.",
          ],
          picture: {
            name: "kabir-loom",
            alt: "A painting of Kabir at a loom outside a thatched hut, with a visitor seated beside",
            caption: "Kabir at the loom, painted at Amber, about 1750 to 1800",
          },
        },
        {
          title: "Painted in this city",
          text: [
            "A Jaipur painter took up Kabir too. In this one the weaving goes on while company sits round, which is how a busy house works.",
          ],
          picture: {
            name: "kabir-saints",
            alt: "A painting of four holy men sitting on a green lawn, one of them working cloth",
            caption: "Kabir with Namdev, Raidas and Pipaji, Jaipur, 1800s",
          },
        },
        {
          title: "Then there is the door",
          text: [
            "Vinayak is a name of Ganesha, honoured at the start of things.",
            "Arrivals count. Jaipur Junction is about 500 m off, so plenty of trips begin or end close by.",
          ],
          picture: {
            name: "junction",
            alt: "The long pink and sandstone front of a large railway station, with people in front",
            caption: "Jaipur Junction railway station",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "house",
      menu: "The house",
      on: "deep",
      title: "The kitchen is upstairs",
      lead: "Reviewers keep praising the food, the staff and the family who run the place.",
      offers: [
        { name: "Rooftop restaurant", detail: "Kabir would want to know that nobody skipped it." },
        { name: "Rooms and a dorm", detail: "Come alone, or bring the people who snore." },
        { name: "Laundry", detail: "For what the road did to the shirt." },
        { name: "A front desk all night", detail: "Listed as open 24 hours, like some trains." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      menu: "Around",
      on: "paper",
      title: "Which way from 4 Kabir Marg",
      lead: "Each arrow points the true way from the door.",
      stops: [
        "Jaipur Junction",
        "Collectorate Circle",
        ["District and Sessions Court Jaipur Metro", "District Court"],
        ["Mahatma Gandhi Ground , Jaipur", "Mahatma Gandhi Ground"],
        "Bani Park Hospital",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Look behind the shops",
      lead: "4 Kabir Marg, near Collectorate Circle, set back behind the shops.",
      note: "Ring 0141 220 5260 before you come, and ask what the roof is cooking.",
    },
  ],
  ending: { as: "roof", line: "Nobody leaves hungry" },
  address: ["4 Kabir Marg, behind the shops, Bani Park", "Jaipur, Rajasthan 302016"],
  phone: { label: "0141 220 5260", href: "tel:+911412205260" },
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/7236021067" },
    {
      label: "Momondo, with guests' reviews",
      href: "https://www.momondo.in/hotels/jaipur/Vinayak-Guest-House.mhd738196.ksp",
    },
    {
      label: "Anuradha Goyal on the couplet",
      href: "https://anuradhagoyal.com/kabir-sakhi-sai-itna-dijiye/",
    },
    { label: "Wikipedia on Kabir", href: "https://en.wikipedia.org/wiki/Kabir" },
    { label: "Wikipedia on Ganesha", href: "https://en.wikipedia.org/wiki/Ganesha" },
  ],
};

export default story;
