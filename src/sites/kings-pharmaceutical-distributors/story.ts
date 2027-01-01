import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "window",
  name: ["Kings Pharmaceutical", "Distributors"],
  town: "Ernakulam, Kochi",
  title: "Kings Pharmaceutical Distributors on Arangath Road, Kochi",
  description:
    "A medicine distributor on Arangath Road, Ernakulam, in the city where Malabar's book of plants began its long way to print.",
  intro: "A distributor of medicines on Arangath Road in Ernakulam, Kochi.",
  action: { label: "Call the distributor", href: "tel:+914842351844" },
  places: [
    "Kochi and its backwaters",
    "Ernakulam by the water",
    "Around Arangath Road",
    "The distributor's door",
  ],
  sections: [
    {
      as: "years",
      id: "book",
      menu: "The book",
      on: "deep",
      title: "Kochi sent this one to Amsterdam",
      lead: "Moving medicine along is an old habit here. It once took a healer, some interpreters and a ship.",
      chapters: [
        {
          year: "1675",
          title: "A physician talks",
          text: [
            "Itty Achudan came to the Dutch fort at Cochin and dictated what he knew about plants, from practice and from his family's palm leaf books.",
            "He spoke Malayalam. Interpreters passed it into Portuguese, and it went on into Latin. That makes three languages before a printer saw a word.",
          ],
        },
        {
          year: "1678",
          title: "Amsterdam prints it",
          text: [
            "The first volume of Hortus Malabaricus, the Garden of Malabar, came off the press. It is widely held to be the first printed book with Malayalam in it.",
          ],
          picture: {
            name: "title-page",
            alt: "The printed title page of the first part of Hortus Indicus Malabaricus, with a round emblem",
            caption: "The title page of the first volume",
          },
        },
        {
          year: "After",
          title: "Twelve volumes in all",
          text: [
            "Hendrik van Rheede, the Dutch governor, had it compiled. It runs to 794 engraved plates. Heavy parcel.",
          ],
          picture: {
            name: "frontispiece",
            alt: "Coloured engraving of a garden gateway with figures offering plants to a seated woman",
            caption: "The front picture of the book, coloured",
          },
        },
      ],
    },
    {
      as: "beside",
      id: "cargo",
      menu: "The plates",
      on: "paper",
      title: "Some of what was packed",
      lead: "Drawn in Cochin, engraved in copper, sent round the world flat.",
      chapters: [
        {
          title: "Tenga",
          text: [
            "The coconut palm opens the book. It gets four plates, which in Kerala seems only fair.",
          ],
          picture: {
            name: "coconut-palm",
            alt: "Engraving of tall coconut palms with their fronds and fruit",
            caption: "Coconut palms, volume one, plate one",
          },
        },
        {
          title: "Then the nuts",
          text: ["Whole, halved and husked, so that nobody in Holland could claim to be confused."],
          picture: {
            name: "coconuts",
            alt: "Engraving of coconuts, whole and cut open",
            caption: "The coconut, volume one, plate four",
          },
        },
        {
          title: "Bala",
          text: ["A banana, drawn at full stretch with the whole plant behind the point."],
          picture: {
            name: "banana",
            alt: "Engraving of banana plants with broad torn leaves",
            caption: "A banana plant, volume one",
          },
        },
        {
          title: "A climbing green",
          text: ["Basella, which many kitchens know as Malabar spinach, winding across two pages."],
          picture: {
            name: "basella",
            alt: "Engraving of a climbing plant with round leaves across a double page",
            caption: "Basella, volume seven",
          },
        },
        {
          title: "Kapa-tsjakka",
          text: [
            "Volume eleven leads with this. Anyone who has bought a pineapple will recognise the sitter.",
          ],
          picture: {
            name: "pineapple",
            alt: "Engraving of a pineapple on its plant among spiky leaves",
            caption: "Kapa-tsjakka, volume eleven, plate one",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "water",
      on: "deep",
      title: "The book left by water",
      text: "Its drawings were made in Cochin and shipped to Amsterdam. The city still moves things across the water, though the ferry takes people rather than folios.",
      picture: {
        name: "ferry",
        alt: "A passenger ferry on the water with buildings of Ernakulam behind it",
        caption: "An Ernakulam ferry",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Today the parcels are medicines",
      lead: "A distributor is the link between the people who make a medicine and the counter that hands it over.",
      offers: [
        {
          name: "Pharmaceutical distribution",
          detail: "The trade the firm is listed under, from Arangath Road.",
        },
        {
          name: "A place in the chain",
          detail: "Maker, distributor, chemist, patient. Skip a link and the parcel sits.",
        },
        {
          name: "Two telephone numbers",
          detail: "0484 2351844 and 0484 2373644. No interpreter required.",
        },
        {
          name: "An address with a slash",
          detail: "41/1578, Arangath Road. Worth copying down exactly.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from Arangath Road",
      lead: "Each one points the true way from the door. The map marks three hospitals within five hundred metres.",
      stops: [
        ["Vathakat Orthopaedic Hospital", "Vathakat Hospital"],
        "Lisie Hospital",
        ["EMS Memorial Town Hall", "Town Hall"],
        ["M. G. Road", "M. G. Road station"],
        ["Dr Ambedkar Stadium", "Ambedkar Stadium"],
        "Thevara-Perandoor Canal",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Deliver yourself here",
      lead: "41/1578, Arangath Road, Ernakulam.",
      note: "Ring before setting out. The numbers are 0484 2351844 and 0484 2373644.",
    },
  ],
  ending: { as: "roof", line: "Passed safely on" },
  address: ["41/1578 Arangath Road", "Ernakulam, Kochi 682018"],
  phone: { label: "0484 2351844", href: "tel:+914842351844" },
  sources: [
    {
      label: "All Kerala Chemists and Druggists Association",
      href: "https://akcdaekm.com/showDistributors.html?uid=4",
    },
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/7151828495" },
    {
      label: "Wikipedia on Hortus Malabaricus",
      href: "https://en.wikipedia.org/wiki/Hortus_Malabaricus",
    },
    {
      label: "Sarmaya on the book",
      href: "https://sarmaya.in/spotlight/hortus-malabaricus-an-updated-history/",
    },
  ],
};

export default story;
