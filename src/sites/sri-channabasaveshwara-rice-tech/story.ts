import type { Story } from "@/story/story";

const story: Story = {
  theme: "linen",
  photos: "natural",
  opening: "window",
  name: ["Sri Channabasaveshwara", "Rice Tech"],
  town: "Anekonda, Davanagere",
  title: "Sri Channabasaveshwara Rice Tech, Anekonda, Davanagere",
  description:
    "Sri Channabasaveshwara Rice Tech on Basapura Road, Davanagere. One grain of rice followed from the field to the butter dose.",
  intro: "A firm with rice in its name, on Basapura Road at Anekonda, Davanagere.",
  light: {
    open: "By its map listing, open until {until}, {left} from now.",
    closed: "Shut just now by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Call the firm", href: "tel:+919480131804" },
  places: [
    "Davanagere and its green fields",
    "The city's eastern side",
    "Anekonda and Basapura Road",
    "The firm's door",
  ],
  sections: [
    {
      as: "strip",
      id: "grain",
      menu: "The grain",
      on: "paper",
      title: "One grain, field to white",
      lead: "There is Rice in the name. Here is what one grain goes through to earn it.",
      chapters: [
        {
          title: "First it is beaten loose",
          text: [
            "Threshing parts the grain from the cut stalks. What comes away is paddy, which is rice still wearing its coat.",
          ],
          picture: {
            name: "paddy-crop",
            alt: "A wide field of golden ripe paddy under a pale blue sky, with a line of trees far off",
            caption: "Paddy ready for harvest",
          },
        },
        {
          title: "Then the coat comes off",
          text: [
            "Milling takes the husk. Stop there and the rice is brown. Take the bran as well and it turns white.",
            "Parboiled rice has an extra chapter. It is soaked, steamed and dried in the husk first, and then it breaks less in the mill.",
          ],
          picture: {
            name: "paddy-grains",
            alt: "A round heap of brown and grey rice grains still in their husks, on a white surface",
            caption: "Jumli Marshi rice, still in the husk",
          },
        },
        {
          title: "And here it is, bare",
          text: [
            "One grain, no husk. Small for something that gets a whole firm, two telephones and a twelve hour day.",
          ],
          picture: {
            name: "one-grain",
            alt: "A single long translucent grain of rice, glowing against a black background",
            caption: "A grain of rice, very close",
          },
        },
      ],
    },
    {
      as: "years",
      id: "name",
      menu: "The years",
      on: "deep",
      title: "A saint, a dam, a partnership",
      lead: "Three dates that sit well beside a long name and a short grain.",
      chapters: [
        {
          year: "1100s",
          title: "The long word",
          text: [
            "Channabasaveshwara is also the name given to Channabasavanna, Basavanna's nephew, a Sharana of the twelfth century who wrote vachanas.",
          ],
        },
        {
          year: "1965",
          title: "Water arrives",
          text: [
            "The Bhadra Dam was commissioned, to water Davanagere among other districts. The planners had other crops in mind for much of the land. Rice won.",
          ],
        },
        {
          year: "2011",
          title: "The partnership",
          text: [
            "A public business register dates a partnership named Sree Channabasaveshwara Rice Tech, at Anekonda, to August of this year.",
          ],
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The firm",
      on: "paper",
      title: "What to ring about",
      lead: "The name says rice. Which part of the grain's road is the firm's own is a question for the firm.",
      offers: [
        {
          name: "Rice, going by the name",
          detail: "Ask what is done with it here. That beats guessing.",
        },
        {
          name: "A mobile number",
          detail: "94801 31804. No sack required to make the call.",
        },
        {
          name: "A landline too",
          detail: "08192 276655, for those who like a telephone that stays where it is put.",
        },
        {
          name: "Seven days a week",
          detail: "The map lists 9 in the morning to 9 at night, Sunday included.",
        },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Where the elephants stood",
      lead: "Anekonda's legend says army elephants were harnessed here, when Bettur was the capital.",
      note: "The map lists 408/A/27/5, Basapura Road. Ring before setting out: 94801 31804 or 08192 276655.",
    },
  ],
  ending: {
    as: "picture",
    line: "Some rice ends up as a dose",
    picture: {
      name: "benne-dose",
      alt: "Two folded golden dosas on a steel plate with a banana leaf, pale chutney and yellow mashed potato",
      caption: "Davanagere butter dose, made with parboiled rice",
    },
  },
  address: ["408/A/27/5 Basapura Road, Anekonda", "Davanagere, Karnataka 577001"],
  phone: { label: "94801 31804", href: "tel:+919480131804" },
  sources: [
    { label: "The firm's map listing", href: "https://www.openstreetmap.org/node/5853592186" },
    {
      label: "The firm's LEI record",
      href: "https://www.leikart.com/leicert/984500A71BA053856040",
    },
    {
      label: "Wikipedia on Channabasavanna",
      href: "https://en.wikipedia.org/wiki/Channabasavanna",
    },
    { label: "Wikipedia on the Bhadra Dam", href: "https://en.wikipedia.org/wiki/Bhadra_Dam" },
    { label: "Wikipedia on rice", href: "https://en.wikipedia.org/wiki/Rice" },
    { label: "Wikipedia on parboiled rice", href: "https://en.wikipedia.org/wiki/Parboiled_rice" },
    {
      label: "Wikipedia on benne dose",
      href: "https://en.wikipedia.org/wiki/Davanagere_benne_dose",
    },
    {
      label: "Karnataka Explore on Anekonda",
      href: "https://karnatakaexplore.com/district/davanagere/anekonda/",
    },
  ],
};

export default story;
