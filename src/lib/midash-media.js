// Shared by the case-study page and the homepage gallery (via
// workCategories), so a project's media lives in one place.
//
// Five vertical 9:16 reels in two chapters: the three studio reels built on
// a gesture, then the two built on light - full sun against a single
// spotlight. Midash.jsx lays each chapter out as Baftic does, copy beside
// the reels at their full height; `columns` follows the reel count so a
// pair sits as a pair rather than in a row built for three.
const reel = (file) =>
  `https://ik.imagekit.io/platedstories/${file}?tr=orig-true`;

export const midashSeries = [
  {
    name: "Gestures",
    copy: `The pieces caught in the small movements that show them off - a word to camera, a hand through the hair, a glass raised - so every ring and chain is seen the way it is actually worn.`,
    columns: 3,
    media: [
      reel("1.%20Classy-compressed.mp4"),
      reel("3.%20Hair%20Play-compressed.mp4"),
      reel("4.%20Cocktail-compressed.mp4"),
    ],
  },
  {
    name: "Light & Shadow",
    copy: `The same diamonds under two lights - an afternoon on the lawn, and a single spotlight in a dark room - to show how the stones answer both.`,
    columns: 2,
    media: [
      reel("2.%20Outdoor-compressed.mp4"),
      reel("5.%20Spotlight-compressed.mp4"),
    ],
  },
];
