const RSQUO = "’";

// Shared by the case-study page and the homepage gallery (via
// workCategories), so a project's media lives in one place.
//
// Six vertical reels, split three ways. `layout` is read by MaisonFaux.jsx
// only: a full chapter runs its set as a three-up grid, while a "split"
// chapter sits its copy beside a short set so two reels (or one) never
// stretch to fill a row built for three.
export const maisonFauxSections = [
  {
    number: "01",
    name: "Built to Be Bitten",
    copy: `Burgers stacked tall, a melt that pulls when you split it, and sticky toffee pudding under a scoop going soft - shot at the distance the craving starts.`,
    columns: 3,
    media: [
      "https://ik.imagekit.io/platedstories/6.%20Burgers-compressed.mp4?tr=orig-true",
      "https://ik.imagekit.io/platedstories/4.%20Melt-compressed.mp4?tr=orig-true",
      "https://ik.imagekit.io/platedstories/5.%20Sticky%20Toffee-compressed.mp4?tr=orig-true",
    ],
  },
  {
    number: "02",
    name: "Behind the Pass",
    copy: `The kitchen mid-service - pans on the heat and every order built to the ticket. Fresh serve, the way the menu promises it.`,
    layout: "split",
    columns: 2,
    media: [
      "https://ik.imagekit.io/platedstories/1.%20Kitchen%20Vlog-compressed.mp4?tr=orig-true",
      "https://ik.imagekit.io/platedstories/2.%20Cooking%20Making-compressed.mp4?tr=orig-true",
    ],
  },
  {
    number: "03",
    name: "In Their Words",
    copy: `A corner table and no script - a conversation in the room about the food, the place, and why it isn${RSQUO}t your usual burger joint.`,
    layout: "split",
    reverse: true,
    columns: 1,
    media: [
      "https://ik.imagekit.io/platedstories/3.%20Interview-compressed.mp4?tr=orig-true",
    ],
  },
];
