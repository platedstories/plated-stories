"use client";
import "@/components/CaseStudy/CaseStudy.css";
import "./maison-faux.css";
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
import { maisonFauxSections } from "@/lib/maison-faux-media";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Body copy lives in plain string constants rather than inline JSX text:
// GSAP's SplitText rebuilds the text nodes it splits and trims each one's
// leading whitespace, so a sentence broken across `{expr}` boundaries loses
// the spaces around them. One text node, one string.
const META = [
  { label: "Client", value: "Maison Faux" },
  { label: "Category", value: "Food & Beverages" },
  { label: "Services", value: "Strategy, Production, Editing" },
];

// The place itself, in four lines - what a first-time visitor would ask
// before they walk in.
const FACTS = [
  { label: "Kitchen", value: "Fresh serve, experimental fast food" },
  { label: "Signatures", value: "Artisanal burgers, caviar fries, cookie desserts" },
  { label: "Location", value: "Marble Arch, Lokhandwala, Andheri West, Mumbai" },
  { label: "Instagram", value: "@maisonfauxrestaurants" },
];

const BRIEF = `Maison Faux serves fast food the slow way - artisanal burgers, caviar fries and cookie desserts out of a small kitchen in Lokhandwala. We shot it in three parts: the plates up close, the kitchen that makes them, and the room in its own words - so the feed sells the craving and the place in the same scroll.`;

// Three parts, each rendered as its own chapter: label, title, copy, then
// the media.
const SECTIONS = maisonFauxSections;

// The opening strip: every reel once, one per part first, so the hero
// previews the whole study rather than just its first chapter.
const HERO_FRAMES = [
  ...SECTIONS.flatMap((item) => item.media.slice(0, 1)),
  ...SECTIONS.flatMap((item) => item.media.slice(1)),
].slice(0, 5);

const MaisonFaux = ({ name, next }) => {
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const [viewer, setViewer] = useState({ open: false, section: 0, index: 0 });

  const sections = SECTIONS.filter((item) => item.media.length > 0);

  const openViewer = (section, index) =>
    setViewer({ open: true, section, index });

  const stepViewer = useCallback(
    (direction) => {
      setViewer((current) => {
        const items = sections[current.section]?.media ?? [];
        if (!items.length) return current;
        return {
          ...current,
          index: (current.index + direction + items.length) % items.length,
        };
      });
    },
    [sections]
  );

  const closeViewer = useCallback(
    () => setViewer((current) => ({ ...current, open: false })),
    []
  );

  // The hero strip: tiles rise on load, drift as the hero scrolls away, and
  // lean a little towards the cursor so the row has some give to it.
  useGSAP(
    () => {
      const hero = heroRef.current;
      const tiles = gsap.utils.toArray(".mf-hero-strip .mf-tile");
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

  // Frames in each chapter rise as they cross the fold.
  useGSAP(
    () => {
      gsap.utils.toArray(".cs-gallery > .cs-frame").forEach((frame) => {
        gsap.fromTo(
          frame,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: frame, start: "top 88%", once: true },
          }
        );
      });
    },
    { scope: pageRef, dependencies: [sections.length] }
  );

  const words = name.trim().split(" ");
  const lead = words.slice(0, -1).join(" ");
  const tail = words[words.length - 1];

  return (
    <div className="case-study mf-case" ref={pageRef}>
      {/* ---------------------------------------------------------- hero */}
      <section className="mf-hero" ref={heroRef}>
        <div className="container mf-hero-inner">
          <div className="mf-hero-lead">
            <Copy delay={0.5}>
              <p className="sm cs-index">Featured Case Study</p>
            </Copy>

            <Copy delay={0.6}>
              <h1 className="cs-display mf-hero-title">
                {lead ? `${lead} ` : ""}
                <span className="cs-accent">{tail}</span>
              </h1>
            </Copy>
          </div>

          {/* Every reel once, laid out as an opening strip, so the hero
              previews the whole study. */}
          <div className="mf-hero-strip" aria-hidden="true">
            {HERO_FRAMES.map((src, i) => (
              <div className={`mf-tile mf-hero-tile--${i + 1}`} key={`${src}-${i}`}>
                {isVideo(src) ? (
                  <OptimizedVideo src={src} width={720} autoPlay muted loop playsInline eager />
                ) : (
                  <img src={optimizeImageUrl(src, 720)} alt="" decoding="async" />
                )}
              </div>
            ))}
          </div>

          <div className="mf-hero-meta">
            {META.map((item) => (
              <div className="mf-meta-item" key={item.label}>
                <Copy delay={0.75}>
                  <p className="sm cs-index">{item.label}</p>
                </Copy>
                <Copy delay={0.8}>
                  <p className="mf-meta-value">{item.value}</p>
                </Copy>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- brief */}
      <section className="mf-brief">
        <div className="container">
          <div className="mf-brief-inner">
            <div className="mf-brief-lead">
              <Copy animateOnScroll={true}>
                <p className="sm cs-index">The Brief</p>
              </Copy>

              <Copy animateOnScroll={true}>
                <h2 className="cs-display mf-brief-title">
                  {"Fast food, made "}
                  <span className="cs-accent">slow</span>
                </h2>
              </Copy>

              <Copy animateOnScroll={true}>
                <p className="cs-copy">{BRIEF}</p>
              </Copy>
            </div>

            <ContentsIndex items={SECTIONS} unit="Parts" />
          </div>

          {/* The place at a glance, ruled off under the brief. */}
          <div className="mf-facts">
            {FACTS.map((item) => (
              <div className="mf-fact" key={item.label}>
                <Copy animateOnScroll={true}>
                  <p className="sm cs-index">{item.label}</p>
                </Copy>
                <Copy animateOnScroll={true}>
                  <p className="mf-fact-value">{item.value}</p>
                </Copy>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ chapters */}
      {/* A "split" part has too few reels to fill a row, so its copy sits
          beside them instead of above - see .mf-split in the stylesheet. */}
      <div className="mf-sections">
        {sections.map((item, i) => (
          <div
            key={item.name}
            className={
              item.layout === "split"
                ? `mf-split mf-split--${item.media.length === 1 ? "solo" : "pair"}${
                    item.reverse ? " mf-split--reverse" : ""
                  }`
                : undefined
            }
          >
            <SeriesSection
              item={item}
              index={i}
              dark={i % 2 === 1}
              label="Part"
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
        items={sections[viewer.section]?.media ?? []}
        index={viewer.index}
        name={sections[viewer.section]?.name ?? name}
        onClose={closeViewer}
        onStep={stepViewer}
      />
    </div>
  );
};

export default MaisonFaux;
