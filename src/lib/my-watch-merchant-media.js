// Shared by the case-study page and the homepage gallery (via
// workCategories), so a project's media lives in one place.
//
// Eight reels grouped by format. MyWatchMerchant.jsx picks each chapter's
// layout from what is in `media` (how many, stills or reels), so adding or
// removing a file here re-lays that chapter on its own; set `layout` only to
// override. "Cost more than car" is the one landscape (16:9) reel, marked
// `frame: "landscape"` so it gets the wide layout.
const reel = (file) =>
  `https://ik.imagekit.io/platedstories/${file}?tr=orig-true`;

export const myWatchMerchantSeries = [
  {
    name: "The Countdown",
    copy: `Rankings and top-five lists that sort the field for the viewer - quick to watch, easy to argue with, and built to be saved and shared.`,
    media: [
      reel("5.%20Ranking-compressed.mp4"),
      reel("9.%20Top%205%20watches-compressed.mp4"),
    ],
  },
  {
    name: "Watch School",
    copy: `Explainers that teach the vocabulary - water resistance put to the test, chronograph against chronometer, and the story behind a maison like Jaeger-LeCoultre.`,
    media: [
      reel("3.%20Water%20testing-compressed.mp4"),
      reel("4.%20Chronograph%20&%20Chronometer-compressed.mp4"),
      reel("7.%20JLC-compressed.mp4"),
    ],
  },
  {
    name: "Worth It",
    copy: `One big-ticket piece told properly, in a wide frame - the watch that costs more than a car, and what the money actually buys.`,
    frame: "landscape",
    media: [reel("6.%20Cost%20more%20than%20car-compressed.mp4")],
  },
  {
    name: "Stories",
    copy: `Short skits that put a watch on a real wrist - a spa day, meeting her dad - so the piece is part of a moment rather than a spec sheet.`,
    media: [
      reel("1.%20Spa%20Day-compressed.mp4"),
      reel("8.%20Meeting%20her%20dad-compressed.mp4"),
    ],
  },
];
