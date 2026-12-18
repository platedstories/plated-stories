const RSQUO = "’";

// Shared by the case-study page and the homepage gallery (via
// workCategories), so a project's media lives in one place.
//
// One entry per collection, mirroring the folders in the project's Drive,
// plus "Heritage" for the reels shot outside them. Kyomi.jsx picks each
// chapter's layout from what is in `media` (how many items, stills or
// reels), so adding or removing a file here re-lays that chapter on its
// own. Set `layout` on an entry only to override that choice. A collection
// with no media yet is listed in the contents card but has no chapter.
const still = (file) => `https://ik.imagekit.io/platedstories/${file}`;
const reel = (file) =>
  `https://ik.imagekit.io/platedstories/${file}?tr=orig-true`;

export const kyomiSeries = [
  {
    name: "Black Necklace",
    copy: `Oxidised black silver sets - Nayantara and Noor - laid out by diya light on deep red, so the darkness of the metal reads as richness rather than tarnish.`,
    media: [
      reel("1.%20Nayantara-compressed.mp4"),
      still("nthbgrvfec.jpeg"),
      still("vfedcwxs.jpeg"),
    ],
  },
  {
    name: "Blue Satin",
    copy: `Statement rings set into folds of royal blue satin - the fabric cradles each stone and throws its cut back at the camera.`,
    media: [
      still("rtvecwxq.jpeg"),
      still("gfdswdc.jpeg"),
      still("rvfedcw.jpeg"),
    ],
  },
  {
    name: "Cocktail",
    copy: `Each piece styled into a drink of its own - Rouge Scarlet, Emerald Rush, Glace Noire - and set as a poster, named and written up like a bar menu.`,
    media: [
      still("vfecdws.jpeg"),
      still("hbgvfdc.jpeg"),
      still("tbrec.jpeg"),
    ],
  },
  {
    name: "Gold Rings",
    media: [],
  },
  {
    name: "Minimal Ring",
    copy: `Men${RSQUO}s silver rings on slate and sand, lit like a single spotlight in a dark room - nothing in frame but the metal and its texture.`,
    media: [
      reel("2.%20Minimal-compressed.mp4"),
      still("wdc.jpeg"),
      reel("6.%20Turkish%20Rings-compressed.mp4"),
    ],
  },
  {
    name: "Whiskey",
    copy: `Chivalry Oak, made for men who command the room - the rings shot on the glass, in the moment they are actually seen.`,
    media: [still("brvfecdw.jpeg"), still("bvfcd.jpeg")],
  },
  {
    name: "Heritage",
    copy: `Toe rings, anklets and the Rajwada Nazakat choker, filmed in the rituals they are worn for - flowers, diyas and the small gestures of getting ready.`,
    media: [
      reel("3.%20Toe%20Ring-compressed.mp4"),
      reel("4.%20Anklet-compressed.mp4"),
      reel("5.%20Choker-compressed.mp4"),
    ],
  },
];
