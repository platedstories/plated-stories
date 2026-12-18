"use client";
import "@/components/CaseStudy/CaseStudy.css";
import "./my-watch-merchant.css";
import { useCallback, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SCRUB } from "@/lib/scroll";
import { useGSAP } from "@gsap/react";
import Footer from "@/components/Footer/Footer";
import Copy from "@/components/Copy/Copy";
import Button from "@/components/Button/Button";
import ContentsIndex from "@/components/CaseStudy/ContentsIndex";
import SeriesSection from "@/components/CaseStudy/SeriesSection";
import Lightbox from "@/components/CaseStudy/Lightbox";
import { isVideo } from "@/components/CaseStudy/media";
import OptimizedVideo from "@/components/OptimizedVideo/OptimizedVideo";
import { optimizeImageUrl } from "@/lib/media-delivery";
import { myWatchMerchantSeries as SERIES } from "@/lib/my-watch-merchant-media";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Body copy lives in plain string constants rather than inline JSX text:
// GSAP's SplitText rebuilds the text nodes it splits and trims each one's
// leading whitespace, so a sentence broken across `{expr}` boundaries loses
// the spaces around them. One text node, one string.
const META = [
  { label: "Client", value: "My Watch Merchant" },
  { label: "Category", value: "Luxury & Fashion" },
  { label: "Services", value: "Strategy, Production, Editing" },
];

const BRIEF = `My Watch Merchant sells serious watches to people still learning what makes one serious. The feed had to earn that trust before it could sell anything - so we built it in formats: countdowns that rank the field, explainers that teach the vocabulary, one big-ticket piece told properly, and short stories that put a watch on a real wrist.`;

// Layouts that sit the copy beside the media rather than above it. They
// take turns on which side the copy sits, so the page zig-zags.
const SPLIT_LAYOUTS = new Set(["feature", "trio", "pair", "solo"]);

// Each chapter's layout comes from its media, so the page re-lays itself
// when a collection gains or loses a file. Borrowed from the other studies:
//
//   marquee  6+ items        an endless strip (Cafe Srinivasa)
//   feature  reels + stills  the lead reel tall, the rest stacked beside it
//   grid     3-5 stills      copy above, one row across (Srinivasa, Tadgola)
//   trio     3 of a kind     copy beside, the middle frame set lower
//                            (Baftic) - all-still trios alternate with grid
//                            so two never repeat back to back
//   pair     2 items         copy beside the pair (Maison Faux)
//   solo     1 item          copy beside the one frame (Maison Faux)
//   wide     1 wide item     copy above, the frame at full 16:9 (Cafe Toh)
//
// A section's own `layout` overrides the choice. Sets made only of reels
// keep their full 9:16 frame (`tall`); anything else uses the 4:5 tile.
const planChapters = (series) => {
  let previous = null;
  let splits = 0;

  return series
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => item.media.length > 0)
    .map(({ item, index }, order) => {
      const total = item.media.length;
      const reels = item.media.filter(isVideo);
      const mixed = reels.length > 0 && reels.length < total;

      let layout = item.layout;
      if (!layout) {
        if (total >= 6) layout = "marquee";
        else if (total === 1 && item.frame === "landscape") layout = "wide";
        else if (total === 1) layout = "solo";
        else if (total === 2) layout = "pair";
        else if (total === 3 && mixed) layout = "feature";
        else if (total === 3)
          layout = reels.length === total || previous === "grid" ? "trio" : "grid";
        else layout = "grid";
      }

      // A feature leads with its first reel, so the tall slot moves.
      const media =
        layout === "feature" && reels.length
          ? [reels[0], ...item.media.filter((src) => src !== reels[0])]
          : item.media;

      const reverse = SPLIT_LAYOUTS.has(layout) && splits++ % 2 === 1;
      previous = layout;

      return {
        ...item,
        media,
        marquee: layout === "marquee",
        columns: total,
        layout,
        reverse,
        tall: reels.length === total && !["marquee", "wide"].includes(layout),
        index,
        dark: order % 2 === 1,
      };
    });
};

const CHAPTERS = planChapters(SERIES);

// The hero strip, as Dine & Discover lays it out: five tiles dealt in turn
// from each chapter's stills (reels if it has none), so the row fills all
// five slots even with only four chapters.
const HERO_FRAMES = (() => {
  const pools = CHAPTERS.map((chapter) => {
    const stills = chapter.media.filter((src) => !isVideo(src));
    return stills.length ? stills : chapter.media;
  });
  const frames = [];
  for (let i = 0; frames.length < 5 && pools.some((pool) => i < pool.length); i++) {
    pools.forEach((pool) => {
      if (pool[i] && frames.length < 5) frames.push(pool[i]);
    });
  }
  return frames;
})();

const chapterClass = (chapter) =>
  [
    "mw-chapter",
    `mw-${chapter.layout}`,
    chapter.reverse ? "mw-chapter--reverse" : "",
    chapter.tall ? "mw-chapter--tall" : "",
  ]
    .filter(Boolean)
    .join(" ");

