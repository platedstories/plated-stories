"use client";
import "./Approach.css";
import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Copy from "@/components/Copy/Copy";
import { optimizeImageUrl } from "@/lib/media-delivery";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Four reasons to work with the studio. Each card fills one more dot than
// the last, so the row reads as a progression from 01 to 04.
const POINTS = [
  {
    lines: ["Custom content deck", "built for your brand"],
    image: "https://ik.imagekit.io/platedstories/pair.jpeg",
  },
  {
    lines: ["Dedicated shoot day", "for the entire month"],
    image: "https://ik.imagekit.io/platedstories/masaladosa.jpeg",
  },
  {
    lines: ["Complete editing in", "5–7 business days"],
    image: "https://ik.imagekit.io/platedstories/ice2.jpeg",
  },
  {
    lines: ["End-to-end planning", "& social management"],
    image: "https://ik.imagekit.io/platedstories/tadgola.jpeg",
  },
];

const Approach = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(sectionRef);
        const cards = q(".approach-card");
        const dots = q(".approach-dot.is-on");

        gsap.set(cards, { y: 80, opacity: 0 });
        gsap.set(dots, { scale: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: q(".approach-cards")[0],
            start: "top 88%",
            once: true,
          },
        });

        tl.to(cards, {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.1,
          ease: "power4.out",
        }).to(
          dots,
          {
            scale: 1,
            duration: 0.5,
            stagger: 0.05,
            ease: "back.out(3)",
          },
          0.35
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section className="approach" ref={sectionRef} aria-labelledby="approach-title">
      <div className="approach-head">
        <p className="approach-eyebrow">
          <span className="approach-eyebrow-icon" aria-hidden="true" />
          Why us
        </p>

        <div className="approach-intro">
          <p className="approach-brand">Plated Stories</p>

          <Copy animateOnScroll={true} delay={0.1}>
            <h2 className="approach-title" id="approach-title">
              How we craft stories <span>for F&amp;B and lifestyle brands.</span>
            </h2>
          </Copy>

          <Copy animateOnScroll={true} delay={0.3}>
            <p className="approach-sub">
              Simple, strategic and seamless — blending aesthetics,
              storytelling, strategy and brand growth from deck to delivery.
            </p>
          </Copy>
        </div>
      </div>

      <ol className="approach-cards">
        {POINTS.map((point, i) => (
          <li className="approach-card" key={point.lines.join(" ")}>
            <div className="approach-card-top">
              <span className="approach-dots" aria-hidden="true">
                {POINTS.map((_, d) => (
                  <span
                    key={d}
                    className={`approach-dot${d <= i ? " is-on" : ""}`}
                  />
                ))}
              </span>
              <span className="approach-num">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="approach-card-body">
              <span className="approach-thumb">
                <img
                  src={optimizeImageUrl(point.image, 200)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <p className="approach-text">
                <span className="approach-line">{point.lines[0]}</span>{" "}
                <span className="approach-line">{point.lines[1]}</span>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Approach;
