import type { Story } from "@/story/story";

const story: Story = {
  theme: "sky",
  photos: "natural",
  opening: "window",
  name: ["Anna's Ladies", "Beauty Saloon"],
  town: "Varca, Goa",
  title: "Anna's Ladies Beauty Saloon in Varca, Goa",
  description:
    "A ladies' beauty saloon in Varca, South Goa. The name Anna goes back to a word for grace, and Goa has a flower made for the hair.",
  intro: "A ladies' beauty saloon for hair and more in the village of Varca, South Goa.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}, by its map listing.",
  },
  action: { label: "Call the saloon", href: "tel:+918322771852" },
  places: ["The South Goa coast", "Varca and its sands", "Around the road", "The saloon's door"],
  sections: [
    {
      as: "sheets",
      id: "abolim",
      menu: "The flower",
      on: "deep",
      title: "Goa's own hair ornament",
      lead: "Long before serums, there was the abolim, a flower that goes straight into the hair.",
      chapters: [
        {
          title: "Abolim",
          text: [
            "Botanists call it crossandra. Goa calls it abolim and wears it, in shades that run from orange to coral, red and yellow.",
          ],
          picture: {
            name: "abolim",
            alt: "Close view of coral orange abolim flowers among green leaves",
            caption: "Abolim at Calvim, Goa",
          },
        },
        {
          title: "Braided, not pinned",
          text: [
            "The ratan kind stays in bud. It is braided with banana stem fibre into a venni and worn in the hair. The other two kinds are sadim and pixim.",
          ],
          picture: {
            name: "abolim-leaves",
            alt: "Clusters of orange crossandra flowers above dark glossy leaves",
            caption: "Crossandra, the abolim of Konkani",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "chair",
      menu: "The chair",
      on: "paper",
      title: "From fringe to fingertips",
      lead: "What salon listings say is done here. The flowers you may have to bring yourself.",
      offers: [
        { name: "Hair", detail: "Cuts, colour, care and styling, says L'Oréal's salon finder." },
        { name: "Skin", detail: "Listed by a local directory, for faces that have met the beach." },
        { name: "Nails", detail: "Ten small canvases, also on the directory's list." },
        { name: "Makeup", detail: "For the days with a photographer in them." },
      ],
    },
    {
      as: "lit",
      id: "grace",
      on: "field",
      title: "A name that means grace",
      text: "Anna comes from the Hebrew Hannah, a name tied to the word for grace. It may simply be somebody's name. Either way it is a good one to hang over a mirror.",
      picture: {
        name: "sunset",
        alt: "An orange sun going down over the sea, seen from the beach",
        caption: "Sunset at Zalor beach, Varca, 2006",
      },
    },
    {
      as: "beside",
      id: "varca",
      on: "deep",
      title: "Varca keeps up appearances",
      lead: "A village with a handsome church front and a long beach.",
      chapters: [
        {
          title: "The Gloria church",
          text: [
            "The Jesuits put up a chapel of mud and thatch in 1635. After a fire, the villagers built anew in 1700, with two domed towers.",
          ],
          picture: {
            name: "church",
            alt: "The white front of the Gloria church in Varca with two towers and a cross before it",
            caption: "The Gloria church, Varca, 2021",
          },
        },
        {
          title: "The boats",
          text: [
            "The wooden boats on the sand belong to the local fishing community. They get no manicure and look fine.",
          ],
          picture: {
            name: "boat",
            alt: "A wooden fishing boat resting on pale sand with palm trees behind",
            caption: "A boat on Varca beach, 2011",
          },
        },
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Your turn in the chair",
      lead: "In Varca, by the hours on the map.",
      note: "Listings differ on hours and address. One says Virginia Plaza, opposite the Piety chapel, Chadwaddo. Ring 0832 277 1852 first.",
    },
  ],
  ending: { as: "roof", line: "Leave with grace" },
  address: ["Varca Road", "Varca, Goa 403716"],
  phone: { label: "0832 277 1852", href: "tel:+918322771852" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/4591995642" },
    {
      label: "L'Oréal Professionnel salon finder",
      href: "https://hair-salon-en.lorealprofessionnel.com/172412-annas-ladies-beauty-saloon",
    },
    {
      label: "Justdial",
      href: "https://www.justdial.com/Goa/Annas-Ladies-Hair-And-Beauty-Salon-Opposite-Our-Lady-Of-Piety-Chapel-Chadwaddo-Varca-Margao-Varca/0832PX832-X832-220501203915-G4F8_BZDET",
    },
    { label: "Wiktionary on Anna", href: "https://en.wiktionary.org/wiki/Anna" },
    {
      label: "Gomantak Times on abolim",
      href: "https://www.gomantaktimes.com/lifestyle/discover-goas-bright-and-beautiful-abolim-flowers",
    },
    {
      label: "The Goan on the church",
      href: "https://www.thegoan.net/tg-life-sunday/the-our-lady-of-glory-church-at-varca/121669.html",
    },
    { label: "Wikipedia on Varca", href: "https://en.wikipedia.org/wiki/Varca" },
  ],
};

export default story;
