import type { Story } from "@/story/story";

const story: Story = {
  theme: "putty",
  opening: "window",
  name: ["Shiza Photostat", "Studio"],
  town: "Ravipuram, Ernakulam",
  title: "Shiza Photostat Studio on Mahatma Gandhi Road, Ernakulam",
  description:
    "A photostat and photo studio on M. G. Road at Ravipuram, on the stretch where Kochi comes to apply for visas.",
  intro: "A photostat and photo studio on M. G. Road at Ravipuram, Ernakulam.",
  action: { label: "Get directions", href: "#visit" },
  places: [
    "Kochi and its backwaters",
    "Ernakulam by the water",
    "Around Ravipuram",
    "The studio's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "journeys",
      menu: "Setting off",
      title: "Every trip starts with a copy",
      lead: "Before the plane, the ship or the train, somebody behind a desk asks for a copy and a photograph.",
      chapters: [
        {
          title: "The visa road",
          text: [
            "In 2023 the visa firm VFS Global moved several of its Kochi centres to Coastal Chambers, on this road at Ravipuram.",
          ],
          picture: {
            name: "medical-trust-junction",
            alt: "Cars and autorickshaws at a road junction below a tall building with green glass",
            caption: "Medical Trust Junction on M. G. Road",
          },
        },
        {
          title: "Ships leave too",
          text: [
            "Cochin Shipyard is about half a kilometre from the counter. Its ships manage to travel without passport photos.",
          ],
          picture: {
            name: "shipyard-cranes",
            alt: "Large orange cranes marked Cochin Shipyard above a ship, seen across the water",
            caption: "Cochin Shipyard from the water",
          },
        },
        {
          title: "Or go by rail",
          text: ["For some trips a ticket is enough. The visa file can stay at home."],
          picture: {
            name: "south-station",
            alt: "Railway tracks running into the distance under overhead wires",
            caption: "The tracks at Ernakulam South station",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "The word on the sign was a camera",
      lead: "The Photostat of 1907 photographed a page straight onto paper. It came out white on black.",
      offers: [
        {
          name: "Photostat",
          detail:
            "The brand became the word for a copy. The copies now come out the right way round.",
        },
        {
          name: "Photographs",
          detail: "It is a studio too. Sit still, and think of somewhere you want to go.",
        },
        {
          name: "Tours and travels",
          detail: "A listing puts these under the same name. Ask at the counter.",
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the counter",
      lead: "Each one points the true way from the door. Not one of these needs a visa.",
      stops: [
        ["Bodhi School for Painting and Music", "Bodhi School"],
        ["The Mercy", "Mercy hotel"],
        "Kanoos Cinema",
        "Medical Trust Hospital",
        "Cochin Shipyard Limited",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Your first stop",
      lead: "Mahatma Gandhi Road at Ravipuram, near the Bodhi School.",
      note: "Bring the original papers. Go in the working day.",
    },
  ],
  ending: { as: "roof", line: "Safe travels" },
  address: ["Mahatma Gandhi Road, Ravipuram", "Ernakulam, Kochi 682016"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/13399113001" },
    {
      label: "A driving listing for Shiza",
      href: "https://www.waze.com/live-map/directions/in/kl/ernakulam/shiza-tours-and-travels-and-photo-studio?to=place.ChIJd7ZR0bhyCDsRFIEVCGa-kFE",
    },
    {
      label: "VFS Global on its move",
      href: "https://x.com/VFSGlobal/status/1648569584512040960",
    },
    {
      label: "Wikipedia on the Photostat machine",
      href: "https://en.wikipedia.org/wiki/Photostat_machine",
    },
  ],
};

export default story;
