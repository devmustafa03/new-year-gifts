import type { Story } from "@/story/story";

const story: Story = {
  theme: "graphite",
  photos: "natural",
  opening: "window",
  name: ["Fifth Gear", "Driving School"],
  town: "SIDCO Nagar, Chennai",
  title: "Fifth Gear Driving School, SIDCO Nagar, Chennai",
  description:
    "A driving school on SIDCO Nagar 4th Main Road in Chennai, and the long road cars took to a fifth gear.",
  intro: "A driving school on SIDCO Nagar 4th Main Road, Villivakkam, Chennai.",
  action: { label: "Call the school", href: "tel:+919094555556" },
  places: ["Chennai", "Around Villivakkam", "SIDCO Nagar", "The school's door"],
  sections: [
    {
      as: "years",
      id: "fifth",
      menu: "Fifth gear",
      on: "deep",
      title: "Fifth gear took its time",
      lead: "The school is named after a gear that most cars did without for a long while.",
      chapters: [
        {
          year: "1919",
          title: "Less grinding",
          text: [
            "Earl Avery Thompson invents synchromesh. It matches the speeds inside a gearbox before the gear goes in.",
          ],
        },
        {
          year: "1929",
          title: "Cadillac has it",
          text: [
            "By now synchromesh is in Cadillac's production cars. Fifth is still not the point.",
          ],
        },
        {
          year: "1952",
          title: "Every forward gear",
          text: [
            "The Porsche 356 becomes the first car with synchromesh on all of its forward gears.",
          ],
        },
        {
          year: "1980s",
          title: "Five for everyone",
          text: ["Five speed gearboxes become widespread. The fifth one has arrived."],
        },
      ],
    },
    {
      as: "beside",
      id: "box",
      menu: "The box",
      on: "paper",
      title: "What your left hand is doing",
      lead: "On the usual five speed pattern, fifth is across to the right and forward.",
      chapters: [
        {
          title: "A gearbox, opened",
          text: [
            "This five speed box came out of a Volkswagen Golf. Every change the stick makes ends up in here.",
          ],
          picture: {
            name: "gearbox",
            alt: "A dismantled gearbox, its toothed wheels and selector rods laid out on a cloth",
            caption: "A five speed gearbox from a Volkswagen Golf",
          },
        },
        {
          title: "The quiet ring",
          text: [
            "This is the part that does Mr Thompson's job. It rubs the speeds level, so the gear slips in politely.",
          ],
          picture: {
            name: "synchronizer",
            alt: "A toothed brass coloured ring photographed from four sides on a blue cloth",
            caption: "Synchronising ring from a Volkswagen Golf gearbox",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "classes",
      menu: "Classes",
      on: "field",
      title: "Four things on the board",
      lead: "As the school is listed on Sulekha. Ring to ask what each one takes.",
      offers: [
        { name: "Cars" },
        { name: "Two wheelers" },
        { name: "Heavy vehicles" },
        { name: "RTO paperwork" },
      ],
    },
    {
      as: "ledger",
      id: "learner",
      on: "paper",
      title: "Before anyone reaches fifth",
      lead: "What the rules ask of a learner in India.",
      offers: [
        { name: "Eighteen", detail: "The age for a car or a motorcycle with gears." },
        { name: "A red L", detail: "Front and back, so the road knows to be patient." },
        { name: "Company", detail: "A learner at the wheel of a car has a licensed driver along." },
        { name: "Thirty days", detail: "The least a learner's licence is held before the test." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "ground",
      title: "Somewhere to steer for",
      lead: "Every arrow points the true way from the school's door.",
      stops: [
        ["Villivakkam MTC Bus Terminus", "Bus terminus"],
        ["Villivakkam", "Villivakkam station"],
        "Nathamuni Theatre",
        ["Full Time Public Library", "Public library"],
        "Thirunagar Park",
        "Padi Flyover",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Pull up on 4th Main Road",
      lead: "F Type, SIDCO Nagar, Villivakkam.",
      note: "Listings disagree on the door number, 4/209 or 4/215, and on the hours. Ring 90945 55556 before setting out.",
    },
  ],
  ending: {
    as: "picture",
    line: "Change up when ready",
    picture: {
      name: "station",
      alt: "A railway platform with a footbridge, tracks and station signs",
      caption: "Villivakkam railway station",
    },
  },
  address: ["4/209 F Type, SIDCO Nagar 4th Main Road", "Villivakkam, Chennai 600049"],
  phone: { label: "90945 55556", href: "tel:+919094555556" },
  sources: [
    { label: "The school's map listing", href: "https://www.openstreetmap.org/node/13721025101" },
    {
      label: "Sulekha's listing",
      href: "https://www.sulekha.com/fifth-gear-gm-driving-school-villivakkam-chennai-contact-address",
    },
    {
      label: "Wikipedia on the manual transmission",
      href: "https://en.wikipedia.org/wiki/Manual_transmission",
    },
    { label: "Wikipedia on synchromesh", href: "https://en.wikipedia.org/wiki/Synchromesh" },
    { label: "Wikipedia on the gear stick", href: "https://en.wikipedia.org/wiki/Gear_stick" },
    {
      label: "Wikipedia on driving licences in India",
      href: "https://en.wikipedia.org/wiki/Driving_licence_in_India",
    },
    {
      label: "SimpleDoc on the driving test",
      href: "https://simpledoc.in/vehicle/rto-driving-test-after-learners-licence/",
    },
  ],
};

export default story;
