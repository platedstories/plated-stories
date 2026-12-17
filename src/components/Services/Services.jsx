"use client";
import "./Services.css";
import { useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { optimizeImageUrl } from "@/lib/media-delivery";
import { useViewTransition } from "@/hooks/useViewTransition";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// The three services the contact form and contact page already offer, so a
// visitor picks from the same list they read here.
const SERVICES = [
  {
    title: "Content Curation",
    copy: "Monthly and project-based content plans built around your menu, your moments and what your audience actually stops to watch.",
    tags: ["Content strategy", "Monthly calendars", "Trend-adapted reels", "Carousel concepts"],
    images: [
      "https://ik.imagekit.io/platedstories/pair.jpeg",
      "https://ik.imagekit.io/platedstories/pair3.jpeg",
      "https://ik.imagekit.io/platedstories/pair5.jpeg",
    ],
  },
  {
    title: "Creative Direction",
    copy: "One clear visual voice for the brand, from the first idea and script to how every frame is lit, styled and plated.",
    tags: ["Ideation", "Scripting", "Food styling", "Brand messaging"],
    images: [
      "https://ik.imagekit.io/platedstories/ice.jpeg",
      "https://ik.imagekit.io/platedstories/ice2.jpeg",
      "https://ik.imagekit.io/platedstories/ice4.jpeg",
    ],
  },
  {
    title: "Shooting & Editing",
    copy: "Food and lifestyle stills and reels, shot on location and cut for the feed, delivered ready to post.",
    tags: ["Food photography", "Reels", "Founder-led stories", "Editing"],
    images: [
      "https://ik.imagekit.io/platedstories/garlicdosa.jpeg",
      "https://ik.imagekit.io/platedstories/masaladosa.jpeg",
      "https://ik.imagekit.io/platedstories/muldosa.jpeg",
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
        const head = q(".services-head")[0];

        // Each letter rises out of its mask, a beat apart.
        gsap
          .timeline({ scrollTrigger: { trigger: head, start: "top 80%", once: true } })
          .fromTo(
            q(".services-char"),
            { yPercent: 110 },
            { yPercent: 0, duration: 1.2, stagger: 0.045, ease: "expo.out" }
          )
          .fromTo(
            q(".services-count"),
            { y: 16, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out" },
            0.25
          );

        gsap.fromTo(
          q(".services-item, .services-cta"),
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: { trigger: q(".services-list")[0], start: "top 85%", once: true },
          }
        );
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
