"use client";
import "@/components/CaseStudy/CaseStudy.css";
import "./vora.css";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Footer from "@/components/Footer/Footer";
import Copy from "@/components/Copy/Copy";
import Button from "@/components/Button/Button";
import MediaFrame from "@/components/CaseStudy/MediaFrame";
import { voraSections } from "@/lib/vora-media";

gsap.registerPlugin(useGSAP);

// Body copy lives in plain string constants rather than inline JSX text:
// GSAP's SplitText rebuilds the text nodes it splits and trims each one's
// leading whitespace, so a sentence broken across `{expr}` boundaries loses
// the spaces around them. One text node, one string.
const META = [
  { label: "Client", value: "Vora" },
  { label: "Category", value: "Real Estate & Architecture" },
  { label: "Services", value: "Strategy, Production, Editing" },
];

const BRIEF = `A finished space only tells half the story. For Vora we filmed the build and the reveal as one piece - the process that shaped the room, then the result it became - so the work behind the design is as visible as the design itself.`;

// The study is a single film: it opens the page at full width instead of
// sitting in a chapter of one.
const FILM = voraSections[0].media[0];

const Vora = ({ name, next }) => {
  const pageRef = useRef(null);

  // The film rises in under the title, as the hero tiles do elsewhere.
  useGSAP(
    () => {
      gsap.from(".vr-film", {
        y: 60,
        opacity: 0,
        duration: 1.1,
        delay: 0.45,
        ease: "power3.out",
      });
    },
    { scope: pageRef }
  );

  const words = name.trim().split(" ");
  const lead = words.slice(0, -1).join(" ");
  const tail = words[words.length - 1];

  return (
    <div className="case-study vr-case" ref={pageRef}>
      {/* ---------------------------------------------------------- hero */}
      <section className="vr-hero">
        <div className="container vr-hero-inner">
          <div className="vr-hero-lead">
            <Copy delay={0.5}>
              <p className="sm cs-index">Featured Case Study</p>
            </Copy>

            <Copy delay={0.6}>
              <h1 className="cs-display vr-hero-title">
                {lead ? `${lead} ` : ""}
                <span className="cs-accent">{tail}</span>
              </h1>
            </Copy>
          </div>

          <div className="vr-film">
            <MediaFrame src={FILM} label={`${name} - Process & Result`} landscape />
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- brief */}
      <section className="vr-brief">
        <div className="container vr-brief-inner">
          <Copy animateOnScroll={true}>
            <p className="sm cs-index">The Brief</p>
          </Copy>

          <Copy animateOnScroll={true}>
            <h2 className="cs-display vr-brief-title">
              {"Process, then "}
              <span className="cs-accent">result</span>
            </h2>
          </Copy>

          <Copy animateOnScroll={true}>
            <p className="cs-copy">{BRIEF}</p>
          </Copy>

          <div className="vr-meta">
            {META.map((item) => (
              <div className="vr-meta-item" key={item.label}>
                <Copy animateOnScroll={true}>
                  <p className="sm cs-index">{item.label}</p>
                </Copy>
                <Copy animateOnScroll={true}>
                  <p className="vr-meta-value">{item.value}</p>
                </Copy>
              </div>
            ))}
          </div>
        </div>
      </section>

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
    </div>
  );
};

export default Vora;
