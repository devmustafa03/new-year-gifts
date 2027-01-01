import type { Story } from "@/story/story";

const story: Story = {
  theme: "linen",
  photos: "natural",
  opening: "window",
  name: ["Jack &", "Style"],
  town: "Udhna, Surat",
  title: "Jack & Style, clothes in Udhna, Surat",
  description:
    "A clothes shop in Laxmi Narayan Industrial Estate, Udhna, in a town whose name was once a kind of cloth in English.",
  intro: "A clothes shop in Laxmi Narayan Industrial Estate, Udhna, Surat.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now. By its listing it opens {when} at {opens}.",
  },
  action: { label: "Call the shop", href: "tel:+919687681681" },
  places: ["Surat and the Tapi", "The south of the city", "Udhna's sheds", "The shop's block"],
  sections: [
    {
      as: "beside",
      id: "word",
      menu: "The word",
      on: "paper",
      title: "Surat was something you could wear",
      lead: "Long before this shop, English had put the town itself on the shelf.",
      chapters: [
        {
          title: "A surat",
          text: [
            "A surat was an uncoloured cotton made here. English dictionaries still keep the word, marked as history.",
          ],
          picture: {
            name: "cotton-plate",
            alt: "Engraving of a cotton plant with lobed leaves, buds, a flower and a boll",
            caption: "Cotton, from an Italian book of plants, 1791",
          },
        },
        {
          title: "Then surah",
          text: [
            "A soft twilled silk is called surah. It is probably named after Surat too, by way of a French ear.",
            "One town, a cotton and a silk. Not many places get into the wardrobe twice.",
          ],
          picture: {
            name: "gujarat-panel",
            alt: "Cream cloth embroidered all over with red and blue flowers on winding green stems",
            caption: "Embroidery, probably from Gujarat, now in a New York museum",
          },
        },
      ],
    },
    {
      as: "strip",
      id: "jack",
      menu: "Jack",
      on: "deep",
      title: "Every Jack, sooner or later",
      lead: "In English, Jack is a stand-in name for any man at all. He turns up all over the clothes rail.",
      chapters: [
        {
          title: "Jacket",
          text: [
            "English took it from the French jacquet, a little jaque. It has been buttoning people up ever since.",
          ],
          picture: {
            name: "jackets-plate",
            alt: "Line drawing of five people in different jackets, numbered, with French labels",
            caption: "Jackets in a French encyclopedia, 1932",
          },
        },
        {
          title: "Lumberjack",
          text: [
            "First a man who fells trees, and also the name of a jacket. The jacket is the easier of the two to fold.",
          ],
          picture: {
            name: "tree-feller",
            alt: "Old photograph of a man in a hat standing on a board beside a huge notched tree",
            caption: "A tree being felled by hand in Canada, around 1910",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "rail",
      menu: "The rail",
      on: "paper",
      title: "Jill is welcome too",
      lead: "The name says Jack. The map listing says a good deal more than that.",
      offers: [
        { name: "Women", detail: "Listed first, whatever the name suggests." },
        { name: "Men", detail: "Jacks of all trades, and of one." },
        { name: "Sports", detail: "For running about, or for looking as if you might." },
        { name: "Unisex", detail: "For Jack and Jill to argue over." },
        { name: "Cash or card", detail: "Both are listed. Charm is not." },
      ],
    },
    {
      as: "lit",
      id: "udhna",
      on: "field",
      title: "Dressed for Udhna",
      text: "Udhna is an industrial side of Surat, and the shop sits on an industrial estate. Sheds all round, and one of them minding how you look.",
      picture: {
        name: "udhna-board",
        alt: "Yellow platform board reading Udhna Jn in three scripts, with trains on both sides",
        caption: "The board at Udhna Junction",
      },
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "ground",
      title: "Where Jack keeps his style",
      lead: "D-138/138M and D-139, Laxmi Narayan Industrial Estate, Udhna.",
      note: "Listed as open 10:00 to 20:00, every day. Coming from far? Ring first on 96876 81681.",
    },
  ],
  ending: {
    as: "picture",
    line: "From a surat to a jacket",
    picture: {
      name: "view-of-surat",
      alt: "Engraving of sailing ships on the water before a fort with round towers and flags",
      caption: "A view of Surat, engraved around 1770",
    },
  },
  address: ["D-138/138M and D-139, Laxmi Narayan Industrial Estate", "Udhna, Surat 394210"],
  phone: { label: "96876 81681", href: "tel:+919687681681" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11753132082" },
    { label: "Wiktionary on surat", href: "https://en.wiktionary.org/wiki/Surat" },
    {
      label: "Merriam-Webster on surah",
      href: "https://www.merriam-webster.com/dictionary/surah",
    },
    { label: "Wiktionary on Jack", href: "https://en.wiktionary.org/wiki/Jack" },
    { label: "Wiktionary on jacket", href: "https://en.wiktionary.org/wiki/jacket" },
    { label: "Wiktionary on lumberjack", href: "https://en.wiktionary.org/wiki/lumberjack" },
    { label: "Wikipedia on Udhna", href: "https://en.wikipedia.org/wiki/Udhna" },
  ],
};

export default story;
