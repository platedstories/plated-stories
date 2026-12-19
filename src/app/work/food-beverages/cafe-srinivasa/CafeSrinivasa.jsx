"use client";
import "@/components/ProjectPage/ProjectPage.css";
import "@/components/CaseStudy/CaseStudy.css";
import "./cafe-srinivasa.css";
import { useCallback, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Footer from "@/components/Footer/Footer";
import Copy from "@/components/Copy/Copy";
import Button from "@/components/Button/Button";
import ContentsIndex from "@/components/CaseStudy/ContentsIndex";
import SeriesSection from "@/components/CaseStudy/SeriesSection";
import Lightbox from "@/components/CaseStudy/Lightbox";
import { optimizeImageUrl } from "@/lib/media-delivery";
import CsShowreel from "./CsShowreel";
import { cafeSrinivasaSeries as SERIES } from "@/lib/cafe-srinivasa-media";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Body copy lives in plain string constants rather than inline JSX text:
// GSAP's SplitText rebuilds the text nodes it splits and trims each one's
// leading whitespace, so a sentence broken across `{expr}` boundaries loses
// the spaces around them. One text node, one string.
const META = [
  { label: "Client", value: "Cafe Srinivasa" },
  { label: "Category", value: "Food & Beverages" },
  { label: "Duration", value: "9 Months" },
  { label: "Services", value: "Ideation, Production, Editing, Strategy" },
];

const BRIEF_COPY =
  "When Cafe Srinivasa partnered with Plated Stories, the brand had around 3,000 Instagram followers but lacked a strong digital identity. While the food experience was exceptional, its social media presence failed to reflect the quality, story and authenticity behind the brand. As a result, the cafe struggled to reach new audiences and build a loyal online community.";

const STORY_BLOCKS = [
  {
    index: "01",
    label: "Problem",
    paragraphs: [BRIEF_COPY],
  },
  {
    index: "02",
    label: "Approach",
    paragraphs: [
      "We focused on creating a content ecosystem that balanced storytelling, entertainment and food appeal. Rather than relying solely on aesthetic food content, we developed relatable and shareable content that aligned with trends while staying true to the brand’s identity.",
      "A key part of the strategy was introducing founder-led storytelling. By featuring Mr. Naman in the content, we highlighted the stories behind the dishes, the philosophy of the cafe and the passion driving the brand. Combined with consistent posting, creative experimentation and audience-driven refinements this helped shape a distinctive online presence.",
    ],
  },
  {
    index: "03",
    label: "Solution",
    paragraphs: [
      "Over nine months, Plated Stories managed the entire creative process from ideation and scripting to production, editing and strategy.",
    ],
    bullets: [
      "High-quality food and lifestyle visuals",
      "Founder-led storytelling",
      "Relatable, trend-adapted reels",
      "Creative carousel concepts",
      "Consistent brand messaging and visual identity",
    ],
    closing:
      "This transformed Cafe Srinivasa’s Instagram from a food page into a thriving content-driven community.",
  },
  {
    index: "04",
    label: "Outcome",
    bullets: [
      "Grew Instagram from 3,000 to 10,000+ followers",
      "Built a highly engaged and loyal online community",
      "Strengthened brand recognition and recall",
      "Increased awareness of signature dishes and brand stories",
    ],
  },
];

const REEL_SUMMARY_STATS = [
  { label: "Views", value: "349,288" },
  { label: "Accounts reached", value: "213,838" },
  { label: "Avg. watch time", value: "16s" },
  { label: "Follows", value: "592" },
];

const REEL_ENGAGEMENT_STATS = [
  { label: "Likes", value: "6.8K" },
  { label: "Shares", value: "6.5K" },
  { label: "Saves", value: "2.2K" },
  { label: "Comments", value: "42" },
  { label: "Reposts", value: "39" },
];

const STANDOUT_COPY =
  "One standout campaign featured the launch of the Mulbagal Dosa, with Mr. Naman sharing its story while visually appealing footage showcased the preparation process. The reel gained exceptional traction and played a key role in making the dish one of the cafe’s best-selling offerings.";

const CASE_STUDY_SUMMARY =
  "Cafe Srinivasa’s growth showcases the impact of strategic storytelling and consistent, high-quality content. By combining founder-led narratives, audience relatability and creative experimentation, Plated Stories helped transform the cafe’s digital presence into a powerful tool for community building, brand awareness and business growth.";

const CLIENT_QUOTE =
  "Working with Plated Stories has been a fantastic experience. The quality of content, ideas and execution is top notch. Working with their team is extremely fun and highly collaborative!";

// Every frame in the case study, in series order - what the showreel cycles.
const ALL_MEDIA = SERIES.flatMap((item) => item.media);

const CafeSrinivasa = ({ name, next }) => {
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

  // Frames in a grid chapter rise as they cross the fold. A marquee is
  // already moving, so it is left alone - animating a tile inside an
  // animating track only fights it.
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
    { scope: pageRef, dependencies: [series.length] }
  );

  return (
    <div className="sample-project-page case-study cs-case" ref={pageRef}>
      {/* Kept exactly as the shared template renders it. */}
      <section className="project-header">
        <Copy delay={0.75}>
          <p className="lg">Featured Case Study</p>
          <h1>{name}</h1>
        </Copy>
      </section>

      {/* The homepage showcase, including its animated title and expanding
          frame, running this project's own stills and reels. */}
      <CsShowreel media={ALL_MEDIA} label={name} />

      {/* --------------------------------------------------------- brief */}
      <section className="cs-brief">
        <div className="container cs-brief-inner">
          <div className="cs-brief-lead">
            <Copy animateOnScroll={true}>
              <p className="sm cs-index">The Brief</p>
            </Copy>

            <Copy animateOnScroll={true}>
              <h2 className="cs-display cs-brief-title">
                {"A kitchen worth "}
                <span className="cs-accent">looking at</span>
              </h2>
            </Copy>

            <Copy animateOnScroll={true}>
              <p className="cs-copy">{BRIEF_COPY}</p>
            </Copy>

            <div className="cs-meta">
              {META.map((item) => (
                <div className="cs-meta-item" key={item.label}>
                  <Copy animateOnScroll={true}>
                    <p className="sm cs-index">{item.label}</p>
                  </Copy>
                  <Copy animateOnScroll={true}>
                    <p className="cs-meta-value">{item.value}</p>
                  </Copy>
                </div>
              ))}
            </div>
          </div>

          {/* The same contents card Cafe Toh carries: every series, numbered,
              frame-counted and linked to its chapter. */}
          <ContentsIndex items={SERIES} unit="Series" />
        </div>
      </section>

      {/* ------------------------------------------------------- narrative */}
      <section className="cs-story">
        <div className="container cs-story-grid">
          {STORY_BLOCKS.map((block) => (
            <article className="cs-story-block" key={block.label}>
              <div className="cs-story-head">
                <span className="sm cs-story-no">{block.index}</span>
                <p className="sm cs-index">{block.label}</p>
              </div>

              {block.paragraphs?.map((paragraph, pIndex) => (
                <Copy animateOnScroll={true} key={pIndex}>
                  <p className="cs-copy">{paragraph}</p>
                </Copy>
              ))}

              {block.bullets ? (
                <ul className="cs-story-list">
                  {block.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}

              {block.closing ? (
                <Copy animateOnScroll={true}>
                  <p className="cs-copy">{block.closing}</p>
                </Copy>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      {/* ----------------------------------------------- standout campaign */}
      <section className="cs-campaign" aria-labelledby="cs-campaign-title">
        <div className="container cs-campaign-inner">
          <div className="cs-campaign-content">
            <Copy animateOnScroll={true}>
              <p className="sm cs-index">Standout Campaign</p>
            </Copy>

            <Copy animateOnScroll={true}>
              <h2 className="cs-display cs-campaign-title" id="cs-campaign-title">
                Mulbagal Dosa
              </h2>
            </Copy>

            <Copy animateOnScroll={true}>
              <p className="cs-copy">{STANDOUT_COPY}</p>
            </Copy>

            <div className="cs-stats-primary">
              {REEL_SUMMARY_STATS.map((stat) => (
                <div className="cs-stat-card" key={stat.label}>
                  <p className="sm cs-stat-label">{stat.label}</p>
                  <p className="cs-stat-value">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="cs-stats-secondary">
              {REEL_ENGAGEMENT_STATS.map((stat) => (
                <div className="cs-mini-stat" key={stat.label}>
                  <p className="sm cs-stat-label">{stat.label}</p>
                  <p className="cs-mini-stat-value">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="cs-links">
              <a
                className="cs-ext-link"
                href="https://www.instagram.com/cafesrinivasa"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Cafe Srinivasa on Instagram</span>
                <span aria-hidden="true">&#8599;</span>
              </a>
              <a
                className="cs-ext-link"
                href="https://www.instagram.com/reel/DRzQ5YJjI10/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Watch the Mulbagal Reel</span>
                <span aria-hidden="true">&#8599;</span>
              </a>
            </div>
          </div>

          <figure className="cs-insight-shot">
            <div className="cs-insight-frame">
              <img
                src={optimizeImageUrl(
                  "/work/cafe-srinivasa-mulbagal-insights.jpg",
                  828
                )}
                alt="Instagram Reel Insights for Cafe Srinivasa's Mulbagal Dosa reel showing 349,288 views, 213,838 accounts reached, 16s average watch time, and 592 follows"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="sm cs-insight-caption">
              Instagram Reel Insights &middot; Mulbagal Dosa
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ------------------------------------------------- summary + quote */}
      <section className="cs-summary">
        <div className="container cs-summary-inner">
          <div className="cs-summary-col">
            <Copy animateOnScroll={true}>
              <p className="sm cs-index">Case Study</p>
            </Copy>
            <Copy animateOnScroll={true}>
              <p className="cs-copy">{CASE_STUDY_SUMMARY}</p>
            </Copy>
          </div>

          <blockquote className="cs-quote-block">
            <p className="sm cs-index">Client Word</p>
            <Copy animateOnScroll={true}>
              <p className="cs-quote-text">{CLIENT_QUOTE}</p>
            </Copy>
            <footer className="cs-quote-author">
              <p className="cap">Naman Jain</p>
              <p className="sm cs-quote-role">Founder &middot; Cafe Srinivasa</p>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* ------------------------------------------------------ chapters */}
      <div className="cs-chapters">
        {series.map((item, i) => (
          <SeriesSection
            key={item.name}
            item={item}
            index={i}
            dark={i % 2 === 1}
            label="Series"
            onOpen={(index) => openViewer(i, index)}
          />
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

export default CafeSrinivasa;
