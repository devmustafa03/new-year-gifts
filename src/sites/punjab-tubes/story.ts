import type { Story } from "@/story/story";

const story: Story = {
  theme: "slate",
  photos: "natural",
  opening: "window",
  name: ["Punjab", "Tubes"],
  town: "Hauz Qazi, Old Delhi",
  title: "Punjab Tubes, pipes and flanges at Hauz Qazi, Delhi",
  description:
    "Pipes, flanges and valves at Hauz Qazi in Old Delhi. Punjab means five waters, so here are all five, and what a shop sends water through.",
  intro: "Punjab Tubes trades in pipes, flanges and valves at Hauz Qazi in Old Delhi.",
  action: { label: "Find the shop", href: "#visit" },
  places: ["Delhi and the Yamuna", "The old city", "Around Hauz Qazi", "The shop's door"],
  sections: [
    {
      as: "strip",
      id: "rivers",
      menu: "Five rivers",
      on: "deep",
      title: "Five waters, and tubes to match",
      lead: "Punjab comes from the Persian panj, five, and ab, water. A fine name to hang over a pipe shop.",
      chapters: [
        {
          title: "Jhelum",
          text: [
            "Once called Vitasta. It rises at Verinag spring and runs about 725 kilometres before it joins the Chenab. A long run of pipe by any measure.",
          ],
          picture: {
            name: "jhelum",
            alt: "Old photograph of a bridge on stacked piers across a still river, with houses and poplars behind",
            caption: "The Jhelum at Srinagar, photographed 1862 to 1865",
          },
        },
        {
          title: "Chenab",
          text: [
            "Two streams, the Chandra and the Bhaga, meet at Tandi and carry on as one. A plumber would call that a tee joint and charge for it.",
          ],
          picture: {
            name: "chenab",
            alt: "Watercolour of a broad river on a plain, a tent and travellers on the bank, snowy mountains beyond",
            caption: "The Chenab, painted by William Simpson, 1865",
          },
        },
        {
          title: "Ravi",
          text: [
            "The old texts call it Iravati, and also Purushni. In this picture a wooden wheel is lifting its water, which is plumbing with the walls off.",
          ],
          picture: {
            name: "ravi",
            alt: "Painting of a river at sunset with a wooden water wheel on the bank and minarets in the distance",
            caption: "The Ravi, after William Simpson, 1867",
          },
        },
        {
          title: "Beas",
          text: [
            "The Rigveda calls it Vipas, which means unfettered. Unfettered pipes are another matter. It runs down from near the Rohtang Pass and joins the Sutlej.",
          ],
          picture: {
            name: "beas",
            alt: "A green river winding between steep brown and wooded hills",
            caption: "The Beas among the hills",
          },
        },
        {
          title: "Sutlej",
          text: [
            "The longest of the five. Its old name, Shatadru, means a river of a hundred courses. Nobody wants to order fittings for that.",
          ],
          picture: {
            name: "sutlej",
            alt: "Old photograph of a river at the bottom of a steep forested gorge",
            caption: "The Sutlej at Wangtu, photographed by Samuel Bourne, 1863",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "stock",
      menu: "The stock",
      on: "paper",
      title: "What water travels in",
      lead: "From the shop's own trade listings. It is a trader and distributor.",
      offers: [
        { name: "M.S. pipe", detail: "Mild steel, the plain worker of the family." },
        { name: "G.I. pipe", detail: "Galvanised iron, dressed for damp weather." },
        { name: "CPVC pipe", detail: "For when the pipe had better not be metal." },
        { name: "Flanges", detail: "Where one length shakes hands with the next." },
        {
          name: "Pipe fittings",
          detail: "Stainless steel ones among them. Rivers manage bends alone.",
        },
        {
          name: "Industrial valves",
          detail: "For anything that should not be as unfettered as the Beas.",
        },
      ],
    },
    {
      as: "lit",
      id: "stop",
      on: "deep",
      title: "And where the water stops",
      text: "A blind flange is a plate that closes the end of a pipe. It is on the shop's list too. A river has no use for one. A pipe line may well.",
      picture: {
        name: "blind-flange",
        alt: "A round pale blind flange bolted shut, set in a ring of cobblestones",
        caption: "A blind flange, with nothing more to say",
      },
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Follow the pipe to Hauz Qazi",
      lead: "4952-55 Lalkuan Bazar Road, Hauz Qazi.",
      note: "The map listing has the shop closed on Sundays. The rivers stay open.",
    },
  ],
  ending: { as: "roof", line: "Five waters, well joined" },
  address: ["4952-55 Lalkuan Bazar Road", "Hauz Qazi, Delhi 110006"],
  sources: [
    { label: "The shop on TradeIndia", href: "https://www.tradeindia.com/punjab-tubes-34843/" },
    { label: "The shop on IndiaMART", href: "https://www.indiamart.com/punjabtubes/" },
    { label: "Wikipedia on Punjab", href: "https://en.wikipedia.org/wiki/Punjab" },
    { label: "Wikipedia on the Jhelum", href: "https://en.wikipedia.org/wiki/Jhelum_River" },
    { label: "Wikipedia on the Chenab", href: "https://en.wikipedia.org/wiki/Chenab_River" },
    { label: "Wikipedia on the Ravi", href: "https://en.wikipedia.org/wiki/Ravi_River" },
    { label: "Wikipedia on the Beas", href: "https://en.wikipedia.org/wiki/Beas_River" },
    { label: "Wikipedia on the Sutlej", href: "https://en.wikipedia.org/wiki/Sutlej" },
    { label: "Wikipedia on flanges", href: "https://en.wikipedia.org/wiki/Flange" },
  ],
};

export default story;
