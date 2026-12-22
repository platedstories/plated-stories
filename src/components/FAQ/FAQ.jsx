"use client";
import "./FAQ.css";
import React, { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Copy from "@/components/Copy/Copy";
import { optimizeImageUrl, optimizeVideoUrl } from "@/lib/media-delivery";
import { isVideo } from "@/components/CaseStudy/media";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Every answer restates what the site already says elsewhere - the three
// services, the Mumbai base, monthly or project-based plans, the contact
// flow - so the FAQ never promises something the rest of the site doesn't.
const FAQS = [
  {
    q: "What services do you offer?",
    a: "Monthly and project-based Content Curation, Creative Direction, and Shooting & Editing. For brands looking for end-to-end support, we also assist with content planning, scheduling and social media management.",
  },
  {
    q: "Who do you work with?",
    a: "Anyone wanting to enhance their presence on Instagram through content. Our experience spans food & beverage, restaurants & hospitality, home bakers, fashion, jewellery, watches & accessories, interior design, lifestyle and consumer brands.",
  },
  {
    q: "What's your typical timeline?",
    a: "After shoot day, our team handles the complete editing and post-production process and delivers finalized content within 5–7 business days.",
  },
  {
    q: "What's your process like?",
    a: "We begin by understanding your brand’s identity, aesthetics, goals and requirements, then create a customized content deck with concepts, references and planned deliverables. Once approved, we schedule a dedicated shoot day to capture the month’s content, followed by editing and delivery within 5–7 business days.",
  },
  {
    q: "Where are you based?",
    a: "We're based in Mumbai, India, and we shoot on location, so the work is made in your kitchen, café or venue, where the story actually happens.",
  },
  {
    q: "What's your pricing structure?",
    a: "We work on monthly retainers or on a project basis, tailored to your brand’s goals and planned deliverables.",
  },
  {
    q: "How do we get started?",
    a: "Tell us about your brand on the contact page. We'll come back with a couple of questions and a time for a short call.",
  },
];

// What the framed box beside the answers cycles through: stills from the
// case studies that appear nowhere else on the homepage, with two landscape
// films mixed in. The films are 16:9, so
// they sit in the 16:10 frame with almost no crop. Reels load from the
// original file (`tr=orig-true`), as everywhere else on the site.
const IK = "https://ik.imagekit.io/platedstories/";
const MEDIA = [
  { src: `${IK}xcfvbmn.jpeg`, alt: "Scrambled paneer focaccia waffle" },
  { src: `${IK}yhrtg.jpeg`, alt: "A plated dish shot on orange" },
  { src: `${IK}Process%20&%20Result-compressed.mp4?tr=orig-true`, alt: "Vora interiors film" },
  { src: `${IK}dte.jpeg`, alt: "Peach spritz" },
  { src: `${IK}fgchvjb.jpeg`, alt: "Maharashtrian mezze" },
  { src: `${IK}6.%20Cost%20more%20than%20car-compressed.mp4?tr=orig-true`, alt: "My Watch Merchant film" },
  { src: `${IK}rsdgfh.jpeg`, alt: "Habibi bowl" },
  { src: `${IK}bwds.jpeg`, alt: "Noodles with cocktail-hour bites" },
];
const STILL_MS = 3500;
const VIDEO_MS = 6000;
const TIME_ZONE = "Asia/Kolkata";

const formatTime = (date) =>
  new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(date);

// The studio's local time, ticking. Rendered empty on the server so the
// first client paint doesn't disagree with the HTML.
function LocalTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => setTime(formatTime(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return <span suppressHydrationWarning>{time || "\u00a0"}</span>;
}

// The framed box: stacked layers crossfading on a timer - a still holds for
// STILL_MS, a film plays for VIDEO_MS. It only runs while on screen, only
// the current and next films are given a source (so eight files are not
// fetched up front), and with reduced motion it stays on the first frame.
function FaqMedia() {
  const boxRef = useRef(null);
  const videoRefs = useRef({});
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    if (!box || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(box);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setStill(motion.matches);
    return () => observer.disconnect();
  }, []);

  const current = MEDIA[index].src;
  const nextIndex = (index + 1) % MEDIA.length;

  useEffect(() => {
    if (!inView || still) return;
    const id = setTimeout(
      () => setIndex(nextIndex),
      isVideo(current) ? VIDEO_MS : STILL_MS
    );
    return () => clearTimeout(id);
  }, [inView, still, current, nextIndex]);

  // Only the film on show plays, from its start each time it comes round.
  useEffect(() => {
    Object.entries(videoRefs.current).forEach(([src, video]) => {
      if (!video) return;
      if (src === current && inView) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else if (!video.paused) {
        video.pause();
      }
    });
  }, [current, inView]);

  return (
    <div className="faq-media" ref={boxRef}>
      <div className="faq-media-stage">
        {MEDIA.map((item, i) => {
          const active = i === index;
          const className = `faq-media-layer${active ? " is-active" : ""}`;
          if (isVideo(item.src)) {
            const load = active || i === nextIndex;
            return (
              <video
                key={item.src}
                ref={(el) => {
                  videoRefs.current[item.src] = el;
                }}
                className={className}
                src={load ? optimizeVideoUrl(item.src, 1280) : undefined}
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={item.alt}
                aria-hidden={!active}
              />
            );
          }
          return (
            <img
              key={item.src}
              className={className}
              src={optimizeImageUrl(item.src, 900)}
              alt={active ? item.alt : ""}
              aria-hidden={!active}
              loading="lazy"
              decoding="async"
            />
          );
        })}

        {/* Where the cycle is: one tick per frame, the live one filling. */}
        <div className="faq-media-ticks" aria-hidden="true">
          {MEDIA.map((item, i) => (
            <span
              key={item.src}
              className={`faq-media-tick${i === index ? " is-active" : ""}${
                i < index ? " is-done" : ""
              }`}
              style={
                i === index
                  ? { "--tick-ms": `${isVideo(item.src) ? VIDEO_MS : STILL_MS}ms` }
                  : undefined
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const FAQ = () => {
  const sectionRef = useRef(null);
  const [open, setOpen] = useState(-1);
  const baseId = useId();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(sectionRef);
        const items = q(".faq-item");
        const media = q(".faq-aside")[0];

        gsap.set(items, { y: 60, opacity: 0 });
        gsap.set(media, { y: 60, opacity: 0 });

        gsap.to(items, {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.08,
          ease: "power4.out",
          scrollTrigger: {
            trigger: q(".faq-list")[0],
            start: "top 88%",
            once: true,
          },
        });

        gsap.to(media, {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: media,
            start: "top 88%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section className="faq" ref={sectionRef} aria-labelledby={`${baseId}-title`}>
      <div className="faq-head">
        <Copy animateOnScroll={true} delay={0.1}>
          <h2 className="faq-title" id={`${baseId}-title`}>
            Frequently asked
          </h2>
        </Copy>

        <div className="faq-intro">
          <Copy animateOnScroll={true} delay={0.25}>
            <p className="faq-sub">
              Straight answers to what brands ask us before their first shoot.
            </p>
          </Copy>
          <span className="faq-label">(FAQs)</span>
        </div>
      </div>

      <div className="faq-body">
        <aside className="faq-aside">
          <FaqMedia />

          <dl className="faq-facts">
            <div className="faq-fact">
              <dt>Local time</dt>
              <dd>
                <LocalTime />
              </dd>
            </div>
            <div className="faq-fact">
              <dt>Based in</dt>
              <dd>Mumbai, India</dd>
            </div>
            <div className="faq-fact">
              <dt>Instagram</dt>
              <dd>
                <a
                  href="https://www.instagram.com/platedstories"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @platedstories
                </a>
              </dd>
            </div>
          </dl>
        </aside>

        <ul className="faq-list">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            const btnId = `${baseId}-q${i}`;
            const panelId = `${baseId}-a${i}`;

            return (
              <li className={`faq-item${isOpen ? " is-open" : ""}`} key={item.q}>
                <h3 className="faq-q">
                  <button
                    type="button"
                    id={btnId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-icon" aria-hidden="true" />
                  </button>
                </h3>

                <div
                  className="faq-panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  aria-hidden={!isOpen}
                >
                  <div className="faq-panel-inner">
                    <p className="faq-a">{item.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default FAQ;
