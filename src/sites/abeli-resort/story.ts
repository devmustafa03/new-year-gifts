import type { Story } from "@/story/story";

const story: Story = {
  theme: "harbour",
  photos: "natural",
  opening: "sill",
  name: ["Abeli", "Resort"],
  town: "Demow, Sivasagar",
  title: "Abeli Resort at Demow, Sivasagar",
  description:
    "Abeli Resort at Demow in Sivasagar district. Abeli is Assamese for afternoon, so here is an afternoon's worth of table and old capital.",
  intro: "A roadside place to eat at Demow, in Assam's Sivasagar district.",
  light: {
    open: "Open until {until} by its map listing, {left} from now.",
    closed: "Shut just now by its map listing. Opens {when} at {opens}.",
  },
  action: { label: "Find the resort", href: "#visit" },
  places: ["The fields of upper Assam", "Around Demow", "By the highway", "The resort's roof"],
  sections: [
    {
      as: "sheets",
      id: "afternoon",
      menu: "The name",
      on: "paper",
      title: "Abeli means afternoon",
      lead: "In Assamese, আবেলি is the part of the day that is in no hurry to become evening.",
      chapters: [
        {
          title: "The long part",
          text: [
            "Lunch is over, dinner has not been thought of, and the light turns yellow over the paddy. The word covers all of it.",
          ],
          picture: {
            name: "paddy-afternoon",
            alt: "A green paddy field with orange flowers under a yellow evening sky",
            caption: "Rahdhola paddy field, Golaghat, on an autumn evening",
          },
        },
        {
          title: "Good afternoon, all day",
          text: [
            "The resort serves from breakfast to dinner, by its online listing. So the afternoon here starts rather early.",
          ],
          picture: {
            name: "sunset",
            alt: "A pale sun low over flat fields, seen under dark leaves",
            caption: "Sunset over fields in Assam",
          },
        },
      ],
    },
    {
      as: "ledger",
      id: "table",
      menu: "The table",
      on: "field",
      title: "Something to do with an afternoon",
      lead: "What the online listings put on the table, and around it.",
      offers: [
        { name: "Veg thali", detail: "Many small bowls. A sound way to lose track of the time." },
        {
          name: "Assamese cooking",
          detail: "With North Indian and Chinese dishes, for the friend who wants something else.",
        },
        { name: "Outdoor seats", detail: "For watching the afternoon do its work." },
        {
          name: "A play area",
          detail: "For children, who have their own opinion about sitting still.",
        },
        { name: "Parking", detail: "The road can wait." },
      ],
    },
    {
      as: "beside",
      id: "capital",
      menu: "Old capital",
      on: "deep",
      title: "An old capital down the road",
      lead: "Sivasagar was once called Rangpur, and the Ahom kings ruled from it from 1699 to 1788.",
      chapters: [
        {
          title: "The royal grandstand",
          text: [
            "Rang Ghar was rebuilt in brick between 1744 and 1751 so that kings could watch the games. Its roof is a royal long boat, upside down.",
          ],
          picture: {
            name: "rang-ghar",
            alt: "A two-storeyed brick pavilion with rows of arches and a curved roof, on a green lawn",
            caption: "Rang Ghar, Sivasagar",
          },
        },
        {
          title: "A tank for a mother",
          text: ["Joysagar was dug in 1697 by King Rudra Singha in memory of his mother, Joymoti."],
          picture: {
            name: "joysagar",
            alt: "A wide calm lake under a blue sky with trees along the far bank",
            caption: "Joysagar",
          },
        },
        {
          title: "Water held high",
          text: [
            "Queen Ambika built the great tank in town and the Sivadol on its bank. The water stands higher than the ground around it.",
          ],
          picture: {
            name: "sivadol",
            alt: "A tall ribbed red temple tower with a gold tip behind a long hall",
            caption: "The Sivadol, Sivasagar",
          },
        },
      ],
    },
    {
      as: "signpost",
      id: "around",
      on: "ground",
      title: "Where an afternoon can go",
      lead: "Every arrow points the true way from the resort.",
      stops: [
        ["MohKhuti", "Mohkhuti station"],
        ["Pani-Dihing Bird WLS", "Pani-Dihing bird sanctuary"],
        ["Shiv Dol", "Sivadol"],
        "Charaideo Maidams",
        "Rang Ghar",
        ["Moran", "Moran station"],
      ],
    },
    {
      as: "week",
      id: "visit",
      menu: "Find it",
      on: "paper",
      title: "Every afternoon of the week",
      lead: "10 in the morning to 10 at night by its map listing, at Naharani Bongali, Demow.",
      note: "Some listings give other hours, so leave a margin at either end of the day.",
    },
  ],
  ending: { as: "wall", line: "Stay for the afternoon" },
  address: ["Naharani Bongali", "Demow, Sivasagar, Assam 785662"],
  sources: [
    { label: "The map listing", href: "https://www.openstreetmap.org/node/10778435548" },
    { label: "Restaurant Guru listing", href: "https://restaurant-guru.in/Abeli-Resort-India" },
    {
      label: "Mindtrip listing",
      href: "https://mindtrip.ai/restaurant/assam/abeli-resort/re-ZjdrSPCf",
    },
    { label: "Yappe listing", href: "https://yappe.in/assam/demow/abeli-resort/705837" },
    {
      label: "Wiktionary on abeli",
      href: "https://en.wiktionary.org/wiki/%E0%A6%86%E0%A6%AC%E0%A7%87%E0%A6%B2%E0%A6%BF",
    },
    { label: "Wikipedia on Sivasagar", href: "https://en.wikipedia.org/wiki/Sivasagar" },
    { label: "Wikipedia on the Sivadol", href: "https://en.wikipedia.org/wiki/Sivasagar_Sivadol" },
    { label: "Wikipedia on Rang Ghar", href: "https://en.wikipedia.org/wiki/Rang_Ghar" },
    { label: "Wikipedia on Joysagar", href: "https://en.wikipedia.org/wiki/Joysagar_Tank" },
  ],
};

export default story;
