import type { Story } from "@/story/story";

const story: Story = {
  theme: "cobalt",
  photos: "natural",
  opening: "banner",
  name: ["Friends Printing", "Solutions"],
  town: "Netaji Subhash Place, Delhi",
  title: "Friends Printing Solutions, printers at Netaji Subhash Place",
  description:
    "Printers at Netaji Subhash Place in Delhi, on a page about the card people left when a friend was not home.",
  intro: "A printing shop at Netaji Subhash Place, Pitampura, Delhi.",
  action: { label: "Call the printer", href: "tel:+919811690606" },
  places: ["North west Delhi", "Around Pitampura", "Netaji Subhash Place", "The shop's block"],
  sections: [
    {
      as: "beside",
      id: "cards",
      menu: "The card",
      on: "paper",
      title: "For when a friend was out",
      lead: "Before the 1700s, a caller who found a friend away would leave a note. Printers tidied this up.",
      chapters: [
        {
          title: "The note gets printed",
          text: [
            "By the 1760s, the smart set in France and Italy were carrying printed cards, with a picture and room for a message.",
          ],
          picture: {
            name: "greuze-card",
            alt: "A printed card with shepherds and cows above a handwritten signature reading Greuze",
            caption: "The calling card of the painter Greuze, about 1755",
          },
        },
        {
          title: "Turn the corner",
          text: [
            "A card with a turned corner meant its owner had brought it in person, not sent a servant.",
            "The modern version is a message saying “I’m outside”.",
          ],
          picture: {
            name: "at-home-card",
            alt: "A plain white card reading Mrs. William Howell Meade, Tuesdays, and an address",
            caption: "A card naming its at home day, from a book of 1910",
          },
        },
        {
          title: "Room to show off",
          text: [
            "A card could say what you did and also how well you could do it. This one leaves very little paper unemployed.",
          ],
          picture: {
            name: "langweil-card",
            alt: "A black card covered in white scrolls and flowers around the name Anton Langweil",
            caption: "The card of Antonín Langweil, lithographer, 1819",
          },
        },
      ],
    },
    {
      as: "sheets",
      id: "backwards",
      menu: "The type",
      title: "Friends who read backwards",
      lead: "Before a screen did the arranging, somebody did it letter by letter.",
      chapters: [
        {
          title: "Upside down, too",
          text: [
            "A compositor set each letter into a hand held stick, upside down, with its face the wrong way round.",
            "Proofreading it was not a job for a hurried friend.",
          ],
          picture: {
            name: "composing-stick",
            alt: "A composing stick holding mirrored metal type, lying on a case of loose type",
            caption: "Type set by hand in a composing stick",
          },
        },
        {
          title: "Then the press",
          text: ["One picks the letters, others work the press. Printing was company work."],
          picture: {
            name: "print-shop",
            alt: "Woodcut of a screw press worked by two people while a third sets type",
            caption: "An early printing shop, in an old woodcut",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "printed",
      menu: "Printed",
      on: "deep",
      title: "Leave it with Friends",
      lead: "From the shop's trade listings. Ring to ask about sizes, numbers and how soon.",
      offers: [
        { name: "Visiting cards" },
        { name: "ID cards" },
        { name: "Menu cards" },
        { name: "Brochures" },
        { name: "Invoice books" },
      ],
    },
    {
      as: "signpost",
      id: "meet",
      menu: "Nearby",
      on: "field",
      title: "Where to hand one over",
      lead: "A new card wants a friend. Each arrow points the true way from the door.",
      stops: [
        "Starbucks",
        "Third Wave Coffee Roasters",
        "Chaayos",
        "Haldiram's",
        ["Netaji Subhash Place (subway_entrance)", "The metro"],
        "Blue Tokai Coffee Roasters",
      ],
    },
    {
      as: "map",
      id: "visit",
      on: "paper",
      title: "Where your Friends are",
      lead: "G-4, Aggarwal Corporate Heights, Netaji Subhash Place, Pitampura.",
      note: "Justdial has it open 10 to 7, Monday to Saturday. Ring 98116 90606 before you set out.",
    },
  ],
  ending: {
    as: "roof",
    line: "Do leave a card",
  },
  address: ["G-4, Aggarwal Corporate Heights, Netaji Subhash Place", "Pitampura, Delhi 110034"],
  phone: { label: "98116 90606", href: "tel:+919811690606" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/14420016038" },
    {
      label: "Yellow Pages listing",
      href: "https://yellowpagesdial.com/in/delhi/printing-press/FRIENDS-PRINTING/71777",
    },
    { label: "IndiaMART listing", href: "https://www.indiamart.com/friends-printing-centre/" },
    {
      label: "Indian Yellow Pages listing",
      href: "https://www.indianyellowpages.com/delhi/friends-printing-centre-pitampura-delhi-4554278/",
    },
    { label: "Wikipedia on visiting cards", href: "https://en.wikipedia.org/wiki/Visiting_card" },
    {
      label: "Wikipedia on the composing stick",
      href: "https://en.wikipedia.org/wiki/Composing_stick",
    },
  ],
};

export default story;
