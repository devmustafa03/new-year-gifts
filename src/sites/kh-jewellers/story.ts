import type { Story } from "@/story/story";

const story: Story = {
  theme: "walnut",
  photos: "natural",
  opening: "sill",
  name: ["K. H.", "Jewellers"],
  town: "Soni Bazaar, Morbi",
  title: "K. H. Jewellers, by Nehru Gate in Morbi's Soni Bazaar",
  description:
    "A jeweller in Morbi Plaza near Nehru Gate, open nine to nine by its map listing, in a town that makes most of India's wall clocks.",
  intro: "K. H. Jewellers is a jeweller at 31 Morbi Plaza, near Nehru Gate in the Soni Bazaar.",
  light: {
    open: "Open until {until}, {left} from now, by its map listing.",
    closed: "Shut just now. Opens {when} at {opens}, by its map listing.",
  },
  action: { label: "Call the jeweller", href: "tel:+919426481252" },
  places: ["Morbi and its district", "Morbi", "Around Nehru Gate", "The jeweller's door"],
  sections: [
    {
      as: "sheets",
      id: "dial",
      menu: "The clock",
      on: "deep",
      title: "Once round the dial",
      lead: "Nine in the morning to nine at night is one full turn of the hour hand. Those are the listed hours.",
      chapters: [
        {
          title: "A town that keeps time",
          text: [
            "In 2023 Morbi was reported to make three quarters of India's wall clocks, in eighty to ninety works.",
            "Being late here takes real effort.",
          ],
          picture: {
            name: "many-clocks",
            alt: "Glass cases and walls filled with old pendulum and mantel clocks",
            caption: "Old clocks in a furniture collection in Vienna",
          },
        },
        {
          title: "A clock on the gate",
          text: [
            "Near the shop stands Nehru Gate, in stone, drawing on Rajput design, with a clock tower at its centre.",
            "It is one of three gates on the way into Green Chowk.",
          ],
          picture: {
            name: "dial",
            alt: "The white dial of an old clock with Roman numerals and brass works showing",
            caption: "A clock dial, photographed in Vienna",
          },
        },
        {
          title: "Still open after sunset",
          text: ["The listing runs to nine at night. The sun clocks off well before that."],
          picture: {
            name: "sunset",
            alt: "An orange evening sky with clouds over dark rooftops",
            caption: "Sunset in Morbi",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "What the hours are spent on",
      lead: "The shop's own pages speak of jewellery sold ready and made to your requirement.",
      offers: [
        { name: "Gold", detail: "The shop's page says 916 hallmark. That is 22 carat." },
        { name: "Silver", detail: "Also on the shop's list, for a cooler shine." },
        { name: "Platinum and diamond", detail: "For when yellow is not the idea." },
        {
          name: "Made to order",
          detail: "Bring the design. Allow it more than one turn of the dial.",
        },
      ],
    },
    {
      as: "lit",
      id: "town",
      on: "deep",
      title: "Clocks above, tiles below",
      text: "Morbi is also called the ceramics capital of India. The town can tell you the time and floor the room you hear it in.",
      picture: {
        name: "mani-mandir",
        alt: "A long stone building with domes and arches behind a wide flight of steps",
        caption: "Mani Mandir, Morbi",
      },
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Any time before nine",
      lead: "31 Morbi Plaza, near Nehru Gate, Soni Bazaar.",
      note: "Open every day by the map listing; another listing opens at ten. Ring 94264 81252 first.",
    },
  ],
  ending: { as: "roof", line: "Time well spent" },
  address: ["31 Morbi Plaza, near Nehru Gate", "Soni Bazaar, Morbi, Gujarat 363641"],
  phone: { label: "94264 81252", href: "tel:+919426481252" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/9972521272" },
    { label: "The shop's Facebook page", href: "https://www.facebook.com/khjewellers/" },
    { label: "The shop's Instagram page", href: "https://www.instagram.com/khjewellers/" },
    {
      label: "Justdial listing",
      href: "https://www.justdial.com/Morbi/K-H-Jewellers-Near-Nehru-Gate-Soni-Bazar-Soni-Bazar/9999P2822-2822-160224153646-C4A3_BZDET",
    },
    {
      label: "DeshGujarat on Morbi's clocks",
      href: "https://deshgujarat.com/2023/10/07/morbi-contributes-80-of-indias-ceramic-exports-and-75-of-wall-clock-production/",
    },
    {
      label: "Morbi district on Green Chowk",
      href: "https://morbi.nic.in/tourist-place/green-chowk/",
    },
    { label: "Wikipedia on Morbi", href: "https://en.wikipedia.org/wiki/Morbi" },
    { label: "Wikipedia on the BIS hallmark", href: "https://en.wikipedia.org/wiki/BIS_hallmark" },
  ],
};

export default story;
