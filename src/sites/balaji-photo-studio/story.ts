import type { Story } from "@/story/story";

const story: Story = {
  theme: "mustard",
  photos: "natural",
  opening: "panel",
  name: ["Balaji", "Photo Studio"],
  town: "Thergaon, Pimpri-Chinchwad",
  title: "Balaji Photo Studio, photos and copies in Thergaon",
  description:
    "A photo studio and copy shop on Babasaheb Ambedkar Path, Thergaon. Two trades, both done with light.",
  intro: "A photo studio that also makes copies, on Babasaheb Ambedkar Path in Thergaon.",
  action: { label: "Find the studio", href: "#visit" },
  places: [
    "Pimpri-Chinchwad and around",
    "Thergaon from above",
    "Around Babasaheb Ambedkar Path",
    "The studio's spot",
  ],
  sections: [
    {
      as: "beside",
      id: "light",
      menu: "Light",
      on: "paper",
      title: "Both trades run on light",
      lead: "A photograph and a photocopy sound like cousins because they are. Each starts with something lit.",
      chapters: [
        {
          title: "Light, or shadow",
          text: [
            "The photo in photograph is Greek for light. Marathi looks at the other side and says छायाचित्र, a shadow picture. Both agree it is you.",
          ],
          picture: {
            name: "niepce-camera",
            alt: "A plain wooden box camera with a round opening, in a glass museum case",
            caption: "A camera of Nicéphore Niépce, about 1820 to 1830, in France",
          },
        },
        {
          title: "A copy before copiers",
          text: [
            "In 1843 Anna Atkins began a book by laying seaweed on treated paper and letting light print it. No camera. The ferns here were made the same way.",
          ],
          picture: {
            name: "fern-print",
            alt: "White shapes of several fern fronds on deep blue paper, labelled by hand",
            caption: "Anna Atkins, a cyanotype of ferns",
          },
        },
      ],
    },
    {
      as: "years",
      id: "same",
      menu: "The same",
      on: "deep",
      title: "Getting the same again",
      lead: "It took some people a long while, and some patience, to make light repeat itself.",
      chapters: [
        {
          year: "1827",
          title: "A view that sat still",
          text: [
            "Niépce fixed the view from his window in France. The exposure may have taken eight hours, or days. Nobody was asked to hold a smile.",
          ],
        },
        {
          year: "1938",
          title: "The first dry copy",
          text: [
            "In New York, Chester Carlson and Otto Kornei copied one line of lettering with bright light and powder. It gave the date and the place.",
          ],
        },
        {
          year: "Today",
          title: "One counter, both jobs",
          text: [
            "In Thergaon a studio takes the picture and makes the copy. The wait has improved.",
          ],
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "What to bring to the counter",
      lead: "It is mapped as a photographer and copy shop, which is two errands in one walk.",
      offers: [
        { name: "Photographs", detail: "Bring your face. It is the one part they cannot lend." },
        { name: "Photocopies", detail: "Bring the original, and take it home with you." },
        { name: "UPI payments", detail: "The map says yes, so the phone can settle up." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Focus on the neighbourhood",
      lead: "Each arrow points the true way from the studio's spot on the map.",
      stops: [
        ["Thergaav High School", "Thergaon High School"],
        ["BapujiBuwa Udyan", "Bapuji Buwa Udyan"],
        ["Thergaav Fire Station", "Thergaon Fire Station"],
        "Thergaon Hospital",
        ["Dilip Vengsarkar Cricket Academy", "Vengsarkar Cricket Academy"],
        "Pavana River",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Now hold still",
      lead: "Babasaheb Ambedkar Path, Jagtap Nagar, Thergaon.",
      note: "No hours or telephone number are listed, so carry the original and come in daylight.",
    },
  ],
  ending: {
    as: "picture",
    line: "Same again?",
    picture: {
      name: "pavana",
      alt: "A broad river between thick green banks, with apartment blocks under a cloudy sky",
      caption: "The Pavana at Ravet, Pune",
    },
  },
  address: ["Babasaheb Ambedkar Path, Jagtap Nagar", "Thergaon, Pimpri-Chinchwad, Maharashtra"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/10591488167" },
    { label: "Wikipedia on Anna Atkins", href: "https://en.wikipedia.org/wiki/Anna_Atkins" },
    {
      label: "Wikipedia on Chester Carlson",
      href: "https://en.wikipedia.org/wiki/Chester_Carlson",
    },
    {
      label: "Wikipedia on Niépce's view",
      href: "https://en.wikipedia.org/wiki/View_from_the_Window_at_Le_Gras",
    },
    { label: "Wiktionary on photograph", href: "https://en.wiktionary.org/wiki/photograph" },
    {
      label: "Wiktionary on छायाचित्र",
      href: "https://en.wiktionary.org/wiki/%E0%A4%9B%E0%A4%BE%E0%A4%AF%E0%A4%BE%E0%A4%9A%E0%A4%BF%E0%A4%A4%E0%A5%8D%E0%A4%B0",
    },
  ],
};

export default story;
