import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  photos: "natural",
  opening: "panel",
  name: ["R. G. General", "Order Suppliers"],
  town: "Bhikaji Cama Place, New Delhi",
  title: "R. G. General Order Suppliers, computer parts at Bhikaji Cama Place",
  description:
    "Computer parts, accessories and UPS units at UG-1, Bhikaji Cama Place, New Delhi, and the long habit of ordering things to the door.",
  intro: "Computer parts and UPS units at UG-1, Bhikaji Cama Place, New Delhi.",
  action: { label: "Call with your order", href: "tel:+919810213022" },
  places: ["Delhi and the Yamuna", "South Delhi", "Around Bhikaji Cama Place", "The shop's door"],
  sections: [
    {
      as: "beside",
      id: "post",
      menu: "By post",
      on: "paper",
      title: "General orders went by post",
      lead: "The name promises to supply an order. India had a fine machine for that long before computers.",
      chapters: [
        {
          title: "Pick from a page",
          text: [
            "Mail order catalogues put a whole shop on paper. This page, from Chicago, offers pins by number, drawn at their actual size.",
          ],
          picture: {
            name: "catalogue-page",
            alt: "Printed catalogue page crowded with small drawings of bar pins and cuff pins, each with a number and price",
            caption: "A page of a Sears, Roebuck catalogue, Chicago",
          },
        },
        {
          title: "Post the letter",
          text: [
            "In 1877 India's Post Office brought in the value payable system. It delivered the parcel and collected the price at the door.",
          ],
          picture: {
            name: "post-box",
            alt: "A round red India Post letter box standing on a pavement against a whitewashed wall",
            caption: "A letter box in Visakhapatnam",
          },
        },
        {
          title: "Wait for the knock",
          text: [
            "By 1918, says a history of the Post Office, retail firms generally used it. Patience came free with every parcel.",
          ],
          picture: {
            name: "post-office",
            alt: "A large stone building with domes behind trees, with taxis passing in front",
            caption: "The General Post Office in Mumbai",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "dulcimer",
      on: "deep",
      title: "Some orders had pedals",
      text: "Around 1902 a Sears catalogue offered a parlor organ for $27.45, to be ordered by number. A general order can be anything. Yours is more likely to need a plug.",
      picture: {
        name: "organ",
        alt: "A yellow catalogue page headed Acme Queen Parlor Organ, with a drawing of a tall carved organ and its stool",
        caption: "An organ from a Sears catalogue, around 1902",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The list",
      on: "paper",
      title: "Today's order is for computers",
      lead: "What trade directories list under this name. No catalogue number needed.",
      offers: [
        { name: "Computer parts", detail: "For the machine that has gone quiet." },
        {
          name: "UPS units",
          detail: "For the moment the lights go and the file is not yet saved.",
        },
        {
          name: "Computer accessories",
          detail: "The small things an office notices only when gone.",
        },
        {
          name: "Stationery",
          detail: "Two directories file the shop under this instead. Ask for both.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Delivery routes from UG-1",
      lead: "Each arrow points the true way from the door.",
      on: "deep",
      stops: [
        ["DHL", "DHL post counter"],
        "Nagori Tea Point",
        ["Bhikaji Cama Place Gate No. 3", "Metro, gate 3"],
        ["Bikaji Cama Place Flyover", "The flyover"],
        "Hyatt Regency",
        "Fire Station",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Deliver yourself to UG-1",
      lead: "Somdutt Chamber 1, 5 Africa Avenue, Bhikaji Cama Place.",
      note: "Ring first with your list on 98102 13022, and save a second trip.",
    },
  ],
  ending: { as: "roof", line: "Order complete" },
  address: ["UG-1, Somdutt Chamber 1", "5 Africa Avenue, Bhikaji Cama Place", "New Delhi 110066"],
  phone: { label: "98102 13022", href: "tel:+919810213022" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14481284606" },
    { label: "IndiaMART's listing", href: "https://www.indiamart.com/rg-general-order-suplier/" },
    {
      label: "A directory listing accessories",
      href: "https://vasthurengan.com/listings/sharma-arun-co-chartered-accountant-r-k-puram-110066",
    },
    {
      label: "Sulekha on stationery shops here",
      href: "https://www.sulekha.com/stationery-shops/bhikaji-cama-place-delhi",
    },
    {
      label: "Geoffrey Clarke, The Post Office of India",
      href: "https://www.gutenberg.org/cache/epub/45092/pg45092-images.html",
    },
  ],
};

export default story;
