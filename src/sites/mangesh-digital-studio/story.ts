import type { Story } from "@/story/story";

const story: Story = {
  theme: "carmine",
  photos: "natural",
  opening: "panel",
  name: ["Mangesh", "Digital Studio"],
  town: "Mapusa, Goa",
  title: "Mangesh Digital Studio, a photo studio in Mapusa",
  description:
    "A photo studio in Mapusa, a town whose name is thought to mean measure and fill, which is a fair set of instructions for a photograph.",
  intro: "A photo and video studio in the market town of Mapusa, Goa.",
  action: { label: "Call the studio", href: "tel:+919923436532" },
  places: ["North Goa", "Mapusa town", "Around Tali Wada", "The studio's door"],
  sections: [
    {
      as: "beside",
      id: "name",
      menu: "The name",
      on: "deep",
      title: "A town that frames and fills",
      lead: "Mapusa is thought to come from two Konkani words. A photographer could have picked them.",
      chapters: [
        {
          title: "Map: to measure",
          text: [
            "First comes the measuring. How far back to stand, how much sky to keep, and whether the uncle on the left is going to fit.",
          ],
          picture: {
            name: "blue-door",
            alt: "White Mapusa house front with a tall blue door and windows edged in red",
            caption: "A freshly painted building in Mapusa, 2018",
          },
        },
        {
          title: "Sa: to fill",
          text: [
            "Then you fill what you measured. This town is not short of things to put in a picture, most of them on two wheels.",
          ],
          picture: {
            name: "street",
            alt: "A Mapusa street with parked scooters under a tall striped building",
            caption: "A street in Mapusa",
          },
        },
        {
          title: "Friday, filled to the edges",
          text: [
            "Friday is the traditional market day, when sellers come in from the villages around. The municipal market of 1960 was the first planned one in Goa.",
          ],
          picture: {
            name: "market",
            alt: "Mapusa market stalls and blue umbrellas seen from inside a doorway",
            caption: "Mapusa market, October 2024",
          },
        },
      ],
    },
    {
      as: "poster",
      id: "work",
      menu: "The work",
      on: "paper",
      title: "What goes in the frame",
      lead: "As the studio's listings have it.",
      offers: [
        { name: "Studio photos" },
        { name: "Weddings" },
        { name: "Events" },
        { name: "Video" },
        { name: "Albums" },
      ],
    },
    {
      as: "lit",
      id: "since",
      on: "ground",
      title: "Listed since 1989",
      text: "Justdial has the studio established in 1989. The word Digital in the name suggests it has seen a camera or two come and go since.",
      picture: {
        name: "box-camera",
        alt: "An old black Voigtländer box camera with a round silver lens plate",
        caption: "A Voigtländer box camera, the old way of filling a frame",
      },
    },
    {
      as: "signpost",
      id: "around",
      on: "field",
      title: "Step out and point",
      lead: "Each arrow points the true way from the door, should anyone want a backdrop.",
      stops: [
        ["Athaide Municipal Library", "Municipal library"],
        ["Dr. Ram Manohar Lohia Garden", "Lohia Garden"],
        ["Peepal", "A peepal tree"],
        "Swiss Chapel",
        "Auto Stand",
      ],
    },
    {
      as: "map",
      id: "visit",
      menu: "Find it",
      on: "deep",
      title: "Bring your good side",
      lead: "Hutatma Bann Desai Marg, Mapusa.",
      note: "One listing also gives Shop 15, Souza Santuary Building, Taliwada. Ring 99234 36532 first.",
    },
  ],
  ending: { as: "roof", line: "Measured and filled" },
  address: ["Hutatma Bann Desai Marg", "Mapusa, Goa 403507"],
  phone: { label: "99234 36532", href: "tel:+919923436532" },
  sources: [
    { label: "The shop's map listing", href: "https://www.openstreetmap.org/node/6724645426" },
    {
      label: "Weddings de Goa",
      href: "https://weddingsdegoa.com/wdglisting/mangesh-digital-studio/",
    },
    {
      label: "Justdial",
      href: "https://www.justdial.com/Goa/Mangesh-Digital-Studio-Near-Joao-Menezes-Pharmacy-Taliwada-Mapusa/0832P832STD4750_BZDET",
    },
    { label: "Wikipedia on Mapusa", href: "https://en.wikipedia.org/wiki/Mapusa" },
    {
      label: "Wikipedia on the market",
      href: "https://en.wikipedia.org/wiki/Mapusa_Municipal_Market",
    },
  ],
};

export default story;
