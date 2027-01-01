import type { Story } from "@/story/story";

const story: Story = {
  theme: "tangerine",
  photos: "natural",
  opening: "sill",
  name: ["Tandoorworkz"],
  town: "C G Road, Ahmedabad",
  title: "Tandoorworkz, North Indian food by Parimal Garden, Ahmedabad",
  description:
    "A North Indian restaurant opposite Parimal Garden in Ahmedabad, named after an oven with a very old word for a name.",
  intro: "A North Indian restaurant opposite Parimal Garden, off C G Road, Ahmedabad.",
  action: { label: "Call the restaurant", href: "tel:+919016861000" },
  places: ["Ahmedabad", "Across the Sabarmati", "Around Parimal Garden", "The restaurant's door"],
  sections: [
    {
      as: "sheets",
      id: "word",
      menu: "The oven",
      title: "The oven came first",
      lead: "Half of the name is a clay oven. The other half arrived a few thousand years later, with a z.",
      chapters: [
        {
          title: "An old, old word",
          text: [
            "Tandoor came to English from Hindustani and Persian. It is traced back to the Akkadian tinuru, a word already in the Epic of Gilgamesh.",
          ],
          picture: {
            name: "old-oven",
            alt: "A large cracked clay jar-shaped oven with a hole in its side, in a glass case",
            caption: "A tannur, a cousin by name, in the museum at Elche, Spain",
          },
        },
        {
          title: "Bread on the wall",
          text: [
            "The dough is stuck to the hot inside wall and bakes there. A tandoor can reach 480 degrees, which is no place for fingers.",
          ],
          picture: {
            name: "breads",
            alt: "Round flatbreads baking on the inner wall of a soot-blackened arched clay oven",
            caption: "Flatbreads in an Uzbek tandoor",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "order",
      menu: "To eat",
      on: "paper",
      title: "What the oven has for company",
      lead: "North Indian cooking, vegetarian and not. These turn up in listings and reviews.",
      offers: [
        { name: "Tandoori chicken", detail: "The dish the name more or less promises." },
        { name: "Rogan josh", detail: "For those who like something to mop up." },
        { name: "Chicken Afghani roll", detail: "Dinner that can be held in one hand." },
        { name: "Paneer roll", detail: "The same good idea, without the chicken." },
        { name: "Chicken and cheese sandwich", detail: "Even a tandoor place has a soft side." },
      ],
    },
    {
      as: "beside",
      id: "garden",
      menu: "The garden",
      on: "deep",
      title: "The garden over the road",
      lead: "Parimal Garden dates from 1960 and reopened after restoration in 2022. Its gate faces this door.",
      chapters: [
        {
          title: "A pond in the middle",
          text: ["The lotus pond sits at the centre, ringed by a hundred benches."],
          picture: {
            name: "lilies",
            alt: "A pond covered in round green leaves with a single pink bud",
            caption: "The pond at Parimal Garden in 2009",
          },
        },
        {
          title: "Regulars",
          text: ["Some visitors skip the gate and take the fence."],
          picture: {
            name: "garden",
            alt: "A long-tailed monkey walking along a fence rail with lawn and trees behind",
            caption: "A langur on the garden fence, 2009",
          },
        },
        {
          title: "Smaller regulars",
          text: ["Others stay low and keep an eye out for crumbs."],
          picture: {
            name: "squirrel",
            alt: "A striped squirrel on the foot of a broad tree trunk, pink petals on the ground",
            caption: "A squirrel at Parimal Garden, 2009",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "From the door, every which way",
      lead: "Each arrow points the true way. The road itself is named for Chimanlal Girdharlal, a businessman.",
      stops: [
        "Parimal Garden",
        "British Library, Ahmedabad",
        "Thakorbhai Desai Hall",
        "Gujarat College",
        "Law Garden",
        ["Paldi (suburb)", "Paldi"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Look opposite the garden gate",
      lead: "7 Dev Complex, opposite the main gate of Parimal Garden, off C G Road.",
      note: "Listings differ on hours and numbers, so ring 90168 61000 before setting out.",
    },
  ],
  ending: { as: "roof", line: "The oven is the old part" },
  address: ["GF 7 Dev Complex, off C G Road", "Ahmedabad, Gujarat 380006"],
  phone: { label: "90168 61000", href: "tel:+919016861000" },
  sources: [
    {
      label: "The restaurant's map listing",
      href: "https://www.openstreetmap.org/node/4633783690",
    },
    {
      label: "EazyDiner listing",
      href: "https://www.eazydiner.com/ahmedabad/tandoorworkz-c-g-road-west-ahmedabad-643063",
    },
    {
      label: "Knocksense on the food",
      href: "https://www.knocksense.com/ahmedabad/from-biryanis-to-kebabs-top-7-non-veg-restaurants-in-ahmedabad-for-meaty-and-hearty-delights/",
    },
    {
      label: "Reviews on nearbuy",
      href: "https://www.nearbuy.com/ahmedabad/tandoorworkz-ambavadi/reviews",
    },
    { label: "Wikipedia on the tandoor", href: "https://en.wikipedia.org/wiki/Tandoor" },
    { label: "Wikipedia on Parimal Garden", href: "https://en.wikipedia.org/wiki/Parimal_Garden" },
    {
      label: "Wikipedia on C G Road",
      href: "https://en.wikipedia.org/wiki/Chimanlal_Girdharlal_Road",
    },
  ],
};

export default story;
