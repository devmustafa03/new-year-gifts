import type { Story } from "@/story/story";

const story: Story = {
  theme: "sky",
  photos: "natural",
  opening: "window",
  name: ["Sri Modi", "Prints"],
  town: "Jayanagar, Bengaluru",
  title: "Sri Modi Prints, printing and delamination in Jayanagar",
  description:
    "A print shop on 24th Main Road, Jayanagar, listed as a delamination centre too: it is known for taking the plastic off as well as putting it on.",
  intro: "Printing, lamination and delamination on 24th Main Road, Jayanagar.",
  action: { label: "Call the print shop", href: "tel:+919535949143" },
  places: [
    "Bengaluru",
    "South Bengaluru and Jayanagar",
    "Around 24th Main Road",
    "The print shop's door",
  ],
  sections: [
    {
      as: "beside",
      id: "undo",
      menu: "Delamination",
      on: "paper",
      title: "Most shops seal. This one unseals",
      lead: "The listing calls it a Delamination Center. That is the art of getting your paper back.",
      chapters: [
        {
          title: "How the plastic goes on",
          text: [
            "A laminating pouch is coated inside with a film that wakes up with heat. Hot rollers press it shut, and the paper is in there for the long haul.",
          ],
          picture: {
            name: "pouch-laminator",
            alt: "A grey desktop laminator with its tray and power cord on blue cloth",
            caption: "A desktop pouch laminator",
          },
        },
        {
          title: "Why it may need to come off",
          text: [
            "An apostille helps a document be accepted abroad. One apostille agency says the official stamps must go straight onto the paper, so laminate comes off first.",
          ],
          picture: {
            name: "old-paper",
            alt: "A bare, yellowed sheet of old paper with a line of handwriting up one side",
            caption: "Bare paper, 18th century, Skokloster Castle in Sweden",
          },
        },
      ],
    },
    {
      as: "years",
      id: "years",
      on: "deep",
      title: "Here before India signed up",
      lead: "A short history of papers that travel, with one print shop in it.",
      chapters: [
        {
          year: "1961",
          title: "The Hague agrees",
          text: [
            "Countries sign the Apostille Convention, a shortcut for papers crossing borders.",
          ],
        },
        {
          year: "2000",
          title: "The shop begins",
          text: ["Its magicpin listing says “Since 2000”."],
        },
        {
          year: "2005",
          title: "India joins in",
          text: ["The Convention takes effect in India. The certificates start packing."],
        },
      ],
    },
    {
      as: "sheets",
      id: "ink",
      menu: "The ink",
      title: "Then there is the printing",
      lead: "Putting ink on is the other half of the name.",
      chapters: [
        {
          title: "Four inks, many colours",
          text: ["Look closely at a colour print and it falls apart into small dots."],
          picture: {
            name: "cmyk",
            alt: "Magnified print showing a grid of small red, yellow, blue, green and dark dots",
            caption: "A colour print under a microscope",
          },
        },
        {
          title: "Rollers have history",
          text: [
            "This machine from 1906 pressed plates for early colour photographs. Laminating has been serious business for a while.",
          ],
          picture: {
            name: "laminator-1906",
            alt: "A black iron machine with upright rods, gears and wire guards",
            caption: "A 1906 laminator, Institut Lumière, Lyon",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Paper in, paper out",
      lead: "What the shop is listed for.",
      offers: [
        {
          name: "Delamination",
          detail: "It is in the name. Ring first and describe the document.",
        },
        { name: "Lamination", detail: "For things that are staying home." },
        { name: "Digital printing", detail: "From a file to a sheet." },
        { name: "Offset printing", detail: "The method for long runs." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "ground",
      title: "Papers have places to go",
      lead: "Each arrow points the true way from the shop's spot on the map.",
      stops: [
        ["Post Office, Jayanagar 9th Block", "Post Office"],
        "SSMRV PU College",
        "RV Institute of Management",
        ["Jayanagar 9th Block market", "9th Block market"],
        "Indian Bank",
        "Jayanagar Water Tank",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Bring the certificate here",
      lead: "24th Main Road, Jayanagar.",
      note: "Listings describe the exact corner differently, so ring before setting out: 95359 49143 or 99721 49161.",
    },
  ],
  ending: {
    as: "picture",
    line: "Out of the plastic at last",
    picture: {
      name: "pink-tree",
      alt: "A tree full of pale pink blossom over a Jayanagar road with shop signs and a railing",
      caption: "A roadside tree in bloom, Jayanagar",
    },
  },
  address: ["24th Main Road, Jayanagar", "Bengaluru, Karnataka 560041"],
  phone: { label: "95359 49143", href: "tel:+919535949143" },
  sources: [
    {
      label: "The shop's magicpin listing",
      href: "https://magicpin.in/Bangalore/Jayanagar-9th-Block/Photo-Studio/Sri-Modi-Prints-and-Delamination-Center/store/26a9323",
    },
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14254040512" },
    {
      label: "Pro Attestation on laminated documents",
      href: "https://proattestation.com/bengaluru/mea-apostille",
    },
    { label: "Wikipedia on lamination", href: "https://en.wikipedia.org/wiki/Lamination" },
    {
      label: "Wikipedia on the Apostille Convention",
      href: "https://en.wikipedia.org/wiki/Apostille_Convention",
    },
  ],
};

export default story;
