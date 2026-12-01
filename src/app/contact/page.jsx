"use client";
import "./contact.css";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Copy from "@/components/Copy/Copy";
import OptimizedVideo from "@/components/OptimizedVideo/OptimizedVideo";
import { maisonFauxSections } from "@/lib/maison-faux-media";
import ContactForm from "./ContactForm";

gsap.registerPlugin(useGSAP);

const EMAIL = "hi@platedstories.com";

const LEAD = `Tell us about your brand and what you want people to feel when they see it. We'll come back with a couple of questions and a time for a short call.`;

// The studio's details, ruled off under the intro - the same label-over-value
// pairing the case-study pages use for Client / Category / Services.
const DETAILS = [
  { label: "Services", value: "Content Curation, Creative Direction, Shooting & Editing" },
  { label: "Base", value: "Mumbai, India" },
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { label: "Instagram", value: "@platedstories", href: "https://www.instagram.com/platedstories" },
];

// A reel from the work beside the form - the page shows the craft rather
// than describing it.
const REEL = maisonFauxSections[0].media[0];

const Page = () => {
  const pageRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".contact-card, .contact-reel", {
        y: 60,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        delay: 0.6,
        ease: "power3.out",
      });
    },
    { scope: pageRef }
  );

  return (
    <section className="contact" ref={pageRef}>
      <div className="container contact-inner">
        {/* ------------------------------------------------------ intro */}
        <div className="contact-intro">
          <Copy delay={0.5}>
            <p className="sm contact-eyebrow">Contact</p>
          </Copy>

          <Copy delay={0.6}>
            <h1 className="contact-title">
              {"Let's craft a story people can "}
              <span className="contact-accent">taste</span>
            </h1>
          </Copy>

          <Copy delay={0.75}>
            <p className="contact-lead">{LEAD}</p>
          </Copy>

          <div className="contact-details">
            {DETAILS.map((item) => (
              <div className="contact-detail" key={item.label}>
                <p className="sm">{item.label}</p>
                {item.href ? (
                  <a
                    className="contact-detail-value"
                    href={item.href}
                    {...(item.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="contact-detail-value">{item.value}</p>
                )}
              </div>
            ))}
          </div>

          <div className="contact-reel" aria-hidden="true">
            <OptimizedVideo
              src={REEL}
              width={960}
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
        </div>

        {/* ------------------------------------------------------- form */}
        <div className="contact-card">
          <ContactForm />
        </div>
      </div>

      {/* ----------------------------------------------------- footer */}
      <div className="contact-footer">
        <div className="container">
          <p className="sm">Crafted with Care</p>

          <div className="contact-socials">
            <a
              className="sm"
              href="https://www.instagram.com/platedstories"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a className="sm" href={`mailto:${EMAIL}`}>
              Email
            </a>
          </div>

          <p className="sm">&copy; Plated Stories</p>
        </div>
      </div>
    </section>
  );
};

export default Page;
