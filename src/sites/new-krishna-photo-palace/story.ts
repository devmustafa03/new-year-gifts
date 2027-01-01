import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "window",
  name: ["New Krishna", "Photo Palace"],
  town: "Garh Road, Meerut",
  title: "New Krishna Photo Palace, photo studio on Garh Road, Meerut",
  description:
    "A photo studio on Garh Road in Meerut whose name holds both things a photograph needs: light and dark.",
  intro: "A photo studio at 48 Garh Road in Meerut.",
  action: { label: "Call the studio", href: "tel:+911212761421" },
  places: ["Meerut and the fields around", "The city", "Around Garh Road", "The studio's door"],
  sections: [
    {
      as: "lit",
      id: "name",
      menu: "The name",
      on: "deep",
      title: "Light and dark, on one signboard",
      text: "Photo comes from the Greek word for light. Krishna, the name of the god, is also a Sanskrit word for dark. A photograph needs both, and this studio has them in its name.",
      picture: {
        name: "darkroom",
        alt: "Black and white view of a photographic darkroom with enlargers, a sink, bottles and a clock",
        caption: "Probably Geoff Charles's darkroom, in Bangor, Wales",
      },
    },
    {
      as: "years",
      id: "district",
      menu: "The district",
      on: "paper",
      title: "Cameras run in the district",
      lead: "One of India's early masters of the camera was born near Meerut. The studio came later.",
      chapters: [
        {
          year: "1844",
          title: "A boy at Sardhana",
          text: [
            "Deen Dayal was born at Sardhana, near Meerut, around this year. He later trained at the engineering college in Roorkee and took up photography.",
          ],
          picture: {
            name: "deen-dayal",
            alt: "Black and white portrait in profile of a bearded man in a white turban",
            caption: "Raja Deen Dayal, a self portrait, around 1890",
          },
        },
        {
          year: "1885",
          title: "The camera goes far",
          text: [
            "He was appointed photographer to the Viceroy of India. His studios came to stand in Indore, Secunderabad and Bombay.",
          ],
          picture: {
            name: "barwa-sagar",
            alt: "Old photograph of a lake with a small boat and a large building on the wooded far bank",
            caption: "Barwa Sagar lake, photographed by Deen Dayal in 1882",
          },
        },
        {
          year: "1989",
          title: "Garh Road",
          text: [
            "Justdial's listing dates New Krishna Photo Palace to this year, when a photograph usually meant film, and a wait to see whether anyone had blinked.",
          ],
          picture: {
            name: "box-camera",
            alt: "A black box camera with a leather strap and a round lens",
            caption: "An Agfa box camera, an old kind that took roll film",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "shoots",
      menu: "The shoots",
      on: "field",
      title: "Who sits for the camera",
      lead: "The kinds of work the studio is listed for on Justdial.",
      offers: [
        { name: "Weddings", detail: "Nobody gets a second take at the garlands." },
        { name: "Portraits", detail: "Chin down a little. There." },
        { name: "Maternity", detail: "Before the family grows." },
        { name: "Newborns", detail: "The sitter takes no direction at all." },
        { name: "Video", detail: "For the things that will not hold still." },
      ],
    },
    {
      as: "signpost",
      id: "halls",
      on: "ground",
      title: "Six places to throw a party",
      lead: "The map marks six event venues within six hundred metres of the studio. Each arrow points the true way.",
      stops: [
        "Raja Rani Mandap",
        "Raj Rajeshwari",
        "Timbuktoo",
        "Royal Banquet",
        "Rangoli Utsav Mandap",
        "Buddha Gardens",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Get in the picture",
      lead: "48 Garh Road, Meerut. Justdial places it opposite Mohan Gas Agency.",
      note: "Ring 0121 276 1421 for a time before dressing the whole family.",
    },
  ],
  ending: {
    as: "picture",
    line: "Now hold still",
    picture: {
      name: "clock-tower",
      alt: "Meerut's red clock tower over three arches, with riders passing below",
      caption: "The clock tower in Meerut",
    },
  },
  address: ["48 Garh Road", "Meerut, Uttar Pradesh"],
  phone: { label: "0121 276 1421", href: "tel:+911212761421" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/12328413614" },
    {
      label: "The studio on Justdial",
      href: "https://www.justdial.com/Meerut/New-Krishna-Photo-Palace-Opposite-Mohan-Gas-Agency-Garh-Rd-Meerut/9999PX121-X121-1228199004Q2I7M1-DC_BZDET",
    },
    { label: "Wiktionary on photo", href: "https://en.wiktionary.org/wiki/photo-" },
    {
      label: "Wiktionary on krishna",
      href: "https://en.wiktionary.org/wiki/%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A5%8D%E0%A4%A3",
    },
    { label: "Wikipedia on Deen Dayal", href: "https://en.wikipedia.org/wiki/Lala_Deen_Dayal" },
  ],
};

export default story;
