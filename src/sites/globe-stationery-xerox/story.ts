import type { Story } from "@/story/story";

const story: Story = {
  theme: "bottle",
  photos: "natural",
  opening: "window",
  name: ["Globe Stationery", "& Xerox"],
  town: "Churchgate, Mumbai",
  title: "Globe Stationery & Xerox on Veer Nariman Road, Churchgate",
  description:
    "Photocopies and stationery at Nagin Mahal, Churchgate, in a neighbourhood whose buildings borrowed their looks from round the globe.",
  intro: "Photocopies and stationery on Veer Nariman Road, Churchgate, Mumbai.",
  action: { label: "Call the shop", href: "tel:+919619200639" },
  places: ["Mumbai and the sea", "South Mumbai", "Churchgate", "Veer Nariman Road"],
  sections: [
    {
      as: "years",
      id: "copies",
      menu: "The originals",
      on: "deep",
      title: "Borrowed from round the globe",
      lead: "This part of town was taking ideas from elsewhere long before anyone asked for a photocopy.",
      chapters: [
        {
          year: "1864",
          title: "English stone",
          text: [
            "Flora Fountain went up where the Church Gate of the old walled city had stood. A Roman goddess, in Portland stone brought from England.",
            "Veer Nariman Road used to be Churchgate Street. The gate left its name and moved out.",
          ],
          picture: {
            name: "flora",
            alt: "A pale stone fountain topped by a statue, with red-roofed old buildings behind",
            caption: "Flora Fountain",
          },
        },
        {
          year: "1878",
          title: "A look at Big Ben",
          text: [
            "The Rajabai Clock Tower was finished, modelled on Big Ben in London. It was built in buff stone from Kurla, so the copy is very much local.",
          ],
          picture: {
            name: "rajabai",
            alt: "A tall stone clock tower in Gothic style rising above trees",
            caption: "The Rajabai Clock Tower",
          },
        },
        {
          year: "1899",
          title: "Venice, and then some",
          text: [
            "The railway office by Churchgate station opened, mixing Venetian Gothic, Indo-Saracenic and Byzantine. One original was evidently not enough.",
          ],
          picture: {
            name: "railway-office",
            alt: "A large domed stone building behind palm trees under a blue sky",
            caption: "The Western Railway headquarters at Churchgate",
          },
        },
        {
          year: "1938",
          title: "Enter Art Deco",
          text: [
            "The Eros cinema opened in the streamlined style of its day. In 2018 the area's Victorian Gothic and Art Deco buildings went on the World Heritage List.",
          ],
          picture: {
            name: "eros",
            alt: "A cream and red corner building with a stepped central tower",
            caption: "Eros cinema, in the Cambata Building",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Now, about your own originals",
      lead: "Xerox comes from the Greek for dry. In a Mumbai monsoon, dry writing sounds like a fine idea.",
      offers: [
        {
          name: "Photocopies",
          detail: "One page or a semester. Bring the original and take it home again.",
        },
        { name: "Printing", detail: "For the file that has only ever lived on a screen." },
        {
          name: "Spiral binding",
          detail: "Turns a loose pile into something that survives the local train.",
        },
        { name: "Lamination", detail: "For the one sheet that must not meet a wet bag." },
        { name: "Stationery", detail: "Pens, files and notebooks, for making new originals." },
      ],
      picture: {
        name: "globes",
        alt: "Several desk globes of different sizes in front of an orange wall",
        caption: "A family of globes",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "All round this Globe",
      lead: "Colleges, a court and a cinema. That is a lot of paper within a short walk.",
      stops: [
        "Jai Hind College",
        "Sydenham College",
        ["Mumbai High Court", "High Court"],
        "Eros Cinema",
        "Brabourne Stadium",
        ["Churchgate", "Churchgate station"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Shop No. 1, Nagin Mahal",
      lead: "82 Veer Nariman Road, beside Kamling restaurant.",
      note: "One listing says Monday to Saturday, 9 to 9. Ring 96192 00639 before a long trip.",
    },
  ],
  ending: {
    as: "picture",
    line: "Keep the original safe",
    picture: {
      name: "sunder-mahal",
      alt: "Looking up at a cream Art Deco building with a rounded corner under a blue sky",
      caption: "Sunder Mahal on Marine Drive",
    },
  },
  address: ["Shop No. 1, Nagin Mahal, 82 Veer Nariman Road", "Churchgate, Mumbai 400020"],
  phone: { label: "96192 00639", href: "tel:+919619200639" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13470129574" },
    {
      label: "The shop's Sulekha listing",
      href: "https://www.sulekha.com/globe-stationery-xerox-churchgate-mumbai-3930513-contact-address",
    },
    {
      label: "Citizen Matters on Churchgate Street",
      href: "https://citizenmatters.in/when-public-dining-was-introduced-in-bombay/",
    },
    { label: "Wikipedia on Flora Fountain", href: "https://en.wikipedia.org/wiki/Flora_Fountain" },
    {
      label: "Wikipedia on the Rajabai Clock Tower",
      href: "https://en.wikipedia.org/wiki/Rajabai_Clock_Tower",
    },
    {
      label: "Victorian Web on the railway terminus",
      href: "https://www.victorianweb.org/art/architecture/stevens/7.html",
    },
    { label: "Wikipedia on Eros cinema", href: "https://en.wikipedia.org/wiki/Eros_Cinema" },
    {
      label: "Wikipedia on the World Heritage ensembles",
      href: "https://en.wikipedia.org/wiki/Victorian_Gothic_and_Art_Deco_Ensembles_of_Mumbai",
    },
    { label: "Wikipedia on xerography", href: "https://en.wikipedia.org/wiki/Xerography" },
  ],
};

export default story;
