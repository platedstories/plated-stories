// Shared by the case-study page and the homepage gallery (via
// workCategories), so a project's media lives in one place.
//
// Two projects shot as Instagram carousels (4:5 stills, in slide order -
// the first is the carousel's title card), then the vertical 9:16 reels. UkiyoInteriors.jsx picks
// each chapter's layout from what is in `media`, so adding or removing a
// slide re-lays that chapter on its own; set `layout` only to override.
const still = (file) => `https://ik.imagekit.io/platedstories/${file}`;
const reel = (file) =>
  `https://ik.imagekit.io/platedstories/${file}?tr=orig-true`;

export const ukiyoInteriorsSeries = [
  {
    name: "Still Moments",
    copy: `A home seen through the corners its owner loves - the reading chair, the door at the end of a long day, the wall where the journal comes out - each slide annotated in their own words.`,
    media: [
      still("fcvhbkjn.jpeg"),
      still("xfcgvhb.jpeg"),
      still("dgcfvhb.jpeg"),
      still("cvbk.jpeg"),
      still("fcv.jpeg"),
    ],
  },
  {
    name: "Studio",
    copy: `KOA Studio, a dance space built around movement - the lighting, the mirrors and every material explained by what it does for the artists before the music begins.`,
    media: [
      still("gfchvjbk.jpeg"),
      still("hvjbk.jpeg"),
      still("kwebw.jpeg"),
      still("kbwec.jpeg"),
      still("vjhewfm%20j,nqdw.jpeg"),
      still("vjhbklnk.jpeg"),
    ],
  },
  {
    name: "Walkthroughs",
    copy: `Rooms in motion - a master bedroom, the colour palette that ties a home together, Tamara and a second home tour - walked through at the pace you would actually move through them.`,
    media: [
      reel("1.%20Master%20Bedroom-compressed.mp4"),
      reel("3.%20Colour%20Pallet-compressed.mp4"),
      reel("4.%20Tamara-compressed.mp4"),
      reel("7.%20Second%20Home%20Tour-compressed.mp4"),
    ],
  },
];
