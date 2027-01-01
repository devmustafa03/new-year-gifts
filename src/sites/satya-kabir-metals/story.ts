import type { Story } from "@/story/story";

const story: Story = {
  theme: "walnut",
  photos: "natural",
  opening: "panel",
  name: ["Satya Kabir", "Metals"],
  town: "Chhindwara",
  title: "Satya Kabir Metals, utensils near Chhindwara Junction",
  description:
    "Brass, steel and puja utensils near Chhindwara Junction. The shop carries Kabir's name, and a couplet of Kabir's has a view on things that break.",
  intro: "A shop for brass and steel utensils on Railway Station Road in Chhindwara.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Open again {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919407058106" },
  places: [
    "The country around Chhindwara",
    "Chhindwara town",
    "By the railway station",
    "The shop's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "couplet",
      menu: "The couplet",
      on: "deep",
      title: "Kabir had a view on breakages",
      lead: "This shop carries the name of a fifteenth century poet, and he left a useful couplet.",
      chapters: [
        {
          title: "A hundred times",
          text: [
            "“Sona sajjan sadhu jan, tuti jutai sau bar,” the couplet begins. Gold and good people can break a hundred times and still be joined again.",
          ],
          picture: {
            name: "kabir",
            alt: "Painting of four saintly poets seated on grass, one of them working at a loom",
            caption: "Kabir and other poet saints, a painting from Jaipur",
          },
        },
        {
          title: "One knock",
          text: [
            "The second line is about the other sort, who are like a potter's clay pot. One knock, one crack, and that is that.",
            "A shop full of metal can read this with a fairly easy mind.",
          ],
          picture: {
            name: "lota",
            alt: "The underside of an old brass pot, scratched with letters, on a wooden board",
            caption: "The underside of an old brass lota",
          },
        },
      ],
    },
    {
      as: "spread",
      id: "shelves",
      menu: "The shelves",
      on: "paper",
      title: "What rings when you tap it",
      lead: "The trade listing gives brass, steel and puja utensils, sold wholesale too.",
      offers: [
        { name: "Brass", detail: "For the things meant to be handed down and argued over." },
        { name: "Steel", detail: "For the things that meet the kitchen every single day." },
        { name: "Puja utensils", detail: "In brass, for worship at home." },
        { name: "Wholesale", detail: "For when one of something will not do." },
      ],
      picture: {
        name: "thali",
        alt: "Four old brass plates of different sizes mounted on a wall",
        caption: "Old brass plates from Odisha",
      },
    },
    {
      as: "beside",
      id: "town",
      menu: "The town",
      on: "deep",
      title: "A town named for a palm, probably",
      lead: "Chhindwara has two stories about its name. The other one has lions in it.",
      chapters: [
        {
          title: "The chhind",
          text: [
            "The district is said to have been thick with chhind, the wild date palm. So it was Chhind-wada, the chhind place.",
          ],
          picture: {
            name: "wild-date",
            alt: "A grove of wild date palms with long feathery fronds",
            caption: "Wild date palms, the chhind",
          },
        },
        {
          title: "An old line of work",
          text: [
            "Brass is no newcomer here. Ornaments of zinc, brass and bell metal count among the city's old industries, along with pottery. Kabir's couplet would keep those two on separate shelves.",
          ],
          picture: {
            name: "station",
            alt: "The white and blue front of Chhindwara Junction station with its clock",
            caption: "Chhindwara Junction, a short walk from the shop",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Step off the train and ask",
      lead: "Each arrow points the true way from the door. The station is about 260 metres off.",
      stops: [
        "Chhindwara Junction",
        "Nagpur Hospital",
        ["Lamba Children & Dental Clinic", "Lamba Clinic"],
        "Alka Talkies",
        "Vasan Eye Care Hospital",
        "Hotel KM",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "By the gurudwara",
      lead: "The trade listing puts it on Railway Station Road, Chhindwara.",
      note: "Open every day of the week. If carrying something large home, mind the clay pots.",
    },
  ],
  ending: { as: "roof", line: "Gold mends. Clay does not." },
  address: ["Railway Station Road, near the Gurudwara", "Chhindwara, Madhya Pradesh 480001"],
  phone: { label: "94070 58106", href: "tel:+919407058106" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11763193861" },
    {
      label: "The shop on TradeIndia",
      href: "https://www.tradeindia.com/satya-kabeer-metals-37290117/",
    },
    {
      label: "Sufinama on the couplet",
      href: "https://www.sufinama.org/saakhi/kabeer-saakhi-118",
    },
    { label: "Wikipedia on Kabir", href: "https://en.wikipedia.org/wiki/Kabir" },
    { label: "Wikipedia on Chhindwara", href: "https://en.wikipedia.org/wiki/Chhindwara" },
  ],
};

export default story;
