import type { Story } from "@/story/story";

const story: Story = {
  theme: "quarry",
  photos: "natural",
  opening: "panel",
  name: ["Sunder Iron", "Store"],
  town: "Hauz Qazi, Old Delhi",
  title: "Sunder Iron Store, chains at Bazar Sirkiwalan, Delhi",
  description:
    "A chain store at Bazar Sirkiwalan near Hauz Qazi, dated 1942 by its trade listing. Its street, its chains and the chain that measures a cricket pitch.",
  intro: "A store for chains at 4965 Bazar Sirkiwalan, by Hauz Qazi in Old Delhi.",
  action: { label: "Call the store", href: "tel:+911123211789" },
  places: ["Delhi and the Yamuna", "The old city", "Around Hauz Qazi", "The store's door"],
  sections: [
    {
      as: "years",
      id: "links",
      menu: "Three links",
      on: "deep",
      title: "The beautiful iron store",
      lead: "Sundar is Hindi for beautiful, though it may simply be a name. Here are three links around this one.",
      chapters: [
        {
          year: "1844",
          title: "A tank at the crossing",
          text: [
            "Hauz Qazi is read as the judge's water tank. A tank dated 1844 stood by the crossing here. It ran dry, and a hardware market took the spot.",
          ],
          picture: {
            name: "ajmeri-gate",
            alt: "The red stone arch of Ajmeri Gate with a row of battlements",
            caption: "Ajmeri Gate, where one of the four roads from Hauz Qazi leads",
          },
        },
        {
          year: "1942",
          title: "The store begins",
          text: [
            "That is the year on its trade listing. The trade listed with it is chain, which is a sensible thing to sell if you mean to hold on.",
          ],
          picture: {
            name: "steel-links",
            alt: "A close heap of bright steel chain links",
            caption: "Steel links, up close",
          },
        },
        {
          year: "2005",
          title: "The Metro arrives below",
          text: [
            "Chawri Bazar station opened that July, about twenty five metres down. Its second gate is under a hundred metres from the store.",
          ],
          picture: {
            name: "metro-sign",
            alt: "Delhi Metro sign reading Chawri Bazar in Hindi and English",
            caption: "Chawri Bazar, the station next door",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "chain",
      menu: "The chain",
      on: "paper",
      title: "Sold one link after another",
      lead: "What the store's own trade listings name.",
      offers: [
        { name: "Mild steel chain", detail: "Made by hand or by machine. Both are listed." },
        { name: "Stainless steel chain", detail: "For jobs where rust is not invited." },
        { name: "Lifting and hoist chain", detail: "The kind that is asked to take the weight." },
        {
          name: "Handicraft chain",
          detail: "Chain that is there to be looked at. Sundar, possibly.",
        },
        { name: "M.S. hooks", detail: "Every chain ends somewhere." },
      ],
    },
    {
      as: "beside",
      id: "pitch",
      menu: "One chain",
      on: "deep",
      title: "Cricket is one chain long",
      lead: "Not a figure of speech. The pitch is measured by a chain.",
      chapters: [
        {
          title: "A hundred links",
          text: [
            "In 1620 Edmund Gunter gave surveyors a chain 66 feet long, made of 100 links. Land was measured by laying it down again and again.",
          ],
          picture: {
            name: "museum-chain",
            alt: "A heap of old dark iron chain in a glass museum case",
            caption: "Old iron chain in the museum at Burg Altena, Germany",
          },
        },
        {
          title: "Twenty two yards",
          text: [
            "Stumps to stumps, that same length is the cricket pitch. A quick single is one chain less eight feet, give or take a dive.",
          ],
          picture: {
            name: "red-chain",
            alt: "A heavy chain painted orange and white stretching away over water",
            caption: "A chain with a long way to go",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "street",
      on: "paper",
      title: "Screens out, iron in",
      text: "Sirkiwalan takes its name from people who made and sold sirki, slats for chilman screens. By 2013 a writer found its shops dealing in iron and steel piping.",
      picture: {
        name: "tin-load",
        alt: "A cycle cart stacked high with metal tins on an Old Delhi street",
        caption: "A load of tins on an Old Delhi street",
      },
    },
    {
      as: "signpost",
      id: "around",
      on: "deep",
      title: "Measured from the door",
      lead: "Ajmeri Gate is about twenty three of Gunter's chains away. The police station is not quite two.",
      stops: [
        ["Police Station Hauz Qazi", "Hauz Qazi police station"],
        "Manohar Market",
        ["Chawri Bazaar Metro Gate Number 2", "Metro gate 2"],
        "Ashok Chaat Bhandar",
        "Ajmeri Gate",
        "Jama Masjid",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "The last link is you",
      lead: "4965 Bazar Sirkiwalan, near Hauz Qazi police station.",
      note: "The map listing has it closed on Sundays. Ring first on 011 2321 1789.",
    },
  ],
  ending: { as: "roof", line: "Held together since 1942" },
  address: ["4965 Bazar Sirkiwalan", "Hauz Qazi, Delhi 110006"],
  phone: { label: "011 2321 1789", href: "tel:+911123211789" },
  sources: [
    {
      label: "The store on TradeIndia",
      href: "https://www.tradeindia.com/sunder-iron-store-2302524/",
    },
    {
      label: "The store on ExportersIndia",
      href: "https://www.exportersindia.com/sunder-iron-store-company4553841/",
    },
    {
      label: "Maps of India listing",
      href: "https://www.mapsofindia.com/whitepages/businesses/index/surnskew",
    },
    {
      label: "The Delhi Walla on Old Delhi's lanes",
      href: "https://thedelhiwalla.blog/2013/03/07/city-hangout-lanes-localities-old-delhi/",
    },
    {
      label: "eHeritage on Kazi ka Hauz",
      href: "https://shahjahanabad.eheritageproject.in/kazi-ka-hauz/",
    },
    {
      label: "Wikipedia on Gunter's chain",
      href: "https://en.wikipedia.org/wiki/Gunter%27s_chain",
    },
    {
      label: "Wikipedia on Chawri Bazar station",
      href: "https://en.wikipedia.org/wiki/Chawri_Bazar_metro_station",
    },
  ],
};

export default story;
