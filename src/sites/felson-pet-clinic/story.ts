import type { Story } from "@/story/story";

const story: Story = {
  theme: "linen",
  photos: "natural",
  opening: "window",
  name: ["Felson", "Pet Clinic"],
  town: "Paravattani, Thrissur",
  title: "Felson Pet Clinic, Kunnathumkara Road, Thrissur",
  description:
    "A pet clinic on Kunnathumkara Road in Paravattani, Thrissur, a short way from the college that sheltered a very small cow.",
  intro: "A clinic for pets on Kunnathumkara Road, Paravattani, in Thrissur.",
  action: { label: "Call the clinic", href: "tel:+919048168483" },
  places: ["Thrissur and around", "Thrissur town", "Around Paravattani", "The clinic's door"],
  sections: [
    {
      as: "beside",
      id: "small",
      menu: "The cow",
      on: "paper",
      title: "Small gets looked after here",
      lead: "Thrissur once went to a lot of trouble over a very short cow.",
      chapters: [
        {
          title: "Ninety centimetres of cow",
          text: [
            "The Vechur is named for a village in Kottayam district and stands about as high as a kitchen counter. Guinness has listed it as the world's smallest breed of cattle.",
          ],
          picture: {
            name: "vechur-red",
            alt: "A small reddish brown humped cow standing tethered on bare earth",
            caption: "A Vechur cow",
          },
        },
        {
          title: "Students go looking",
          text: [
            "The breed had nearly vanished. Professor Sosamma Iype's students searched the villages, found one cow, and within six months had found twenty nine.",
          ],
          picture: {
            name: "vechur-standing",
            alt: "A lean brown Vechur cow standing side on in a sunny yard",
            caption: "Another of the breed",
          },
        },
        {
          title: "Then up to Mannuthy",
          text: [
            "Cows were brought to the veterinary college at Mannuthy, about two kilometres from this clinic. The professor was given the Padma Shri in 2022.",
          ],
          picture: {
            name: "vechur-calf",
            alt: "A pale cow and her calf standing together on stony ground under trees",
            caption: "A Vechur cow with a calf",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "clinic",
      menu: "The clinic",
      on: "deep",
      title: "From jabs to house calls",
      lead: "What the clinic's Justdial listing names. Ring to ask what yours needs.",
      offers: [
        { name: "Consultations", detail: "Bring the patient, and an account of what it ate." },
        { name: "Vaccinations", detail: "Bring the record, if there is one. The patient won't." },
        { name: "Surgery", detail: "Ring and talk it through before setting out." },
        { name: "House visits", detail: "For patients with strong views about baskets." },
        { name: "Medicines", detail: "Listed too. Getting the pill in is a separate art." },
      ],
    },
    {
      as: "lit",
      id: "zoo",
      on: "paper",
      title: "The zoo has moved out of town",
      text: "Thrissur's city zoo dates from 1885. In 2025 a new zoological park opened out at Puthur. Your cat may stay exactly where it is.",
      picture: {
        name: "zoo-gate",
        alt: "A green arched gateway lettered The State Museum, with closed iron gates under trees",
        caption: "The old museum and zoo gate in Thrissur, 2011",
      },
    },
    {
      as: "signpost",
      id: "around",
      title: "Which way from the clinic",
      lead: "Each arrow points the true way from the door. One of them leads to yet more vets.",
      stops: [
        ["DISTRICT VETERINARY CENTRE THRISSUR", "District Veterinary Centre"],
        "Arun ice creams",
        ["Thrissur corporation ground", "Corporation ground"],
        "Panchayat Pond",
        "Ollukara Post Office",
        "GEM hospital",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Bring them to Kunnathumkara Road",
      lead: "Near Popular, Paravattani, Thrissur 680005.",
      note: "Listings disagree about the hours, so ring first: 90481 68483.",
    },
  ],
  ending: { as: "roof", line: "Small is no small matter" },
  address: ["Kunnathumkara Road, near Popular", "Paravattani, Thrissur 680005"],
  phone: { label: "90481 68483", href: "tel:+919048168483" },
  sources: [
    { label: "The clinic's map listing", href: "https://www.openstreetmap.org/node/10760871985" },
    {
      label: "The clinic on Justdial",
      href: "https://www.justdial.com/Thrissur/Dr-Felson-Pet-Clinic-Near-Popular-Paravattani/9999PX487-X487-220620113116-Q4Z7_BZDET",
    },
    { label: "Wikipedia on Vechur cattle", href: "https://en.wikipedia.org/wiki/Vechur_cattle" },
    {
      label: "Mongabay India on Sosamma Iype",
      href: "https://india.mongabay.com/2022/04/how-sosamma-iype-became-the-icon-of-native-cow-breed-conservation/",
    },
    {
      label: "Wikipedia on the veterinary college",
      href: "https://en.wikipedia.org/wiki/College_of_Veterinary_and_Animal_Sciences,_Mannuthy",
    },
    {
      label: "Onmanorama on the new zoo",
      href: "https://www.onmanorama.com/news/kerala/2025/10/28/thrissur-zoological-park-opens.html",
    },
  ],
};

export default story;
