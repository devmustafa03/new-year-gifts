import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "sill",
  name: ["किराना", "दुकान"],
  town: "Salempur, Chhapra",
  title: "किराना दुकान, the grocery shop at Salempur, Chhapra",
  description:
    "The किराना दुकान at Salempur in Chhapra, open from 05:00 to 21:30 by its listing, and the shopping list for a litti chokha supper.",
  intro: "A grocery shop at Salempur in Chhapra, listed as open from five in the morning.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+917633957885" },
  places: ["Chhapra and its rivers", "The town of Chhapra", "Around Salempur", "The shop's door"],
  sections: [
    {
      as: "sheets",
      id: "list",
      menu: "The list",
      title: "Write this down",
      lead: "किराना means groceries. Here is a list worth taking to a shop that is named after it.",
      chapters: [
        {
          title: "Litti and chokha",
          text: [
            "Balls of wheat flour with sattu inside, and beside them a mash of roasted brinjal, tomato and potato. Bihar needs no introduction to either.",
          ],
          picture: {
            name: "litti",
            alt: "A white plate of round litti, some cut open, beside a bowl of mashed vegetables",
            caption: "Litti with baingan bharta",
          },
        },
        {
          title: "Sattu goes first",
          text: [
            "Sattu is gram or grain, dry roasted and ground fine. In Bihar it is usually chickpeas, maize or barley, and litti wants the gram.",
            "Buy extra. In the summer heat it is also a cold, savoury drink.",
          ],
          picture: {
            name: "chickpeas",
            alt: "A loose heap of dried chickpeas on a plain surface",
            caption: "Dry chickpeas, before any roasting",
          },
        },
        {
          title: "The small packet",
          text: [
            "Ajwain goes into the filling with garlic, ginger and nigella. It is the smallest thing on the list and the one that sends people back.",
          ],
          picture: {
            name: "ajwain",
            alt: "Close view of striped ajwain seeds",
            caption: "Ajwain, very much enlarged",
          },
        },
        {
          title: "Then the oil",
          text: [
            "Mustard oil goes into the filling and into the chokha. Write it down twice if that helps.",
          ],
          picture: {
            name: "mustard-field",
            alt: "A field of tall mustard plants in yellow flower under a blue sky",
            caption: "Mustard in flower",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "old",
      menu: "Old list",
      on: "deep",
      title: "Masoor was on an early list",
      text: "At Chirand, 14 km from Chhapra, Neolithic pottery carries marks of rice husk. People there grew rice, wheat, moong, masoor and barley. The list has aged well.",
      picture: {
        name: "masoor",
        alt: "A steel bowl filled with yellow and orange split lentils",
        caption: "Split moong and masoor",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Read it out at the counter",
      lead: "Chhapra grew as a river market in the 18th century. Buying things here is well practised.",
      offers: [
        { name: "Sattu", detail: "The filling of the litti. Say how many are coming to eat." },
        { name: "Atta", detail: "Whole wheat, for the coat that goes round it." },
        {
          name: "Sarson ka tel",
          detail: "Mustard oil. The bottle that gets noticed when it is missing.",
        },
        { name: "Ajwain and kalonji", detail: "Two small seeds with large opinions." },
        { name: "And if in doubt", detail: "Ring 76339 57885 and ask whether it is on the shelf." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Arrows from the shop door",
      lead: "One of them points to a Litti House, for anyone who loses the list on the way home.",
      stops: [
        ["LITTI HOUSE", "Litti House"],
        "Kalyani Mandir",
        ["Chhapra Kacheri", "Chhapra Kacheri station"],
        ["Dr. Rajendra Prasad Memorial", "Rajendra Prasad memorial"],
        "Rajendra Sarovar",
        "Tower Clock",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Hours",
      on: "deep",
      title: "Up before the first tea",
      lead: "Listed from 05:00 to 21:30, all seven days, at Salempur.",
      note: "Out of something at nine at night? There is still half an hour, by the map listing.",
    },
  ],
  ending: { as: "roof", line: "Take the list" },
  address: ["MDR, Salempur", "Chhapra, Bihar 841300"],
  phone: { label: "76339 57885", href: "tel:+917633957885" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/8813134417" },
    {
      label: "Wiktionary on kirana",
      href: "https://en.wiktionary.org/wiki/%E0%A4%95%E0%A4%BF%E0%A4%B0%E0%A4%BE%E0%A4%A8%E0%A4%BE",
    },
    { label: "Wikipedia on litti", href: "https://en.wikipedia.org/wiki/Litti_(cuisine)" },
    { label: "Wikipedia on sattu", href: "https://en.wikipedia.org/wiki/Sattu" },
    { label: "Wikipedia on Chirand", href: "https://en.wikipedia.org/wiki/Chirand" },
    { label: "Wikipedia on Chhapra", href: "https://en.wikipedia.org/wiki/Chhapra" },
  ],
};

export default story;
