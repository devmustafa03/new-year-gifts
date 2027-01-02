import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "sill",
  name: ["The Corner", "Grill"],
  town: "Whitemarsh Island, Georgia",
  title: "The Corner Grill on Whitemarsh Island, Savannah",
  description:
    "Burgers, sandwiches and salads at 111 Jazie Drive, Suite A, Whitemarsh Island, Savannah. Home of a burger called the Corner.",
  intro: "Burgers, sandwiches and salads on Jazie Drive, Whitemarsh Island, by Savannah.",
  action: { label: "Call the grill", href: "tel:+19123351905" },
  places: [
    "Savannah and its marshes",
    "Whitemarsh Island",
    "Around Jazie Drive",
    "111 Jazie Drive",
  ],
  sections: [
    {
      as: "beside",
      id: "corner",
      menu: "The Corner",
      on: "paper",
      title: "What it takes to be a Corner",
      lead: "One burger on the list is named for the house. An online menu shows what goes on it.",
      chapters: [
        {
          title: "A tomato, early",
          text: [
            "Fried green tomato goes on the Corner. Some tomatoes are born to ripen. Others are called up early.",
          ],
          picture: {
            name: "tomato",
            alt: "Painting of a leafy tomato plant with small yellow flowers and small fruit",
            caption: "A tomato plant, from an old book of plants",
          },
        },
        {
          title: "A pepper, in cheese",
          text: [
            "Then pimento cheese, with garlic dressing. The pimento is a pepper of the species Capsicum annuum.",
          ],
          picture: {
            name: "pepper",
            alt: "Botanical plate of a pepper plant with white flowers and a long red pepper",
            caption: "Capsicum annuum, drawn for a German book of medicinal plants",
          },
        },
        {
          title: "And the rest",
          text: [
            "Pickled onions, lettuce, pickles and crumbled bacon. A corner has only two sides. This one has more.",
          ],
          picture: {
            name: "onion",
            alt: "Botanical plate of chives with pink flowers beside an onion with its leaves and roots",
            caption: "Chives, left, and an onion, right",
          },
        },
      ],
    },
    {
      as: "menu",
      id: "menu",
      menu: "The menu",
      on: "deep",
      title: "What else turns up",
      lead: "The Corner has company. This is some of the rest, as an online menu lists it.",
      groups: [
        {
          title: "Burgers or chicken",
          items: [
            { name: "Basic", detail: "Lettuce, tomato, onions, pickles and mayo" },
            {
              name: "Corner",
              detail: "Fried green tomato, pimento cheese, bacon, garlic dressing",
            },
            { name: "Carolina", detail: "American cheese, mayo, onions and slaw on a hoagie" },
            { name: "Border", detail: "Fried jalapeños, black bean purée, chipotle ranch" },
            { name: "Black & Blue", detail: "Blackened, with blue cheese" },
            { name: "Mcdowell", detail: "Double meat and special sauce" },
          ],
        },
        {
          title: "Other stuff",
          items: [
            { name: "Chicken Fingers", detail: "Sliced chicken breast with one sauce" },
            {
              name: "The Wade",
              detail: "Thick bologna, jalapeño pimento cheese, mustard, pickles",
            },
            { name: "Gyro", detail: "Lettuce, tzatziki and feta dressing" },
            { name: "Hot Dogs", detail: "Naked, Carolina or your way, within reason" },
          ],
        },
        {
          title: "Sides and sauces",
          items: [
            { name: "Fried Green Tomatoes", detail: "With chipotle ranch" },
            { name: "Fresh Cut Fries", detail: "Or feta, sweet potato or potato skin style" },
            { name: "Corner Hot Sauce", detail: "One of the dips, naturally" },
          ],
        },
      ],
      note: "From an online menu listing, which may be behind the kitchen. Ask what is on today.",
    },
    {
      as: "beside",
      id: "island",
      menu: "The island",
      on: "paper",
      title: "Corners run in the family",
      lead: "Savannah was planned as wards, each built around a square. That is a lot of corners.",
      chapters: [
        {
          title: "The town on paper",
          text: [
            "James Oglethorpe established Savannah in 1733. His ward became the pattern the town grew by, and Savannah reached twenty four of them.",
          ],
          picture: {
            name: "savannah-1734",
            alt: "Old engraving of a cleared square of land with rows of small houses, forest around it and ships on a river",
            caption: "Savannah as it stood on March 29, 1734",
          },
        },
        {
          title: "Say it Whit-marsh",
          text: [
            "The grill is out on Whitemarsh Island, ringed by tidal water, with US 80 running across it toward Tybee one way and Savannah the other.",
          ],
          picture: {
            name: "marsh",
            alt: "A twisted weathered tree at the edge of a grassy salt marsh under a blue sky",
            caption: "A tree at the edge of a salt marsh in Savannah",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Around the corner",
      lead: "Each arrow points the true way from the door at 111 Jazie Drive.",
      stops: [
        ["Leopold’s Ice Cream", "Leopold’s Ice Cream"],
        "Publix",
        "Marshpoint Elementary School",
        ["Gray's Community Park - Neighborhood Park 12", "Gray’s Community Park"],
        "Islands High School",
        "Islands Library",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Turn in at Jazie Drive",
      lead: "111 Jazie Drive, Suite A, Whitemarsh Island.",
      note: "Listings disagree about the hours, so ring first: (912) 335-1905.",
    },
  ],
  ending: { as: "roof", line: "See you at the Corner" },
  address: ["111 Jazie Drive, Suite A", "Savannah, GA 31410"],
  phone: { label: "(912) 335-1905", href: "tel:+19123351905" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11417053905" },
    {
      label: "Allmenus listing of the menu",
      href: "https://www.allmenus.com/ga/savannah/806486-the-corner-grill/menu/",
    },
    {
      label: "Wikipedia on Whitemarsh Island",
      href: "https://en.wikipedia.org/wiki/Whitemarsh_Island,_Georgia",
    },
    {
      label: "Wikipedia on the Oglethorpe Plan",
      href: "https://en.wikipedia.org/wiki/Oglethorpe_Plan",
    },
    { label: "Wikipedia on the pimiento", href: "https://en.wikipedia.org/wiki/Pimiento" },
  ],
};

export default story;
