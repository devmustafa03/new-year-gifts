import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  opening: "window",
  name: ["Aggarwal", "Photostat"],
  town: "North Campus, Delhi",
  title: "Aggarwal Photostat, a copy shop on University Road, Delhi",
  description:
    "A copy shop on University Road in Delhi, near the Faculty of Law, where the law has a name for what comes out of the machine.",
  intro: "A copy shop on University Road in Delhi, a short walk from the Faculty of Law.",
  action: { label: "Find the copy shop", href: "#visit" },
  places: [
    "Delhi and the Yamuna",
    "North Delhi and the Ridge",
    "The North Campus",
    "The copy shop",
  ],
  sections: [
    {
      as: "beside",
      id: "evidence",
      menu: "The law",
      on: "paper",
      title: "Your copy is secondary evidence",
      lead: "No offence meant. It is what the law calls a good copy, and the Faculty of Law is close by.",
      chapters: [
        {
          title: "The original goes first",
          text: [
            "The Evidence Act of 1872 gave the name primary evidence to the document itself, shown to the court. A copy stood second in line.",
          ],
          picture: {
            name: "villa-copy",
            alt: "Drawing of a tall house with pointed roofs beside round trees, under hand lettering",
            caption: "A photostat of an architect's drawing of a villa, 1913",
          },
        },
        {
          title: "A machine's copy counts",
          text: [
            "The same Act let in copies made by “mechanical processes which in themselves insure the accuracy of the copy”.",
          ],
          picture: {
            name: "plan-copy",
            alt: "A ruled plan of building plots beside streets, with French lettering",
            caption: "A photostat of a street plan from Paris, 1914",
          },
        },
        {
          title: "The new law kept it",
          text: [
            "On 1 July 2024 the Bharatiya Sakshya Adhiniyam took over from the old Act. It kept the clause and spelt insure as ensure. Somebody was proofreading.",
          ],
        },
      ],
    },
    {
      as: "lit",
      id: "word",
      menu: "The word",
      on: "deep",
      title: "It promised no mistakes",
      text: "Photostat was a machine before it was any copy. An advertisement of 1920 said it “Makes No Mistakes”. Check your page numbers anyway.",
      picture: {
        name: "advert-1920",
        alt: "Printed page with a man working a large copying machine on a stand, beside a column of technical drawings",
        caption: "A Photostat advertisement in American Machinist, 1920",
      },
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Before you reach the counter",
      lead: "The map lists a copy shop here. For anything beyond copies, ask.",
      offers: [
        {
          name: "Photocopies",
          detail: "It is in the name. Photostat is the older word for the same thing.",
        },
        { name: "Your original", detail: "Primary evidence. Take it home with you." },
        { name: "Your page count", detail: "Count before you leave. Page seven likes to hide." },
        { name: "Your questions", detail: "No telephone is listed, so they travel on foot." },
      ],
    },
    {
      as: "lit",
      id: "road",
      on: "deep",
      title: "The university next door",
      text: "Delhi University was set up in 1922. In 1933 it was handed the old Viceregal Lodge, where the Vice-Chancellor's office still is.",
      picture: {
        name: "office-garden",
        alt: "Close view of an orange flower with many petals among green leaves",
        caption: "In a garden at the Vice-Chancellor's office",
      },
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Where the copies walk to",
      lead: "Each arrow points the true way from the spot the map gives the shop.",
      stops: [
        "Faculty of Law",
        "Faculty of Technology",
        ["Saint Stephen's College", "St Stephen's College"],
        "Central Science Library",
        "India Post",
        "Delhi School of Economics",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Bring the original here",
      lead: "University Road, North Campus, Delhi 110007.",
      note: "No hours or telephone are listed. Go by day, and look for the counter near the Faculty of Law.",
    },
  ],
  ending: { as: "roof", line: "The original is yours to keep" },
  address: ["University Road", "Delhi 110007"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13568881398" },
    {
      label: "Section 62 of the Evidence Act",
      href: "https://www.lawglobalhub.com/section-62-indian-evidence-act-1872/",
    },
    {
      label: "Section 63 of the Evidence Act",
      href: "https://www.lawglobalhub.com/section-63-indian-evidence-act-1872/",
    },
    {
      label: "Indian Law Live on the new law",
      href: "https://indianlawlive.net/2024/01/09/major-changes-in-the-evidence-act-by-bhartiya-sakshya-adhiniyam-2023/",
    },
    {
      label: "Wikipedia on the 2023 Act",
      href: "https://en.wikipedia.org/wiki/Bharatiya_Sakshya_Act,_2023",
    },
    {
      label: "Wikipedia on the Photostat",
      href: "https://en.wikipedia.org/wiki/Photostat_machine",
    },
    {
      label: "Wikipedia on the university",
      href: "https://en.wikipedia.org/wiki/University_of_Delhi",
    },
  ],
};

export default story;
