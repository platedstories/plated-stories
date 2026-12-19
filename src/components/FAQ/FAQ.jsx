"use client";
import "./FAQ.css";
import React, { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Copy from "@/components/Copy/Copy";
import { optimizeImageUrl } from "@/lib/media-delivery";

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

const IMAGE = "https://ik.imagekit.io/platedstories/masaladosa.jpeg";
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
          <div className="faq-media">
            <img
              src={optimizeImageUrl(IMAGE, 900)}
              alt="Masala dosa plated for a shoot"
              loading="lazy"
              decoding="async"
            />
          </div>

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
