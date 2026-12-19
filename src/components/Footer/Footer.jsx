"use client";
import "./Footer.css";
import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useViewTransition } from "@/hooks/useViewTransition";
import { optimizeImageUrl } from "@/lib/media-delivery";
import Copy from "../Copy/Copy";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const NAV = [
  { label: "Home", route: "/" },
  { label: "About Us", route: "/about" },
  { label: "Projects", route: "/work" },
  { label: "Contact", route: "/contact" },
];

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/platedstories" },
  { label: "Email", href: "mailto:hi@platedstories.com" },
];

const WORDMARK = "Plated Stories";

// Hover text-roll shared with the hero: a duplicate waits below the label and
// swaps in on hover.
const Roll = ({ children }) => (
  <span className="footer-roll">
    <span>{children}</span>
    <span aria-hidden="true">{children}</span>
  </span>
);

const Footer = () => {
  const footerRef = useRef(null);
  const wordmarkRef = useRef(null);
  const { navigateWithTransition } = useViewTransition();
  const year = new Date().getFullYear();

  const goTo = (route) => (e) => {
    e.preventDefault();
    if (window.location.pathname === route) return;
    navigateWithTransition(route);
  };

  // The wordmark's width is fitted in CSS (Footer.css, container units), so
  // there is no measuring here to go stale.
  useGSAP(
    () => {
      const mark = wordmarkRef.current;
      if (!mark) return;

      // Letters rise out of the mask as the footer scrolls in.
      const chars = mark.querySelectorAll(".footer-wordmark-char");
      // Far enough down to clear the mask's bottom padding before the rise.
      // `y: 0` clears any pixel offset a previous run left inline (React
      // StrictMode and hot reloads run this twice): GSAP parses that leftover
      // as `y`, and since the tween only zeroes yPercent the letters stayed
      // parked below the mask and the wordmark never appeared.
      gsap.set(chars, { y: 0, yPercent: 140 });
      gsap.to(chars, {
        yPercent: 0,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.04,
        scrollTrigger: { trigger: mark, start: "top 95%", once: true },
      });
    },
    { scope: footerRef }
  );

  return (
    <footer className="site-footer" ref={footerRef}>
      <div className="footer-grain" aria-hidden="true" />
      <div className="footer-inner">
        <div className="footer-grid">
          <span className="footer-cross footer-cross--tl" aria-hidden="true" />
          <span className="footer-cross footer-cross--tr" aria-hidden="true" />
          <span className="footer-cross footer-cross--bl" aria-hidden="true" />
          <span className="footer-cross footer-cross--br" aria-hidden="true" />

          {/* 1 - Brand */}
          <div className="footer-col footer-brand">
            <div className="footer-brand-top">
              <a href="/" className="footer-logo" onClick={goTo("/")}>
                <span className="footer-logo-frame">
                  <img
                    src={optimizeImageUrl("/logo.png", 320)}
                    alt="Plated Stories"
                    loading="lazy"
                    decoding="async"
                  />
                </span>
              </a>
              <Copy animateOnScroll={true} delay={0.1}>
                <p className="footer-statement">
                  <span className="footer-muted">
                    Visual content for restaurants, caf&eacute;s and lifestyle
                    brands, built on
                  </span>{" "}
                  strategy, craft and storytelling.
                </p>
              </Copy>
            </div>

            <a
              href="/contact"
              className="footer-row footer-row--cta"
              onClick={goTo("/contact")}
            >
              <Roll>Start a project</Roll>
              <span className="footer-arrow" aria-hidden="true">
                &rarr;
              </span>
            </a>
          </div>

          {/* 2 - Navigation. A div with role="navigation", not a nav
              element: Menu.css styles every bare `nav` as the fixed site
              header, which would pin this column to the top of the screen. */}
          <div
            className="footer-col footer-nav"
            role="navigation"
            aria-label="Footer"
          >
            {NAV.map((item) => (
              <a
                key={item.route}
                href={item.route}
                className="footer-row"
                onClick={goTo(item.route)}
              >
                <Roll>{item.label}</Roll>
                <span className="footer-arrow" aria-hidden="true">
                  &rarr;
                </span>
              </a>
            ))}
          </div>

          {/* 3 - Follow */}
          <div className="footer-col footer-follow">
            <p className="footer-label">Follow on</p>
            <ul>
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="footer-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Roll>{social.label}</Roll>
                  </a>
                </li>
              ))}
            </ul>

            <p className="footer-label footer-label--spaced">Base</p>
            <p className="footer-link footer-link--static">Mumbai, India</p>
          </div>

          {/* 4 - Statement + credits */}
          <div className="footer-col footer-meta">
            <Copy animateOnScroll={true} delay={0.2}>
              <p className="footer-tagline">
                We craft stories that people can taste.
              </p>
            </Copy>

            <div className="footer-credits">
              <p className="footer-label">
                Developed by{" "}
                <a
                  className="footer-credits-name footer-credits-link"
                  href="https://www.instagram.com/intrfaze.lab/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Intrfaze
                </a>
              </p>
              <p className="footer-label">
                &copy; {year}{" "}
                <span className="footer-credits-name">Plated Stories</span>
              </p>
            </div>
          </div>
        </div>

        <div className="footer-wordmark" ref={wordmarkRef} aria-hidden="true">
          <span className="footer-wordmark-text">
            {WORDMARK.split("").map((char, i) => (
              <span className="footer-wordmark-mask" key={i}>
                <span className="footer-wordmark-char">
                  {char === " " ? " " : char}
                </span>
              </span>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
