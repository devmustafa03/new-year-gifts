import type { Story } from "@/story/story";

const story: Story = {
  theme: "spruce",
  photos: "natural",
  opening: "sill",
  name: ["Lekka", "Electricals"],
  town: "Chandranagar, Palakkad",
  title: "Lekka Electricals and Plumbing, Chandranagar, Palakkad",
  description:
    "An electrical and plumbing shop in Chandranagar, Palakkad. Lekka means a count, so here are current and water at the gap, counted.",
  intro: "Electricals and plumbing on the Service Road in Chandranagar, Palakkad.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now. Opens {when} at {opens}.",
  },
  action: { label: "Find the shop", href: "#visit" },
  places: ["Palakkad and the hills", "The town and its river", "Chandranagar", "The shop's door"],
  sections: [
    {
      as: "years",
      id: "count",
      menu: "The count",
      on: "paper",
      title: "Lekka means a count",
      lead: "In Telugu and Kannada it is a sum or an account. So here is Palakkad's water and current, by number.",
      chapters: [
        {
          year: "1955",
          title: "Water, held back",
          text: [
            "Malampuzha Dam opened on 9 October 1955, to water the fields and to send drinking water to Palakkad. Every tap in town likes this sum.",
          ],
          picture: {
            name: "dam",
            alt: "White water pouring down the spillway of a dam marked Malampuzha Dam",
            caption: "Malampuzha Dam with water coming down",
          },
        },
        {
          year: "1956",
          title: "Houses, in a row",
          text: [
            "Chandranagar's housing society was founded, for what is called the first housing colony in Kerala. Houses are where wires and pipes end up.",
          ],
        },
        {
          year: "1995",
          title: "Nine on the wind",
          text: [
            "East at Kanjikode, nine turbines of 225 kilowatts each began work: the first wind farm in Kerala. The Palakkad Gap supplies the wind, free of charge.",
          ],
          picture: {
            name: "small-turbine",
            alt: "A small wind turbine with a tail vane on a pole against a grey sky",
            caption: "A small wind turbine at Malampuzha Dam",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "shelf",
      menu: "The shelf",
      on: "deep",
      title: "Five things to count on",
      lead: "Current and water, and what carries them. The headings come from the shop's directory listing.",
      picture: {
        name: "footbridge",
        alt: "A blue steel footbridge crossing a road under a pale sky",
        caption: "The footbridge at Chandranagar",
      },
      offers: [
        { name: "Electrical goods", detail: "The first half of the shop's name on the map." },
        { name: "Cables", detail: "The long part of any sum." },
        { name: "Bulbs and tubes", detail: "For the room that has been meaning to get brighter." },
        { name: "Pipes and fittings", detail: "Count the bends before setting out." },
        { name: "Water tanks", detail: "Somewhere for all that water to wait." },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "paper",
      title: "Counting from the door",
      lead: "The map marks eight banks within 900 metres. For a shop called Lekka, that is good company.",
      stops: [
        "Bank of India",
        "State Bank of India",
        ["Piruvushala Foot overbridge", "Piruvusala footbridge"],
        "Yes Bank",
        ["Chandranagar Colony Kulam", "Colony pond"],
        ["Thuppalumkaadu Pond", "Thuppalumkaadu pond"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "ground",
      title: "Six days on the count",
      lead: "Raghavam Complex, Piruvusala, by the Service Road in Chandranagar.",
      note: "These are the hours on the map, and one directory keeps Saturday open later. Take the part number or the old fitting along, and nobody has to guess.",
    },
  ],
  ending: {
    as: "picture",
    line: "And that settles the account",
    picture: {
      name: "gap",
      alt: "Green fields below a wall of cloud-topped mountains, seen beside a red train",
      caption: "The Western Ghats at the Palakkad Gap",
    },
  },
  address: ["Raghavam Complex, Piruvusala", "Chandranagar, Palakkad 678007"],
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14074416901" },
    {
      label: "bizKL's listing of the shop",
      href: "https://www.bizkl.com/shop/lekka-electricals-and-plumbing-palakkad/",
    },
    {
      label: "Business registration record",
      href: "https://piceapp.com/gst-number-search/lekka-electricals-32akwps0388r1z1/",
    },
    {
      label: "Wiktionary on lekka",
      href: "https://en.wiktionary.org/wiki/%E0%B0%B2%E0%B1%86%E0%B0%95%E0%B1%8D%E0%B0%95",
    },
    {
      label: "Alar dictionary on lekka",
      href: "https://alar.ink/dictionary/kannada/english/%E0%B2%B2%E0%B3%86%E0%B2%95%E0%B3%8D%E0%B2%95",
    },
    {
      label: "KSEB on the Kanjikode wind farm",
      href: "https://kseb.in/article/eyJpdiI6ImI2Wk9xcXZWVWFGZVV2ajdxdlV0K2c9PSIsInZhbHVlIjoidXJGZUFmR0YyemF5eWVnVU1zdndVUT09IiwibWFjIjoiNTI1NjM3Zjc3MmJkMjM2YWM4MGU0NWU4NTAyYTliMWE3NTg4ZDllZmE1YTNhZTVmZjQ1MjljNjg5ODg4MTk3NCIsInRhZyI6IiJ9/eyJpdiI6Ilh2UlVac3MyblhvOTFCQ21wQ1BUY2c9PSIsInZhbHVlIjoiRGJLQWY3YmNTODBmSUhjb1BJVlZYdz09IiwibWFjIjoiYzY4NjM2MDdlOGRkZDJhMTNkZDM0ODVmYjU0NWVjMWI4ZDY5N2UxYTdlMzdiMGU5MTE4ZjIzOTlmNzg0OWRhMCIsInRhZyI6IiJ9",
    },
    { label: "Wikipedia on the Palakkad Gap", href: "https://en.wikipedia.org/wiki/Palakkad_Gap" },
    { label: "Wikipedia on Malampuzha Dam", href: "https://en.wikipedia.org/wiki/Malampuzha_Dam" },
    {
      label: "Wikipedia on Chandranagar",
      href: "https://en.wikipedia.org/wiki/Chandranagar,_Palakkad",
    },
  ],
};

export default story;
