// Shared by the case-study page and the homepage gallery (via
// workCategories), so a project's media lives in one place.
//
// Nine vertical 9:16 reels, three per chapter, grouped by format. Every reel
// carries an on-screen title in its top third ("Newest launch", "The
// Minimalist"), so Baftic.jsx shows them at their full height beside the
// copy rather than cropping them to the 4:5 tile the other studies use.
const reel = (file) =>
  `https://ik.imagekit.io/platedstories/${file}?tr=orig-true`;

export const bafticSeries = [
  {
    name: "The Edit",
    copy: `Listicles that sort the range by the person wearing it rather than by spec - the minimalist, the statement piece, the everyday - plus festive edits timed to the calendar, so choosing a watch starts with choosing yourself.`,
    media: [
      reel("3.%205%20watches%20that%20match%20your%20personality%20-compressed.mp4"),
      reel("1.%205%20Bonus%20Watches-compressed.mp4"),
      reel("7.%20Sankrant-compressed.mp4"),
    ],
  },
  {
    name: "New Arrivals",
    copy: `Every new piece treated as a drop - out of the box, in hand, then on the wrist, cut to the beat so the launch lands in the first second of the scroll.`,
    media: [
      reel("6.%20New%20launch%20-compressed.mp4"),
      reel("9.%20Unboxing-compressed.mp4"),
      reel("8.%20Transition-compressed.mp4"),
    ],
  },
  {
    name: "Up Close",
    copy: `Slower reels for the detail - skeleton movements, bezels and finishes, one case worn with different dials, and the design thinking behind them - shot close enough to read the dial.`,
    media: [
      reel("5.%20Informative-compressed.mp4"),
      reel("10.%20Different%20Watch%20Dials-compressed.mp4"),
      reel("2.%202026-compressed.mp4"),
    ],
  },
];
