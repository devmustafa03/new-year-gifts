import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  photos: "natural",
  opening: "window",
  name: ["icare Tax", "Consultants"],
  town: "Malkapuram, Visakhapatnam",
  title: "icare Tax Consultants, Main Road, Malkapuram",
  description:
    "A tax consultant on the Main Road at Malkapuram, Visakhapatnam, near the harbour that a great rock shelters from cyclones.",
  intro: "A tax consultant on the Main Road in Malkapuram, Visakhapatnam.",
  light: {
    open: "Open until {until}, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the consultant", href: "tel:+917207838020" },
  places: ["Visakhapatnam and the sea", "The harbour side", "Malkapuram", "The consultant's door"],
  sections: [
    {
      as: "years",
      id: "shelter",
      menu: "Shelter",
      on: "paper",
      title: "Everything here likes a shelter",
      lead: "Ships found theirs behind a rock called the Dolphin's Nose. Paperwork needs one too.",
      chapters: [
        {
          year: "1884",
          title: "Ships on the mud",
          text: [
            "Before the harbour, ships anchored in the open and small masula boats carried the cargo. A US Navy commander drew the mud docks, with vessels parked in them like slippers at a door.",
          ],
          picture: {
            name: "mud-docks",
            alt: "Line drawing of sailing ships resting on mud beside water, with a round hill behind",
            caption: "The mud docks at Vizagapatam, drawn in 1884",
          },
        },
        {
          year: "1933",
          title: "A harbour opens",
          text: [
            "The inner harbour took from 1927 to 1933 to build. The first ship, the Jaladurga, came in that October. The Dolphin's Nose takes the cyclones' side of the argument.",
          ],
          picture: {
            name: "ship-and-tug",
            alt: "A tug passing the stern of a large cargo ship at a quay, with houses behind",
            caption: "A ship and a tug in Visakhapatnam's port",
          },
        },
        {
          year: "2026",
          title: "A new Act comes in",
          text: [
            "On 1 April 2026 the Income-tax Act of 2025 replaced the one of 1961. It speaks of one “tax year”. The first of them runs to 31 March 2027.",
          ],
        },
      ],
    },
    {
      as: "lit",
      id: "nose",
      on: "field",
      title: "A nose with a lamp on it",
      text: "The hill is named for its shape, like a dolphin's nose. Its lighthouse helps ships into the port. Forms have no lighthouse, so people ask somebody.",
      picture: {
        name: "lighthouse",
        alt: "A black and white lighthouse tower above a cream building under a pale sky",
        caption: "The lighthouse on the Dolphin's Nose",
      },
    },
    {
      as: "ledger",
      id: "desk",
      menu: "The desk",
      on: "ground",
      title: "Bring the papers in out of it",
      lead: "A tax consultant helps people make sense of what they owe and what they file.",
      offers: [
        {
          name: "Tax consulting",
          detail: "The trade in the name, on the Main Road at Malkapuram.",
        },
        {
          name: "Old year, old Act",
          detail: "Income from before April 2026 stays under the 1961 Act. Worth asking about.",
        },
        {
          name: "Six days a week",
          detail: "Monday to Saturday, ten to six, by its map listing.",
        },
        {
          name: "A call first",
          detail: "72078 38020. Ask which papers to carry, and carry them once.",
        },
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Drop anchor on the Main Road",
      lead: "61-1-6, Main Road, Malkapuram. A listing with the same telephone number says opposite HPCL.",
      note: "Ring before setting out. The number is 72078 38020.",
    },
  ],
  ending: {
    as: "picture",
    line: "Safely into harbour",
    picture: {
      name: "inner-harbour",
      alt: "A grey naval ship on green water below a wooded hill, framed by palm leaves",
      caption: "A naval ship near the inner harbour at Visakhapatnam port",
    },
  },
  address: ["61-1-6 Main Road, Malkapuram", "Visakhapatnam, Andhra Pradesh 530011"],
  phone: { label: "72078 38020", href: "tel:+917207838020" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/5001866021" },
    {
      label: "IndiaInfo's listing",
      href: "https://www.indiainfo.net/s/tax-consultant-in-andhra-pradesh",
    },
    {
      label: "Wikipedia on the port",
      href: "https://en.wikipedia.org/wiki/Visakhapatnam_Port",
    },
    {
      label: "Wikipedia on the Dolphin's Nose",
      href: "https://en.wikipedia.org/wiki/Dolphin%27s_Nose",
    },
    {
      label: "Visakhapatnam Port Authority's history",
      href: "https://vpt.shipping.gov.in/Template/navigateTemplate/gnt/T3VyIEhpc3Rvcnk=",
    },
    {
      label: "Wikipedia on the Income-tax Act, 2025",
      href: "https://en.wikipedia.org/wiki/Income-tax_Act,_2025",
    },
    {
      label: "Finin2min on the change",
      href: "https://finin2min.com/articles/04-income-tax-act-2025-what-ordinary-taxpayers-must-know-from-1-april-2026.html",
    },
    {
      label: "SimpleTaxIndia on the tax year",
      href: "https://www.simpletaxindia.net/2026/12/goodbye-fy-and-ay-hello-tax-year-what.html",
    },
  ],
};

export default story;
