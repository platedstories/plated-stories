"use client";
import "./Services.css";
import { useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SCRUB } from "@/lib/scroll";
import { useGSAP } from "@gsap/react";
import { optimizeImageUrl } from "@/lib/media-delivery";
import { useViewTransition } from "@/hooks/useViewTransition";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// The three services the contact form and contact page already offer, so a
// visitor picks from the same list they read here.
const SERVICES = [
  {
    title: "Content Curation",
    copy: "Monthly and project-based content plans built around your brand identity, aesthetics and goals—with optional scheduling and social media management.",
    tags: ["Content strategy", "Monthly calendars", "Scheduling & SMM", "Carousel concepts"],
    images: [
      "https://ik.imagekit.io/platedstories/vfwd.jpeg",
      "https://ik.imagekit.io/platedstories/poklu.jpeg",
      "https://ik.imagekit.io/platedstories/afds.jpeg",
    ],
  },
  {
    title: "Creative Direction",
    copy: "A customized content deck with concepts, references and planned deliverables—uniting aesthetics, storytelling and strategy before shoot day.",
    tags: ["Content decks", "Ideation & scripting", "Food & brand styling", "Visual identity"],
    images: [
      "https://ik.imagekit.io/platedstories/xgfcv.jpeg",
      "https://ik.imagekit.io/platedstories/dcbhj.jpeg",
      "https://ik.imagekit.io/platedstories/fdxgcvg.jpeg",
    ],
  },
  {
    title: "Shooting & Editing",
    copy: "Dedicated shoot days and complete post-production for F&B and lifestyle brands, delivering finalized content within 5–7 business days.",
    tags: ["Food & lifestyle", "Trend-adapted reels", "Founder-led stories", "Editing & delivery"],
    images: [
      "https://ik.imagekit.io/platedstories/svdhbj.jpeg",
      "https://ik.imagekit.io/platedstories/hbjfsd.jpeg",
      "https://ik.imagekit.io/platedstories/onidosa.jpeg",
    ],
  },
];

const TITLE = "Services.";
const pad3 = (n) => String(n).padStart(3, "0");

