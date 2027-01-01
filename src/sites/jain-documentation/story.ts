import type { Story } from "@/story/story";

const story: Story = {
  theme: "prairie",
  photos: "natural",
  opening: "window",
  name: ["Jain", "Documentation"],
  town: "Sadar Bazar, Delhi Cantt",
  title: "Jain Documentation, online work on Jain Mandir Road, Delhi Cantt",
  description:
    "An online work and internet shop on Jain Mandir Road in Sadar Bazar, Delhi Cantonment, on a road named for a faith that looks after its papers.",
  intro: "An online work and internet shop on Jain Mandir Road, Sadar Bazar, Delhi Cantt.",
  action: { label: "Call the shop", href: "tel:+919811649724" },
  places: ["Delhi and the Yamuna", "The Cantonment", "Sadar Bazar", "The shop's door"],
  sections: [
    {
      as: "beside",
      id: "keeping",
      menu: "Keeping",
      on: "paper",
      title: "How to keep a paper",
      lead: "This is Jain Mandir Road. Jain libraries have been looking after documents for a very long time.",
      chapters: [
        {
          title: "A warehouse for knowledge",
          text: [
            "A Jain manuscript library is called a jnana bhandara, a knowledge warehouse. These are among the oldest surviving libraries in India.",
            "Many were kept in temple basements, out of harm's way. No folder named “new folder (2)”.",
          ],
          picture: {
            name: "jain-leaf",
            alt: "A wide manuscript page with black writing, red margin lines, notes at the sides and a red dot in the middle",
            caption: "A page from a Jain manuscript, 15th or 16th century",
          },
        },
        {
          title: "A day for dusting",
          text: [
            "On Shruta Panchami, around May or June, mainly Digambara Jains dust, clean and sun old manuscripts.",
            "Many temple libraries then wrap them in fresh cloth. It is filing, done with devotion.",
          ],
          picture: {
            name: "painted-page",
            alt: "A manuscript page with lines of writing and a painting of a seated figure in a red frame",
            caption: "A Jain poem with its painting, copied in 1487",
          },
        },
      ],
    },
    {
      as: "sheets",
      id: "desert",
      menu: "The leaves",
      title: "Handle with care",
      lead: "Before paper files there were palm leaves, and somebody had to keep those too.",
      chapters: [
        {
          title: "Write, ink, thread",
          text: [
            "A palm leaf was dried, scratched with a stylus and inked into the grooves. A string through a hole kept the pages in order. Try losing page three.",
          ],
          picture: {
            name: "leaf-bundles",
            alt: "Bundles of long brown palm leaves covered in writing, one threaded with a cord",
            caption: "Palm leaf manuscripts from Kerala",
          },
        },
        {
          title: "A library in a fort",
          text: [
            "The Jain library in Jaisalmer Fort holds about 1,000 old manuscripts, palm leaves among them, and painted wooden covers.",
          ],
          picture: {
            name: "jaisalmer",
            alt: "Sandstone buildings and walls high above a hazy flat plain and a town",
            caption: "Jaisalmer Fort, Rajasthan",
          },
        },
        {
          title: "Then make a copy",
          text: [
            "A palm leaf could last a few decades or some six centuries. Then somebody sat down and copied it out again, by hand.",
          ],
          picture: {
            name: "temple-inside",
            alt: "A carved stone dome and gallery inside a temple, with a hanging lamp",
            caption: "Inside a Jain temple at Jaisalmer",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "work",
      menu: "The work",
      on: "deep",
      title: "One stop, and it is online",
      lead: "The shop's Facebook page calls it a “one stop shop for all online work”.",
      offers: [
        { name: "Online work", detail: "All of it, says the page. No palm leaves required." },
        { name: "Internet", detail: "The map lists it as an internet cafe." },
        {
          name: "A phone first",
          detail: "98116 49724. Ask which papers to bring, and bring them.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "From the counter, this way",
      lead: "Each arrow points the true way from the door. The Jain Mandir is about 45 metres off.",
      stops: [
        ["Sri Digambar Jain Mandir", "Digambar Jain Mandir"],
        ["Sadar Bazar Sabzi Mandi", "Sabzi Mandi"],
        "Ramleela Maidan",
        ["Gurudwara Sahib Sadar Bazar", "Gurudwara Sahib"],
        "Jama Masjid",
        ["Vachanalaya", "Vachanalaya library"],
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Bring your papers here",
      lead: "Jain Mandir Road, Sadar Bazar, by the mandir and opposite the water tank.",
      note: "No opening hours are listed, so ring 98116 49724 before setting out.",
    },
  ],
  ending: { as: "roof", line: "Kept safe, filed right" },
  address: ["Jain Mandir Road, opposite the water tank", "Sadar Bazar, Delhi Cantonment"],
  phone: { label: "98116 49724", href: "tel:+919811649724" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/11889127511" },
    { label: "The shop's Facebook page", href: "https://www.facebook.com/JainDocumentation/" },
    {
      label: "Wikipedia on Jain literature",
      href: "https://en.wikipedia.org/wiki/Jain_literature",
    },
    {
      label: "Wikipedia on Shruta Panchami",
      href: "https://en.wikipedia.org/wiki/Shruta_Panchami",
    },
    {
      label: "Wikipedia on the Jaisalmer temples",
      href: "https://en.wikipedia.org/wiki/Jaisalmer_Fort_Jain_temples",
    },
    {
      label: "Wikipedia on palm leaf manuscripts",
      href: "https://en.wikipedia.org/wiki/Palm-leaf_manuscript",
    },
  ],
};

export default story;