const MyWatchMerchant = ({ name, next }) => {
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const [viewer, setViewer] = useState({ open: false, section: 0, index: 0 });

  const openViewer = (section, index) =>
    setViewer({ open: true, section, index });

  const stepViewer = useCallback((direction) => {
    setViewer((current) => {
      const items = CHAPTERS[current.section]?.media ?? [];
      if (!items.length) return current;
      return {
        ...current,
        index: (current.index + direction + items.length) % items.length,
      };
    });
  }, []);

  const closeViewer = useCallback(
    () => setViewer((current) => ({ ...current, open: false })),
    []
  );

  // The hero strip: tiles rise on load, drift as the hero scrolls away, and
  // lean a little towards the cursor so the row has some give to it.
  useGSAP(
    () => {
      const hero = heroRef.current;
      const tiles = gsap.utils.toArray(".mw-hero-strip .mw-tile");
      if (!hero || !tiles.length) return;

      gsap.from(tiles, {
        y: 60,
        opacity: 0,
        duration: 1.1,
        stagger: 0.07,
        delay: 0.45,
        ease: "power3.out",
      });

      gsap.to(tiles, {
        yPercent: (i) => -6 - i * 2,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: SCRUB,
        },
      });

      const setters = tiles.map((tile, i) => ({
        x: gsap.quickTo(tile, "x", { duration: 0.9, ease: "power3.out" }),
        y: gsap.quickTo(tile, "y", { duration: 0.9, ease: "power3.out" }),
        depth: 6 + (i % 3) * 5,
      }));

      const onMove = (e) => {
        const rect = hero.getBoundingClientRect();
        const dx = (e.clientX - rect.left) / rect.width - 0.5;
        const dy = (e.clientY - rect.top) / rect.height - 0.5;

        setters.forEach((setter) => {
          setter.x(dx * setter.depth);
          setter.y(dy * setter.depth);
        });
      };

      const onLeave = () =>
        setters.forEach((setter) => {
          setter.x(0);
          setter.y(0);
        });

      hero.addEventListener("pointermove", onMove);
      hero.addEventListener("pointerleave", onLeave);

      return () => {
        hero.removeEventListener("pointermove", onMove);
        hero.removeEventListener("pointerleave", onLeave);
      };
    },
    { scope: pageRef }
  );

  // Frames rise as their chapter crosses the fold, one after another. A
  // marquee is already moving, so it is left alone.
  useGSAP(
    () => {
      gsap.utils.toArray(".mw-chapter .cs-gallery").forEach((gallery) => {
        gsap.fromTo(
          gallery.querySelectorAll(":scope > .cs-frame"),
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: gallery, start: "top 85%", once: true },
          }
        );
      });
    },
    { scope: pageRef }
  );

  const words = name.trim().split(" ");
  const lead = words.slice(0, -1).join(" ");
  const tail = words[words.length - 1];

  return (
    <div className="case-study mw-case" ref={pageRef}>
      {/* ---------------------------------------------------------- hero */}
      <section className="mw-hero" ref={heroRef}>
        <div className="container mw-hero-inner">
          <div className="mw-hero-lead">
            <Copy delay={0.5}>
              <p className="sm cs-index">Featured Case Study</p>
            </Copy>

            <Copy delay={0.6}>
              <h1 className="cs-display mw-hero-title">
                {lead ? `${lead} ` : ""}
                <span className="cs-accent">{tail}</span>
              </h1>
            </Copy>
          </div>

          <div className="mw-hero-strip" aria-hidden="true">
            {HERO_FRAMES.map((src, i) => (
              <div className={`mw-tile mw-hero-tile--${i + 1}`} key={`${src}-${i}`}>
                {isVideo(src) ? (
                  <OptimizedVideo src={src} width={720} autoPlay muted loop playsInline eager />
                ) : (
                  <img src={optimizeImageUrl(src, 720)} alt="" decoding="async" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- brief */}
      <section className="mw-brief">
        <div className="container mw-brief-inner">
          <div className="mw-brief-lead">
            <Copy animateOnScroll={true}>
              <p className="sm cs-index">The Brief</p>
            </Copy>

            <Copy animateOnScroll={true}>
              <h2 className="cs-display mw-brief-title">
                {"Trust first, "}
                <span className="cs-accent">then the watch</span>
              </h2>
            </Copy>

            <Copy animateOnScroll={true}>
              <p className="cs-copy">{BRIEF}</p>
            </Copy>

            <div className="mw-meta">
              {META.map((item) => (
                <div className="mw-meta-item" key={item.label}>
                  <Copy animateOnScroll={true}>
                    <p className="sm cs-index">{item.label}</p>
                  </Copy>
                  <Copy animateOnScroll={true}>
                    <p className="mw-meta-value">{item.value}</p>
                  </Copy>
                </div>
              ))}
            </div>
          </div>

          {/* Every collection, numbered and frame-counted - including the
              ones still to come - and linked to its chapter. */}
          <ContentsIndex items={SERIES} unit="Series" />
        </div>
      </section>

      {/* ------------------------------------------------------ chapters */}
      <div className="mw-chapters">
        {CHAPTERS.map((chapter, i) => (
          <div key={chapter.name} className={chapterClass(chapter)}>
            <SeriesSection
              item={chapter}
              index={chapter.index}
              dark={chapter.dark}
              label="Series"
              onOpen={(index) => openViewer(i, index)}
            />
          </div>
        ))}
      </div>

      {/* ------------------------------------------------------- closing */}
      <section className="cs-closing">
        <div className="container cs-closing-inner">
          <Copy animateOnScroll={true}>
            <p className="sm cs-index">Next</p>
          </Copy>

          <Copy animateOnScroll={true}>
            <h2 className="cs-display cs-closing-title">
              {next ? next.name : "Your brand"}
            </h2>
          </Copy>

          <Button
            animateOnScroll={true}
            delay={0.25}
            href={next ? next.href : "/contact"}
          >
            {next ? "View the case study" : "Start your story"}
          </Button>
        </div>
      </section>

      <Footer />

      <Lightbox
        open={viewer.open}
        items={CHAPTERS[viewer.section]?.media ?? []}
        index={viewer.index}
        name={CHAPTERS[viewer.section]?.name ?? name}
        onClose={closeViewer}
        onStep={stepViewer}
      />
    </div>
  );
};

export default MyWatchMerchant;
