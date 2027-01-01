import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "banner",
  name: ["Bansal", "Hardware"],
  town: "Ajmeri Gate, Delhi",
  title: "Bansal Hardware Store, welding supplies at Ajmeri Gate in Delhi",
  description:
    "A welding and safety supplies shop in Gali Shahtara, near Ajmeri Gate in Delhi. A page about things that are joined and made to hold.",
  intro: "A welding and safety supplies shop in Gali Shahtara, near Ajmeri Gate in Delhi.",
  action: { label: "Call the shop", href: "tel:+911140831922" },
  places: ["Delhi and the Yamuna", "The old city and the station", "Ajmeri Gate", "Gali Shahtara"],
  sections: [
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Two become one",
      lead: "Most shops sell things. This one sells the means of making things stay together.",
      offers: [
        {
          name: "MIG welding",
          detail: "Metal inert gas. The wire feeds itself. Nobody has to ask it twice.",
        },
        {
          name: "TIG welding",
          detail: "Tungsten inert gas. The careful one, for seams somebody will look at.",
        },
        {
          name: "Plasma cutting",
          detail: "The one machine on this page that argues for keeping things apart.",
        },
        {
          name: "Welding materials",
          detail: "The tax register lists coated electrodes for arc welding among the goods.",
        },
        {
          name: "Safety equipment",
          detail: "Eyes and fingers do not weld back on. Start here.",
        },
      ],
    },
    {
      as: "lit",
      id: "word",
      title: "To weld is to boil",
      text: "The English word comes from an old “well”, to boil or rise, as water does. Somewhere along the way it stopped being about kettles and started being about iron.",
      picture: {
        name: "sparks",
        alt: "A welder in a mask working on metal in a shower of sparks",
        caption: "Welding at a US air base in Japan",
      },
    },
    {
      as: "sheets",
      id: "lane",
      menu: "The lane",
      on: "paper",
      title: "A metal habit",
      lead: "Gali Shahtara sits between an old gate and an old market. Both were at it long before the metro.",
      chapters: [
        {
          title: "The gate, 1644",
          text: [
            "Ajmeri Gate was built in 1644, on the road that leads to Ajmer, and took its name from where it was pointing. The walls it belonged to have mostly gone. The gate held.",
          ],
          picture: {
            name: "ajmeri-gate",
            alt: "A tall stone gateway with pointed arches under a pale sky",
            caption: "Ajmeri Gate, Shahjahanabad",
          },
        },
        {
          title: "The market, 1840",
          text: [
            "Old Delhi's first wholesale market opened at Chawri Bazar, and it opened as a hardware market. Brass, copper and paper followed. Hardware, as you can see, did not entirely leave.",
          ],
          picture: {
            name: "chawri-bazar",
            alt: "A crowded market street with rickshaws, facing the domes of a mosque",
            caption: "Chawri Bazar, facing the Jama Masjid",
          },
        },
        {
          title: "The tunnel, 2005",
          text: [
            "Then the metro arrived underneath. Chawri Bazar station sits about 25 metres below the street, on the Yellow Line. The lanes upstairs carried on as if nothing had happened.",
          ],
          picture: {
            name: "metro-station",
            alt: "Round red and blue metro sign reading Chawri Bazar in Hindi and English",
            caption: "Chawri Bazar metro station",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "shahtara",
      title: "A lane that sounds like a herb",
      text: "In Persian, shahtara is fumitory, a small plant with pink flowers. Taken apart it reads as king and cress. Whether the lane is named for either, no source found would say.",
      picture: {
        name: "fumitory",
        alt: "Botanical drawing of fumitory, with fine leaves and small pink flowers",
        caption: "Fumitory, from Thomé's Flora von Deutschland",
      },
    },
    {
      as: "signpost",
      id: "way",
      menu: "The way",
      on: "field",
      title: "Joined to everywhere",
      lead: "Every arrow points the true way from the shop.",
      stops: [
        ["Chawri Bazaar Gate No 1", "Chawri Bazar metro, gate 1"],
        "Ajmeri Gate",
        ["Anglo Arabic Public School", "Anglo Arabic School"],
        "Kamala Market",
        "Kamla Nehru Park",
        ["New Delhi", "New Delhi railway station"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Where it all holds together",
      lead: "In Gali Shahtara, a short walk from gate 1 of Chawri Bazar metro.",
      note: "One listing gives Monday to Saturday, 11 to 7. Ring first, and bring the measurements.",
    },
  ],
  ending: { as: "roof", line: "Made to hold" },
  address: ["4131 and 4136 Gali Shahtara", "Ajmeri Gate, Delhi 110006"],
  phone: { label: "011 4083 1922", href: "tel:+911140831922" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12619062897" },
    {
      label: "PiceApp on the shop's tax registration",
      href: "https://piceapp.com/gst-number-search/bansal-hardware-store-07adopb5604q1z7/",
    },
    {
      label: "Sulekha's listing",
      href: "https://www.sulekha.com/bansal-hardware-store-ajmeri-gate-delhi-contact-address",
    },
    { label: "Wikipedia on Ajmeri Gate", href: "https://en.wikipedia.org/wiki/Ajmeri_Gate" },
    { label: "Wikipedia on Shahjahanabad", href: "https://en.wikipedia.org/wiki/Shahjahanabad" },
    { label: "Wikipedia on Chawri Bazar", href: "https://en.wikipedia.org/wiki/Chawri_Bazar" },
    {
      label: "Wikipedia on the metro station",
      href: "https://en.wikipedia.org/wiki/Chawri_Bazar_metro_station",
    },
    { label: "Wiktionary on weld", href: "https://en.wiktionary.org/wiki/weld" },
    {
      label: "Wiktionary on shahtare",
      href: "https://en.wiktionary.org/wiki/%D8%B4%D8%A7%D9%87%D8%AA%D8%B1%D9%87",
    },
  ],
};

export default story;
