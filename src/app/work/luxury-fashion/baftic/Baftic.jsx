"use client";
import "@/components/ProjectPage/ProjectPage.css";
import "@/components/CaseStudy/CaseStudy.css";
import "./baftic.css";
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
import { bafticSeries as SERIES } from "@/lib/baftic-media";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Body copy lives in plain string constants rather than inline JSX text:
// GSAP's SplitText rebuilds the text nodes it splits and trims each one's
// leading whitespace, so a sentence broken across `{expr}` boundaries loses
// the spaces around them. One text node, one string.
const META = [
  { label: "Client", value: "Baftic" },
  { label: "Category", value: "Luxury & Fashion" },
  { label: "Services", value: "Strategy, Production, Editing" },
];

const BRIEF = `Baftic sells watches people actually wear, and the feed needed to do what a good counter does - help someone find the one that fits. We built it around three formats: edits that sort the range by personality, launch reels that turn each arrival into an event, and close-ups that show what is worth looking at in a dial.`;

// Every reel in the study, in chapter order - what the showreel cycles.
const ALL_MEDIA = SERIES.flatMap((item) => item.media);

const Baftic = ({ name, next }) => {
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
      gsap.utils.toArray(".bf-split .cs-gallery").forEach((gallery) => {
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
    <div className="sample-project-page case-study bf-case" ref={pageRef}>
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
      <section className="bf-brief">
        <div className="container bf-brief-inner">
          <div className="bf-brief-lead">
            <Copy animateOnScroll={true}>
              <p className="sm cs-index">The Brief</p>
            </Copy>

            <Copy animateOnScroll={true}>
              <h2 className="cs-display bf-brief-title">
                {"Watches worth "}
                <span className="cs-accent">stopping for</span>
              </h2>
            </Copy>

            <Copy animateOnScroll={true}>
              <p className="cs-copy">{BRIEF}</p>
            </Copy>

            <div className="bf-meta">
              {META.map((item) => (
                <div className="bf-meta-item" key={item.label}>
                  <Copy animateOnScroll={true}>
                    <p className="sm cs-index">{item.label}</p>
                  </Copy>
                  <Copy animateOnScroll={true}>
                    <p className="bf-meta-value">{item.value}</p>
                  </Copy>
                </div>
              ))}
            </div>
          </div>

          <ContentsIndex items={SERIES} unit="Series" />
        </div>
      </section>

      {/* ------------------------------------------------------ chapters */}
      {/* Two vertical reels per chapter: the copy sits beside the pair,
          alternating sides, so each reel keeps its full 9:16 frame. */}
      <div className="bf-chapters">
        {series.map((item, i) => (
          <div
            key={item.name}
            className={`bf-split${i % 2 === 1 ? " bf-split--reverse" : ""}`}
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

export default Baftic;