export default function Services() {
  const sectionRef = useRef(null);
  const uid = useId();
  const { navigateWithTransition } = useViewTransition();
  // The first service starts open, so the section shows what a row holds.
  const [openIndex, setOpenIndex] = useState(0);

  useGSAP(
    () => {
      const q = gsap.utils.selector(sectionRef);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const card = q(".services-card")[0];
        const head = q(".services-head")[0];
        const countEl = q(".services-count")[0];

        // 1. The card opens out of a narrower, rounder window as it scrolls
        //    in, tied to the scrollbar so it eases open under the visitor.
        gsap.fromTo(
          card,
          { clipPath: "inset(7% 5% 0% 5% round 3rem)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0rem)",
            ease: "none",
            scrollTrigger: { trigger: card, start: "top bottom", end: "top 35%", scrub: SCRUB },
          }
        );

        // 2. The title surfaces out of a soft focus, once, as it comes into
        //    view. Each letter starts transparent, blurred and a touch low,
        //    then sharpens and settles in place, left to right, on a long
        //    expo ease so the word develops like a print rather than moves.
        //    The count fades in and ticks 0 -> 3 as the last letters land.
        const counter = { v: 0 };
        countEl.textContent = "(0)";

        gsap
          .timeline({
            scrollTrigger: { trigger: head, start: "top 80%", once: true },
          })
          .fromTo(
            q(".services-char-mask"),
            {
              autoAlpha: 0,
              yPercent: 18,
              filter: "blur(18px)",
              willChange: "transform, opacity, filter",
            },
            {
              autoAlpha: 1,
              yPercent: 0,
              filter: "blur(0px)",
              duration: 1.8,
              stagger: { each: 0.07, ease: "power1.in" },
              ease: "expo.out",
              clearProps: "transform,filter,willChange",
            }
          )
          .fromTo(
            countEl,
            { autoAlpha: 0, filter: "blur(8px)" },
            {
              autoAlpha: 1,
              filter: "blur(0px)",
              duration: 1.2,
              ease: "power2.out",
              clearProps: "filter",
            },
            0.6
          )
          .to(
            counter,
            {
              v: SERVICES.length,
              duration: 0.9,
              ease: "power2.out",
              onUpdate: () => {
                countEl.textContent = `(${Math.round(counter.v)})`;
              },
            },
            0.6
          );

        // 3. Each row's rule draws in from the left, then its contents
        //    follow: index, title block, categories, and the toggle spins in.
        const rows = q(".services-item");
        const list = gsap.timeline({
          scrollTrigger: { trigger: q(".services-list")[0], start: "top 85%", once: true },
        });

        rows.forEach((item, i) => {
          const at = i * 0.14;
          const row = item.querySelector(".services-row");
          const content = item.querySelectorAll(".services-index, .services-main, .services-cats");

          list
            .fromTo(
              row,
              { "--sv-draw": 0 },
              { "--sv-draw": 1, duration: 1.2, ease: "expo.inOut" },
              at
            )
            .fromTo(
              content,
              { y: 28, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.9,
                stagger: 0.06,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
              },
              at + 0.25
            )
            .fromTo(
              item.querySelector(".services-toggle"),
              // Its hover transition on transform would drag the tween.
              { scale: 0, rotate: -180, transition: "none" },
              {
                scale: 1,
                rotate: 0,
                transition: "none",
                duration: 1,
                ease: "back.out(1.6)",
                clearProps: "transform,transition",
              },
              at + 0.35
            );
        });

        list.fromTo(
          q(".services-cta"),
          { y: 30, autoAlpha: 0, scale: 0.9, transition: "none" },
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            transition: "none",
            duration: 1,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility,transition",
          },
          rows.length * 0.14 + 0.4
        );

        return () => {
          countEl.textContent = `(${SERVICES.length})`;
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section className="services" ref={sectionRef} aria-labelledby={`${uid}-title`}>
      <div className="services-card">
        {/* Film grain that shifts a few times a second: the jitter. */}
        <span className="services-grain" aria-hidden="true" />

        <div className="services-head">
          <h2 className="services-title" id={`${uid}-title`}>
            <span className="services-sr">Services</span>
            <span className="services-title-word" aria-hidden="true">
              {[...TITLE].map((char, i) => (
                <span className="services-char-mask" key={i}>
                  <span className="services-char">{char}</span>
                </span>
              ))}
            </span>
            <span className="services-count" aria-hidden="true">
              ({SERVICES.length})
            </span>
          </h2>
        </div>

        <ol className="services-list">
          {SERVICES.map((service, i) => {
            const isOpen = openIndex === i;
            const panelId = `${uid}-panel-${i}`;

            return (
              <li className={`services-item${isOpen ? " is-open" : ""}`} key={service.title}>
                <span className="services-index" aria-hidden="true">
                  ({pad3(i + 1)})
                </span>

                <div className="services-row">
                  <div className="services-main">
                    <div className="services-thumb" aria-hidden="true">
                      {service.images.map((src) => (
                        <span className="services-thumb-tile" key={src}>
                          <img src={optimizeImageUrl(src, 384)} alt="" loading="lazy" decoding="async" />
                        </span>
                      ))}
                    </div>

                    <div className="services-text">
                      <h3 className="services-name">
                        {/* Stretched over the whole row, so the row is the target. */}
                        <button
                          type="button"
                          className="services-trigger"
                          aria-expanded={isOpen}
                          aria-controls={`${panelId} ${panelId}-tags`}
                          onClick={() => setOpenIndex(isOpen ? -1 : i)}
                        >
                          {service.title}
                        </button>
                      </h3>

                      <div className="services-collapse" id={panelId} aria-hidden={!isOpen}>
                        <div className="services-collapse-inner">
                          <p className="services-desc">{service.copy}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    className="services-collapse services-cats-wrap"
                    id={`${panelId}-tags`}
                    aria-hidden={!isOpen}
                  >
                    <div className="services-collapse-inner">
                      <div className="services-cats">
                        <p className="services-cats-label">Categories</p>
                        <ul className="services-tags">
                          {service.tags.map((tag) => (
                            <li className="services-tag" key={tag}>
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <span className="services-toggle" aria-hidden="true" />
                </div>
              </li>
            );
          })}
        </ol>

        <a
          href="/contact"
          className="services-cta"
          onClick={(e) => {
            e.preventDefault();
            navigateWithTransition("/contact");
          }}
        >
          <span className="services-cta-label">
            <span className="services-cta-text" data-label="Get started">
              Get started
            </span>
          </span>
        </a>
      </div>
    </section>
  );
}
