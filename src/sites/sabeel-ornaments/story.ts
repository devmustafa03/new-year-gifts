import type { Story } from "@/story/story";

const story: Story = {
  theme: "mustard",
  photos: "natural",
  opening: "sill",
  name: ["Sabeel", "Ornaments"],
  town: "Soura, Srinagar",
  title: "Sabeel Ornaments, jeweller on Main Road, Soura, Srinagar",
  description:
    "A jeweller on Main Road at Soura, Srinagar. A sabeel is a way, and also water set out free for passers-by. Here is the way to it, past the water.",
  intro: "A jeweller on Main Road at Soura, Srinagar.",
  action: { label: "Call the jeweller", href: "tel:+917006765933" },
  places: ["Srinagar and its lakes", "The north of the city", "Upper Soura", "The jeweller's door"],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "paper",
      title: "Sabeel is water for anyone",
      lead: "In Urdu a sabeel is a stall that gives water or sherbet free. A generous word for a shop sign.",
      chapters: [
        {
          title: "A window that pours",
          text: [
            "In Arab and Turkish cities the sabil grew into a small building. An attendant inside handed water out through a grille, and nobody paid.",
          ],
          picture: {
            name: "sebil",
            alt: "A rounded stone kiosk with tall windows covered in metal latticework on a street corner",
            caption: "A sebil, or water kiosk, in Istanbul",
          },
        },
        {
          title: "Also the way",
          text: [
            "The same word means a road, and a means of getting something done. When a way out turns up, Urdu says a sabeel has appeared.",
          ],
        },
      ],
    },
    {
      as: "sheets",
      id: "water",
      menu: "The water",
      title: "Soura has water to spare",
      lead: "The neighbourhood ends on the west at Anchar Lake.",
      chapters: [
        {
          title: "Next lake over",
          text: [
            "A channel called the Amir Khan Nallah ties Anchar to Dal Lake. When Dal has too much in a flood, Anchar takes the extra.",
          ],
          picture: {
            name: "dal-1905",
            alt: "A painting of a calm lake with small boats below green mountains and clouds",
            caption: "Dal Lake, a print by Raphael Tuck of London, 1905",
          },
        },
        {
          title: "Then the lotus",
          text: ["Srinagar's lakes grow ornaments of their own. These ones are not for sale."],
          picture: {
            name: "lotus",
            alt: "A pink lotus flower among large round green leaves",
            caption: "A lotus on Nagin Lake, Srinagar",
          },
        },
        {
          title: "Water with manners",
          text: ["Across the city, the Mughal gardens send it down in straight lines."],
          picture: {
            name: "nishat",
            alt: "A long garden pool with small fountains, tall trees on both sides and a lake beyond",
            caption: "Nishat Bagh, beside Dal Lake",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      on: "deep",
      title: "The part that isn't water",
      lead: "The map has it as a jeweller. Justdial files it under gold jewellery.",
      offers: [
        { name: "Ornaments", detail: "It is right there in the name." },
        { name: "Gold jewellery", detail: "The heading it is listed under." },
        { name: "A number to ring", detail: "70067 65933. Ask before crossing town." },
      ],
    },
    {
      as: "signpost",
      id: "way",
      menu: "The way",
      on: "field",
      title: "And a sabeel shows the way",
      lead: "Each arrow points the true way from the door. The last one you can drink in with your eyes.",
      stops: [
        ["State Bank of India", "State Bank"],
        "HDFC Bank",
        "Jenab Sahib Park",
        "Soura Bus Stand",
        ["Sher-i-Kashmir Institute of Medical Sciences", "SKIMS hospital"],
        ["Dullbagh park Fountain", "Dullbagh fountain"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Here the way ends",
      lead: "Main Road, Soura, Srinagar.",
      note: "The hours on the map can't be made out, so ring 70067 65933 before setting out.",
    },
  ],
  ending: { as: "roof", line: "Passers-by welcome" },
  address: ["Main Road, Soura", "Srinagar 190011"],
  phone: { label: "70067 65933", href: "tel:+917006765933" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/5434488722" },
    {
      label: "Justdial's jewellery list",
      href: "https://www.justdial.com/Ganderbal/Gold-Jewellery-Showrooms/nct-10234859",
    },
    { label: "Rekhta on sabeel", href: "https://www.rekhtadictionary.com/meaning-of-sabiil" },
    { label: "Wikipedia on the sebil", href: "https://en.wikipedia.org/wiki/Sebil_(fountain)" },
    { label: "Wikipedia on Soura", href: "https://en.wikipedia.org/wiki/Soura,_Srinagar" },
    { label: "Wikipedia on Anchar Lake", href: "https://en.wikipedia.org/wiki/Anchar_Lake" },
  ],
};

export default story;
