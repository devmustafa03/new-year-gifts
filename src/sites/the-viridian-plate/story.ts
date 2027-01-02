import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "panel",
  name: ["The Viridian", "Plate"],
  town: "Thiruvanmiyur, Chennai",
  title: "The Viridian Plate, a vegan restaurant in Thiruvanmiyur",
  description:
    "A vegan restaurant on 3rd East Street, Thiruvanmiyur, named with a painter's green that takes its name from the Latin for green.",
  intro: "A vegan restaurant on 3rd East Street in Thiruvanmiyur, Chennai.",
  action: { label: "Call the restaurant", href: "tel:+919940125450" },
  places: [
    "Chennai and the coast",
    "South Chennai by the sea",
    "Around Kamaraj Nagar",
    "The restaurant's door",
  ],
  sections: [
    {
      as: "years",
      id: "green",
      menu: "The green",
      on: "paper",
      title: "A green that did no harm",
      lead: "Viridian comes from viridis, Latin for green. Painters got it after some far riskier greens.",
      chapters: [
        {
          year: "1838",
          title: "Made in Paris",
          text: ["A colour maker called Pannetier first prepared it, and kept the recipe secret."],
          picture: {
            name: "swatches",
            alt: "Painted patches of two blue greens side by side on white paper",
            caption: "Viridian, left, beside another green, phthalocyanine",
          },
        },
        {
          year: "1859",
          title: "Made cheaper",
          text: [
            "The chemist Guignet patented a cheaper way to make it. In printing and watercolour it soon replaced emerald green, which was poisonous.",
          ],
        },
        {
          year: "1877",
          title: "Caught a train",
          text: [
            "Monet painted the train from Normandy pulling into a Paris station. It is one of the pictures known to have viridian in it.",
          ],
          picture: {
            name: "station-monet",
            alt: "Painting of a steam train under a glass station roof, full of smoke",
            caption: "Monet, Arrival of the Normandy Train, 1877",
          },
        },
      ],
    },
    {
      as: "beside",
      id: "kitchen",
      menu: "The kitchen",
      on: "deep",
      title: "From Pondicherry, with plants",
      lead: "Before it was a plate it was Vegan Zeals, down the coast.",
      chapters: [
        {
          title: "Vegan Zeals",
          text: [
            "VeganFirst announced its opening in Pondicherry for December 2018, under Gayathri Shankar, vegan for eleven months by then.",
            "Today the kitchen is in Thiruvanmiyur. Swiggy's food blog calls it family run and wholly vegan.",
          ],
        },
        {
          title: "Big green fruit",
          text: [
            "Jackfruit does the heavy lifting in the biryani that listings and diners keep naming. It is well built for heavy lifting.",
          ],
          picture: {
            name: "jackfruit-tree",
            alt: "Several green jackfruits hanging from a tree trunk among leaves",
            caption: "Jackfruit on the tree",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "plate",
      menu: "The plate",
      on: "paper",
      title: "What turns up on the plate",
      lead: "Named by food writers and diners. The menu can change, so ask.",
      picture: {
        name: "jackfruit-split",
        alt: "A jackfruit cut in two, showing yellow pods around a white core",
        caption: "A jackfruit, opened",
      },
      offers: [
        { name: "Jackfruit biryani", detail: "The one that comes up again and again." },
        { name: "Chettinad pepper tofu", detail: "Pepper from the south, tofu from the bean." },
        { name: "Tofu butter masala", detail: "The butter is in the name. The dairy isn't." },
        { name: "Curd rice", detail: "Made with curd from plants." },
        { name: "A vegan shop", detail: "Listings mention one on the premises." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Arrows from 3rd East Street",
      lead: "Each one points the true way from the door. A book shop is first, about a hundred metres off.",
      on: "deep",
      stops: [
        "Panuval Book Shop",
        "Government Playground",
        ["Thiruvanmiyur MTC Terminus", "Bus terminus"],
        ["Marudeeswarar Temple", "Marundeeswarar Temple"],
        "Kalakshetra Foundation",
        ["Tiruvanmiyur", "Thiruvanmiyur station"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Bring an appetite",
      lead: "17/9, 3rd East Street, Kamaraj Nagar, Thiruvanmiyur.",
      note: "Listings disagree about Mondays, so ring before setting out: 99401 25450 or 93637 61804.",
    },
  ],
  ending: { as: "roof", line: "No harm done" },
  address: ["17/9, 3rd East Street, Kamaraj Nagar", "Thiruvanmiyur, Chennai 600041"],
  phone: { label: "99401 25450", href: "tel:+919940125450" },
  sources: [
    {
      label: "The restaurant's map listing",
      href: "https://www.openstreetmap.org/node/14377046402",
    },
    {
      label: "Swiggy on Chennai's vegan restaurants",
      href: "https://blog.swiggy.com/order-food-online/best-vegan-restaurants-in-chennai/",
    },
    { label: "District's list", href: "https://www.district.in/blog/vegan-restaurants-chennai" },
    {
      label: "Yappe's listing",
      href: "https://yappe.in/tamil-nadu/chennai/the-viridian-plate/423596",
    },
    {
      label: "VeganFirst on Vegan Zeals",
      href: "https://www.veganfirst.com/article/new-vegan-cafe-in-puducherry-to-launch-alongside-earth-story",
    },
    { label: "Wikipedia on viridian", href: "https://en.wikipedia.org/wiki/Viridian" },
    {
      label: "Pigments through the Ages on viridian",
      href: "https://www.webexhibits.org/pigments/indiv/history/viridian.html",
    },
  ],
};

export default story;
