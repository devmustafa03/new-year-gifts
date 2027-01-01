import type { Story } from "@/story/story";

const story: Story = {
  theme: "marquee",
  photos: "natural",
  opening: "panel",
  name: ["Photostat", "Center"],
  town: "Maurice Nagar, Delhi",
  title: "Photostat Center on Guru Tegh Bahadur Marg, Delhi",
  description:
    "A copy shop on Guru Tegh Bahadur Marg in Delhi. A page about the big camera its name comes from, and the company that had the word first.",
  intro: "A photostat shop on Guru Tegh Bahadur Marg in Maurice Nagar, Delhi.",
  action: { label: "Call the shop", href: "tel:+918368646303" },
  places: ["Delhi and the Yamuna", "North Delhi", "Maurice Nagar", "The shop's door"],
  sections: [
    {
      as: "beside",
      id: "camera",
      menu: "The camera",
      on: "paper",
      title: "The name used to have bellows",
      lead: "Before a photostat was a sheet of paper, Photostat was a very large camera.",
      chapters: [
        {
          title: "No film in the middle",
          text: [
            "Oscar T. Gregory invented it in Kansas City in 1907. It photographed a page straight onto treated paper, with no film in between.",
          ],
          picture: {
            name: "camera-on-stand",
            alt: "A boxy brown camera with long black bellows on a tall metal stand",
            caption: "A Photostat camera, preserved",
          },
        },
        {
          title: "Black paper, white words",
          text: [
            "A prism kept the writing from coming out backwards. The colours still did: a typed page arrived as white on black.",
            "Photographing that copy once more put it right. Two goes for one good page.",
          ],
          picture: {
            name: "bellows",
            alt: "Close view of accordion bellows and a lens with a prism in front of it",
            caption: "Bellows, lens and prism",
          },
        },
        {
          title: "A company, then a word",
          text: [
            "The Commercial Camera Company made it, and later became the Photostat Corporation. Itek absorbed the firm in 1963.",
            "The word did not go with it. It had already come to mean the copy.",
          ],
          picture: {
            name: "machine-room",
            alt: "Old photograph of a man at a desk behind a long machine marked Photostat, with bellows",
            caption: "An automatic Photostat at the US National Archives",
          },
        },
      ],
    },
    {
      as: "lit",
      id: "copy",
      on: "deep",
      title: "A copy in a museum",
      text: "Charles Ponti advertised a picture viewer, medal of 1862 and all. The sheet Cooper Hewitt keeps is a photostat. Keep your copies flat. You never know.",
      picture: {
        name: "copied-handbill",
        alt: "A printed handbill headed Megalethoscope, with drawings of a wooden viewing box",
        caption: "A photostat of an advertisement, Cooper Hewitt, New York",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Nowadays, right way round",
      lead: "The map says Photostat Center, which leaves little room for doubt.",
      offers: [
        { name: "Photostats", detail: "Black words on white paper. Progress." },
        { name: "Your original", detail: "Bring it flat. It goes home with you." },
        { name: "First number", detail: "83686 46303. Ring with your page count." },
        { name: "Second number", detail: "78386 78971. A spare, as any copy shop should have." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the Center",
      lead: "Each one points the true way from the door. Colleges on every side, and each one runs on paper.",
      stops: [
        "Rangshala",
        "Daulat Ram College",
        "Ramjas College",
        ["Shri Ram College of Commerce", "SRCC"],
        "Tagore Hall",
        "Arts Library",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Come with the original",
      lead: "On Guru Tegh Bahadur Marg, in Maurice Nagar.",
      note: "Hours aren't listed, so ring 83686 46303 or 78386 78971 before you set out.",
    },
  ],
  ending: { as: "wall", line: "One good copy deserves another" },
  address: ["Guru Tegh Bahadur Marg", "Delhi 110007"],
  phone: { label: "83686 46303", href: "tel:+918368646303" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14069971325" },
    {
      label: "Wikipedia on the Photostat machine",
      href: "https://en.wikipedia.org/wiki/Photostat_machine",
    },
  ],
};

export default story;
