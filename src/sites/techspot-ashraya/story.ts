import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "banner",
  name: ["TechSpot", "Ashraya"],
  town: "Nayarambalam, Vypin",
  title: "TechSpot Ashraya, Common Service Centre in Nayarambalam",
  description:
    "A Common Service Centre at Nayarambalam on Vypin. Ashraya means something to lean on, on an island that historians say a flood laid down.",
  intro: "A Common Service Centre on the Vypin to Pallippuram road at Nayarambalam.",
  light: {
    open: "Open until {until}, {left} from now, by its map listing.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Call the centre", href: "tel:+917034773863" },
  places: [
    "Kochi, the backwaters and the sea",
    "The middle of Vypin",
    "Around the Pallippuram road",
    "The centre's door",
  ],
  sections: [
    {
      as: "sheets",
      id: "island",
      menu: "The island",
      title: "The island came by water",
      lead: "Vypin is about 27 km of land with the sea on one side and the backwaters on the other.",
      chapters: [
        {
          title: "A flood in 1341",
          text: [
            "Historians Rajan Gurukkal and Dick Whittaker write that a great flood of the Periyar opened Kochi's harbour and laid down the land now called Vypin.",
            "The old port of Muziris is thought to have been lost in it. One address vanishes, another turns up.",
          ],
          picture: {
            name: "boat",
            alt: "A long painted boat on wide water with buildings on the far shore",
            caption: "Seen from the Vypeen to Fort Kochi ferry",
          },
        },
        {
          title: "Rice, then prawns",
          text: [
            "Nayarambalam has a long history of pokkali, a rice that puts up with salt. The same field grows rice from June and prawns from November.",
            "One field, two harvests, and they take turns. Nobody has to queue.",
          ],
          picture: {
            name: "pokkali-field",
            alt: "Two small boats in a channel running into flat wet fields under a wide sky",
            caption: "A pokkali field at Kadamakkudy, near Kochi",
          },
        },
        {
          title: "Bridges, at last",
          text: [
            "For a long while the way to the city was by ferry. The Goshree bridges formally opened on 5 June 2004, and the island could simply drive.",
          ],
          picture: {
            name: "bridge",
            alt: "A road climbing onto a long bridge between two tall carved pillars, with scooters on it",
            caption: "A Goshree bridge, on the way from Ernakulam to Vypin",
          },
        },
      ],
    },
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "deep",
      title: "Ashraya: something to lean on",
      lead: "In Malayalam the word means reliance. A good thing to have over a door full of forms.",
      chapters: [
        {
          title: "Lean here",
          text: [
            "It came into Malayalam from Sanskrit, and sits close to words for support and shelter. Bring the paper that has been worrying you.",
          ],
          picture: {
            name: "fishing-net",
            alt: "A large fishing net hung from poles over still water, with palms on the far bank",
            caption: "A Chinese net near Cherai beach, up the island",
          },
        },
        {
          title: "Since 11.11",
          text: [
            "By its map listing the centre started on 11 November 2020. Four ones in a row, which is the only kind of queue anybody enjoys.",
          ],
          picture: {
            name: "lighthouse",
            alt: "A tall tower banded in red and white standing above palms",
            caption: "The lighthouse at Puthuvype, down the island",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "counter",
      menu: "The counter",
      on: "paper",
      title: "Now the papers go by wire",
      lead: "A Common Service Centre is a local counter for government and private services online.",
      offers: [
        {
          name: "Common Service Centre",
          detail: "Ring and ask which forms are handled here before gathering the photocopies.",
        },
        {
          name: "Internet access",
          detail: "Listed as paid. The sea view is not included, or offered.",
        },
        { name: "Cash or UPI", detail: "Both are listed. Coins count as cash." },
        { name: "Early start", detail: "Listed from half past eight, Monday to Saturday." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      title: "Every arrow from the counter",
      lead: "Each one points the true way from the door. None of them needs a photocopy.",
      stops: [
        ["Nayarambalam public Library", "Public library"],
        ["Nayarambalam Market", "Nayarambalam market"],
        "Karuna Special School",
        "Sarada Hospital",
        "State Bank of India",
        "Prayaga College",
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Where to lean",
      lead: "Thevalil Nataraja Building, on the Vypin to Pallippuram road, Nayarambalam.",
      note: "Hours are from the map listing. Ring 70347 73863 before a long trip.",
    },
  ],
  ending: { as: "roof", line: "Go on, lean on it" },
  address: ["Thevalil Nataraja Building, Vypin to Pallippuram Road", "Nayarambalam, Kerala 682509"],
  phone: { label: "70347 73863", href: "tel:+917034773863" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/8127760385" },
    {
      label: "Magicpin's listing",
      href: "https://magicpin.in/Kochi/Nayarambalam/Electronics/Techspot-Ashraya-Common-Service-Centre/store/ba17a3/",
    },
    {
      label: "Wiktionary on ashrayam",
      href: "https://en.wiktionary.org/wiki/%E0%B4%86%E0%B4%B6%E0%B5%8D%E0%B4%B0%E0%B4%AF%E0%B4%82",
    },
    { label: "Wikipedia on Muziris", href: "https://en.wikipedia.org/wiki/Muziris" },
    { label: "Wikipedia on Vypin", href: "https://en.wikipedia.org/wiki/Vypin" },
    { label: "Wikipedia on Nayarambalam", href: "https://en.wikipedia.org/wiki/Nayarambalam" },
    { label: "Wikipedia on pokkali", href: "https://en.wikipedia.org/wiki/Pokkali" },
    {
      label: "Wikipedia on the Goshree bridges",
      href: "https://en.wikipedia.org/wiki/Goshree_bridges",
    },
    {
      label: "Wikipedia on Common Service Centres",
      href: "https://en.wikipedia.org/wiki/Common_Service_Centres",
    },
  ],
};

export default story;
