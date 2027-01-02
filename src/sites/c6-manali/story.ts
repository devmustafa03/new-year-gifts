import type { Story } from "@/story/story";

const story: Story = {
  theme: "spruce",
  photos: "natural",
  opening: "banner",
  name: ["C6 Manali"],
  town: "Nasogi, Manali",
  title: "C6 Manali, a backpack community house at Nasogi",
  description:
    "C6 Manali is a hostel in a house on a hill at Nasogi, Manali, about a hundred steps up, with dorms, private rooms and a shared kitchen.",
  intro: "A hostel in a house on the hill at Nasogi, above Manali.",
  action: { label: "Call C6", href: "tel:+919003607672" },
  places: [
    "Manali's valley and its snow",
    "Manali along the Beas",
    "Dhungri and Nasogi",
    "The roof of C6",
  ],
  sections: [
    {
      as: "beside",
      id: "climb",
      menu: "The climb",
      on: "paper",
      title: "A hundred steps, then a home",
      lead: "C6 calls itself a backpack community house rather than a regular hostel. First, the stairs.",
      chapters: [
        {
          title: "The way up",
          text: [
            "Its own listing puts it at “100 steps to your second home”. A guest in 2023 put it at about the same. Pack accordingly.",
          ],
          picture: {
            name: "stone-wall",
            alt: "A dry stone wall of flat grey rocks beside grass and trees",
            caption: "A stone wall in Manali, 2009",
          },
        },
        {
          title: "The hill",
          text: [
            "The house stands on a hill in Nasogi, a small and quiet village. Old and New Manali are about twenty minutes away on foot.",
          ],
          picture: {
            name: "apples",
            alt: "Green apples hanging among leaves on a branch",
            caption: "Apples early in the season, Manali, 2009",
          },
        },
        {
          title: "The walls",
          text: [
            "C6's old website said the walls were covered in art and stories from the travellers who stayed. It is a guest book you can't close.",
          ],
          picture: {
            name: "deodars",
            alt: "Tall Himalayan cedars seen from below against a cloudy sky",
            caption: "Himalayan cedars in Manali, 2009",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "house",
      menu: "The house",
      on: "deep",
      title: "What waits at the top",
      lead: "A bed, a kitchen and people to talk to, in roughly the order you will want them.",
      offers: [
        { name: "Dorms of four", detail: "Mixed or female. Four beds, so you learn the names." },
        { name: "Private rooms", detail: "For when the community should stop at the door." },
        {
          name: "A community kitchen",
          detail: "Open for cooking or masala chai. The chai is the usual excuse.",
        },
        {
          name: "Meals",
          detail: "By the listing they come with the stay. Ask which ones when you book.",
        },
        {
          name: "No curfew",
          detail: "Though the steps are harder after dark, as one guest pointed out.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Once you are back down",
      lead: "Each arrow points the true way from the house, as the map has it.",
      stops: [
        ["Delhi Public School", "Delhi Public School"],
        "Nasogi",
        "Lion King Rock",
        ["Museum of Himachal Culture & Folk Arts", "Himachal folk museum"],
        "Hadimba Devi Temple",
        "Manalsu Nala",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Now find the first step",
      lead: "Near Delhi Public School, on the Hadimba Temple side of Manali.",
      note: "Check in closes at 11 at night. Ring 90036 07672 first. Guests are 18 or over, and no pets.",
    },
  ],
  ending: {
    as: "picture",
    line: "Worth the climb",
    picture: {
      name: "evening-peaks",
      alt: "Snowy mountain ridges in low evening sun above dark forested slopes",
      caption: "Sunset on the mountains at Manali",
    },
  },
  address: ["School Road, Dhungri", "Manali, Himachal Pradesh 175131"],
  phone: { label: "90036 07672", href: "tel:+919003607672" },
  sources: [
    { label: "The hostel's map listing", href: "https://www.openstreetmap.org/node/5796130253" },
    {
      label: "Hostelworld on C6 Manali",
      href: "https://www.hostelworld.com/hostels/p/283355/c6-manali/",
    },
    {
      label: "C6's old website, archived",
      href: "https://web.archive.org/web/20220102175540/https://c6manali.com/",
    },
  ],
};

export default story;
