import type { Story } from "@/story/story";

const story: Story = {
  theme: "barn",
  photos: "natural",
  opening: "panel",
  name: ["Tranquil Paws", "Veterinary Clinic"],
  town: "Baner, Pune",
  title: "Tranquil Paws Veterinary Clinic in Baner, Pune",
  description:
    "A veterinary clinic in Lalit Estate, Baner, and a page about what tranquil looks like when it has paws.",
  intro: "A veterinary clinic in Lalit Estate, Baner, Pune.",
  action: { label: "Call the clinic", href: "tel:+918793578740" },
  places: [
    "Pune and its rivers",
    "Baner and around",
    "Lalit Estate and Rutuja Park",
    "The clinic's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "calm",
      menu: "Tranquil",
      on: "paper",
      title: "Tranquil can be counted",
      lead: "The dictionary says calm, without motion or sound. A cat will manage it until the purring starts.",
      chapters: [
        {
          title: "The word",
          text: [
            "Tranquil comes from Latin, with rest tucked inside it. This cat has read no Latin and has the idea completely.",
          ],
          picture: {
            name: "armchair-cat",
            alt: "Painting of a black and white cat curled asleep on a blue armchair",
            caption: "Sei Koyanagui's cat on an armchair, 1920s",
          },
        },
        {
          title: "The breathing",
          text: [
            "A sleeping or resting dog or cat takes 15 to 30 breaths a minute, says VCA Animal Hospitals. Count for half a minute and double it.",
          ],
          picture: {
            name: "sleeping-dog",
            alt: "Print of a long-eared dog asleep with its chin on its paws",
            caption: "A sleeping dog, from the Rijksmuseum",
          },
        },
        {
          title: "The purr",
          text: [
            "A house cat purrs at 20 to 30 vibrations a second. How it does so is still argued about. Don't count breaths during one.",
          ],
          picture: {
            name: "curled-cat",
            alt: "Pencil drawing of a cat curled up asleep with its face on the ground",
            caption: "A sleeping cat, from the Rijksmuseum",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "care",
      menu: "The care",
      on: "deep",
      title: "Patients on four paws",
      lead: "The clinic's listing puts dogs, cats and small mammals on the guest list.",
      offers: [
        {
          name: "Vaccinations",
          detail: "With wellness checks. Opinions from the patient are free.",
        },
        { name: "Diagnostics and dental", detail: "Somebody has to look in that mouth." },
        { name: "Surgery", detail: "Soft tissue and orthopaedic, by the listing." },
        { name: "Older pets", detail: "Geriatric care, for those who nap professionally." },
        { name: "Hospitalisation", detail: "Listed as round the clock. Ring before you come." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way the walk goes",
      lead: "Each arrow points the true way from the door. Dogs will have their own opinion.",
      stops: [
        "Rutuja Park",
        "The Orchid School",
        "Balewadi Phata",
        "Baner Fire Station",
        "Jupiter Hospital",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Bring the patient here",
      lead: "Ground floor, Vithal Vista Building, Lalit Estate, Baner.",
      note: "Ring first, on 87935 78740, to make sure a vet is in and to say who is coming.",
    },
  ],
  ending: { as: "roof", line: "And breathe" },
  address: ["Ground floor, Vithal Vista, 81/1 Lalit Estate", "Baner, Pune 411045"],
  phone: { label: "87935 78740", href: "tel:+918793578740" },
  sources: [
    { label: "The clinic's map listing", href: "https://www.openstreetmap.org/node/13767096850" },
    {
      label: "Its magicpin listing",
      href: "https://magicpin.in/Pune/Baner-Veerbhadra-Nagar/Pet-Care/Tranquil-Paws-Veterinary-Clinic/store/26bb030",
    },
    { label: "Wiktionary on tranquil", href: "https://en.wiktionary.org/wiki/tranquil" },
    {
      label: "VCA on breathing rates",
      href: "https://vcahospitals.com/know-your-pet/home-breathing-rate-evaluation",
    },
    { label: "Wikipedia on purring", href: "https://en.wikipedia.org/wiki/Purr" },
  ],
};

export default story;
