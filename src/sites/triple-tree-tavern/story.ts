import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "banner",
  name: ["Triple Tree", "Tavern"],
  town: "Clifton, Colorado",
  title: "Triple Tree Tavern, a biker bar in Clifton, Colorado",
  description:
    "A biker bar on 2nd Street in Clifton, Colorado, where a bank once stood. Pool, darts, karaoke and live music, from noon every day.",
  intro: "A biker bar under the Book Cliffs, on the corner where the bank used to be.",
  action: { label: "Find the tavern", href: "#visit" },
  places: [
    "The Grand Valley",
    "Clifton, below the cliffs",
    "The tracks through town",
    "2nd Street",
  ],
  sections: [
    {
      as: "sheets",
      id: "corner",
      menu: "The corner",
      on: "paper",
      title: "A bank stood on this corner",
      lead: "It used to take deposits. Now it takes orders.",
      chapters: [
        {
          title: "First State Bank of Clifton",
          text: [
            "In the early 1900s this was the bank's address. One visitor to the bar came home talking about a vault, old post office boxes and bullet holes. Order something, then ask which of those are still there.",
          ],
          picture: {
            name: "f-road",
            alt: "A wide road through Clifton with low shops, power lines and a long snowy mesa behind",
            caption: "F Road in Clifton, with Grand Mesa at the end of it",
          },
        },
        {
          title: "Mount Garfield, 6,765 feet",
          text: [
            "The cliffs behind town top out here, nearly 2,000 feet above the valley floor. The mountain is named for the president who was killed in 1881, and the California Zephyr runs along the foot of it.",
          ],
          picture: {
            name: "zephyr-under-garfield",
            alt: "A silver passenger train running past yellow cottonwoods, with Mount Garfield behind",
            caption: "The Zephyr passing under Mount Garfield",
          },
        },
        {
          title: "First light and last light",
          text: [
            "The road follows the cliffs, and the cliffs change color at both ends of the day. It is two miles from the bar. Ride out and look, then come back and tell someone. The bar opens at noon, which favors the evening.",
          ],
          picture: {
            name: "truck-at-dusk",
            alt: "A red truck on a dark road under Mount Garfield, with an orange sky behind",
            caption: "An orange sky on the road below Mount Garfield",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "inside",
      menu: "What's on",
      title: "From noon, every day",
      lead: "Some nights have a plan. The rest have a pool table.",
      offers: [
        {
          name: "Karaoke",
          detail: "Mondays, and once more before the week is out. Nobody is keeping score.",
        },
        { name: "Live music", detail: "Toward the weekend. Call to ask which night." },
        { name: "Pool and darts", detail: "For settling things politely." },
        { name: "A patio", detail: "Same company, more air." },
      ],
    },
    {
      as: "row",
      id: "rides",
      menu: "Rides",
      on: "paper",
      title: "Ride first",
      lead: "Three roads worth doing before the first drink.",
      stops: [
        {
          picture: {
            name: "highway-65",
            alt: "An empty two-lane highway curving under a layered rock wall",
          },
          name: "Highway 65",
          away: "A 63-mile byway over Grand Mesa",
        },
        {
          picture: {
            name: "peach-orchard",
            alt: "Rows of young peach trees under dark clouds, with cliffs in the distance",
          },
          name: "Palisade",
          away: "Peach orchards, five miles east",
        },
        {
          picture: {
            name: "rim-rock-drive",
            alt: "A motorcycle on a yellow-lined road between tall walls of orange rock",
          },
          name: "Rim Rock Drive",
          away: "23 miles through Colorado National Monument",
        },
      ],
    },
    {
      as: "then",
      id: "then",
      title: "Clifton in 1962",
      lead: "Orchards, canals and a few streets by the railroad. The purple was added on a later visit.",
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      title: "On 2nd Street, by the tracks",
      note: "Open from noon, every day. Listings don't agree on closing time, so call ahead if you're coming late.",
    },
  ],
  ending: {
    as: "picture",
    line: "See you under the mountain",
    picture: {
      name: "mount-garfield",
      alt: "Mount Garfield lit gold by low sun, with its reflection in the roof of a car",
    },
  },
  address: ["201 2nd Street", "Clifton, CO 81520"],
  phone: { label: "(970) 644-5379", href: "tel:+19706445379" },
  sources: [
    {
      label: "The Daily Sentinel",
      href: "https://www.gjsentinel.com/news/western_colorado/the-once-and-future-community-of-clifton/article_d8c753e8-8555-11ec-bccd-e71c9ed353e4.html",
    },
    {
      label: "National Park Service",
      href: "https://www.nps.gov/places/rim-rock-drive-colorado-national-monument.htm",
    },
    { label: "Colorado.com", href: "https://www.colorado.com/activities/scenic-drives" },
    {
      label: "Mount Garfield on Wikipedia",
      href: "https://en.wikipedia.org/wiki/Mount_Garfield_(Mesa_County,_Colorado)",
    },
  ],
};

export default story;
