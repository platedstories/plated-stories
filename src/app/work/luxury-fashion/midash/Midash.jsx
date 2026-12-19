"use client";
import "@/components/ProjectPage/ProjectPage.css";
import "@/components/CaseStudy/CaseStudy.css";
import "./midash.css";
import { useCallback, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Footer from "@/components/Footer/Footer";
import Copy from "@/components/Copy/Copy";
import Button from "@/components/Button/Button";
import Showreel from "@/components/Showreel/Showreel";
import ContentsIndex from "@/components/CaseStudy/ContentsIndex";
import SeriesSection from "@/components/CaseStudy/SeriesSection";
import Lightbox from "@/components/CaseStudy/Lightbox";
import { midashSeries as SERIES } from "@/lib/midash-media";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Body copy lives in plain string constants rather than inline JSX text:
// GSAP's SplitText rebuilds the text nodes it splits and trims each one's
// leading whitespace, so a sentence broken across `{expr}` boundaries loses
// the spaces around them. One text node, one string.
const META = [
  { label: "Client", value: "Midash" },
  { label: "Category", value: "Luxury & Fashion" },
  { label: "Services", value: "Strategy, Production, Editing" },
];

const BRIEF = `Midash makes fine jewellery that is meant to be worn, not kept in a box - and on a feed a still of a ring on a pad says none of that. We shot every piece on the wrist, the neck and the hand, in motion, and let the light do the selling: warm studio gestures, an afternoon outdoors and a single spotlight in the dark.`;

// Every reel in the study, in chapter order - what the showreel cycles.
const ALL_MEDIA = SERIES.flatMap((item) => item.media);

const Midash = ({ name, next }) => {
  const pageRef = useRef(null);
  const [viewer, setViewer] = useState({ open: false, section: 0, index: 0 });

  const series = SERIES.filter((item) => item.media.length > 0);

  const openViewer = (section, index) =>
    setViewer({ open: true, section, index });

  const stepViewer = useCallback(
    (direction) => {
      setViewer((current) => {
        const items = series[current.section]?.media ?? [];
        if (!items.length) return current;
        return {
          ...current,
          index: (current.index + direction + items.length) % items.length,
        };
      });
    },
    [series]
  );

  const closeViewer = useCallback(
    () => setViewer((current) => ({ ...current, open: false })),
    []
  );

  // Reels rise as they cross the fold, the second a beat behind the first.
  useGSAP(
    () => {
      gsap.utils.toArray(".md-split .cs-gallery").forEach((gallery) => {
        gsap.fromTo(
          gallery.querySelectorAll(".cs-frame"),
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
    { scope: pageRef, dependencies: [series.length] }
  );

  return (
    <div className="sample-project-page case-study md-case" ref={pageRef}>
      {/* Kept exactly as the shared template renders it. */}
      <section className="project-header">
        <Copy delay={0.75}>
          <p className="lg">Featured Case Study</p>
          <h1>{name}</h1>
        </Copy>
      </section>

      {/* The homepage showcase, running this project's own reels. */}
      <Showreel media={ALL_MEDIA} label={name} />

      {/* --------------------------------------------------------- brief */}
      <section className="md-brief">
        <div className="container md-brief-inner">
          <div className="md-brief-lead">
            <Copy animateOnScroll={true}>
              <p className="sm cs-index">The Brief</p>
            </Copy>

            <Copy animateOnScroll={true}>
              <h2 className="cs-display md-brief-title">
                {"Made to be "}
                <span className="cs-accent">worn</span>
              </h2>
            </Copy>

            <Copy animateOnScroll={true}>
              <p className="cs-copy">{BRIEF}</p>
            </Copy>

            <div className="md-meta">
              {META.map((item) => (
                <div className="md-meta-item" key={item.label}>
                  <Copy animateOnScroll={true}>
                    <p className="sm cs-index">{item.label}</p>
                  </Copy>
                  <Copy animateOnScroll={true}>
                    <p className="md-meta-value">{item.value}</p>
                  </Copy>
                </div>
              ))}
            </div>
          </div>

          <ContentsIndex items={SERIES} unit="Series" />
        </div>
      </section>

      {/* ------------------------------------------------------ chapters */}
      {/* Vertical reels beside the copy, alternating sides, so each reel
          keeps its full 9:16 frame. A pair gets its own narrower column. */}
      <div className="md-chapters">
        {series.map((item, i) => (
          <div
            key={item.name}
            className={`md-split${item.media.length === 2 ? " md-split--pair" : ""}${
              i % 2 === 1 ? " md-split--reverse" : ""
            }`}
          >
            <SeriesSection
              item={item}
              index={i}
              dark={i % 2 === 1}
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
        items={series[viewer.section]?.media ?? []}
        index={viewer.index}
        name={series[viewer.section]?.name ?? name}
        onClose={closeViewer}
        onStep={stepViewer}
      />
    </div>
  );
};

export default Midash;
