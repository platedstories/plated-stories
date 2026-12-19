// One scroll rhythm for the whole site. Every scroll-driven animation reads its
// numbers from here, so the page answers a flick of the wheel the same way in
// every section instead of racing through some and dragging through others.

// Lenis already smooths the scroll position itself. Tying animations straight
// to that position (`scrub: true`) keeps them in lock-step with the page; a
// numeric scrub adds its own catch-up lag on top, and mixed values made some
// sections trail the wheel while others tracked it exactly.
export const SCRUB = true;

// How far a pinned section holds the page for each step of its animation, as a
// fraction of the viewport height. Kept short so a pin reads as a beat in the
// scroll rather than a stretch where the wheel seems to stop working.
export const PIN_STEP = 0.5;

// End value for a pinned ScrollTrigger spanning `steps` steps. A function, so it
// is recomputed on refresh and follows resizes and the mobile URL bar.
export const pinEnd = (steps) => () =>
  `+=${Math.round(steps * PIN_STEP * window.innerHeight)}`;

// Lenis options shared by every device, so wheel, trackpad and touch all move
// the page at the same rate. ScrollSync drives `lenis.raf` from the GSAP
// ticker, so Lenis and ScrollTrigger never advance on separate frames.
export const LENIS_OPTIONS = {
  lerp: 0.1,
  orientation: "vertical",
  gestureOrientation: "vertical",
  smoothWheel: true,
  syncTouch: true,
  wheelMultiplier: 1,
  touchMultiplier: 1.5,
  infinite: false,
  autoRaf: false,
};
