"use client";
import "./Copy.css";
import React, { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(SplitText, ScrollTrigger);

// SplitText rewrites the element's DOM outside React. If the copy then
// changes (e.g. a hot reload after editing the text), React patches nodes
// that are no longer there and appends the new text to the end, duplicating
// lines. Keying on the text remounts Copy instead: the old split is reverted
// and the new copy is split from scratch.
function textKey(node) {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textKey).join("");
  if (React.isValidElement(node)) {
    const tag = typeof node.type === "string" ? node.type : "c";
    return `<${tag}>${textKey(node.props.children)}</${tag}>`;
  }
  return "";
}

export default function Copy(props) {
  return <CopyInner key={textKey(props.children)} {...props} />;
}

function CopyInner({ children, animateOnScroll = true, delay = 0 }) {
  const containerRef = useRef(null);
  const elementRefs = useRef([]);
  const splitRefs = useRef([]);
  const lines = useRef([]);

  // Load the exact faces (family + weight + style) the copy is set in, then
  // wait until the FontFaceSet is idle. Loading only `16px "<family>"`
  // fetched the 400 normal face, so the weights the copy actually uses were
  // still loading when SplitText measured the lines - which is what
  // SplitText's "called before fonts loaded" warning flags.
  const waitForFonts = async (elements) => {
    const fonts = document.fonts;
    if (!fonts) return;

    const faces = new Set();
    elements.forEach((element) => {
      [element, ...element.querySelectorAll("*")].forEach((node) => {
        const s = window.getComputedStyle(node);
        faces.add(`${s.fontStyle} ${s.fontWeight} 16px ${s.fontFamily}`);
      });
    });

    await Promise.all(
      [...faces].map((face) => fonts.load(face).catch(() => {}))
    );

    // Another component (or another Copy) can start a font load while we
    // wait; only split once nothing is loading.
    while (fonts.status === "loading") {
      await fonts.ready;
    }
  };

  useGSAP(
    () => {
      if (!containerRef.current) return;

      let cancelled = false;

      const initializeSplitText = async () => {
        let elements = [];
        if (containerRef.current.hasAttribute("data-copy-wrapper")) {
          elements = Array.from(containerRef.current.children);
        } else {
          elements = [containerRef.current];
        }

        await waitForFonts(elements);

        // Unmounted (or re-run) while fonts loaded: the cleanup below has
        // already run, so a split made now would never be reverted.
        if (cancelled || !containerRef.current) return;

        splitRefs.current = [];
        lines.current = [];
        elementRefs.current = [];

        elements.forEach((element) => {
          elementRefs.current.push(element);

          // SplitText turns every <br> into a forced line break, even one a
          // breakpoint hides with `display: none` - so desktop-only breaks
          // stranded single words on their own lines on narrow screens. Drop
          // the hidden ones before splitting; the copy then wraps naturally.
          element.querySelectorAll("br").forEach((br) => {
            if (window.getComputedStyle(br).display === "none") br.remove();
          });

          const split = SplitText.create(element, {
            type: "lines",
            mask: "lines",
            linesClass: "line++",
            lineThreshold: 0.1,
          });

          splitRefs.current.push(split);

          const computedStyle = window.getComputedStyle(element);
          const textIndent = computedStyle.textIndent;

          if (textIndent && textIndent !== "0px") {
            if (split.lines.length > 0) {
              split.lines[0].style.paddingLeft = textIndent;
            }
            element.style.textIndent = "0";
          }

          lines.current.push(...split.lines);
        });

        gsap.set(lines.current, { y: "100%" });

        const animationProps = {
          y: "0%",
          duration: 1,
          stagger: 0.1,
          ease: "power4.out",
          delay: delay,
        };

        if (animateOnScroll) {
          gsap.to(lines.current, {
            ...animationProps,
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 90%",
              once: true,
            },
          });
        } else {
          gsap.to(lines.current, animationProps);
        }
      };

      initializeSplitText();

      return () => {
        cancelled = true;
        splitRefs.current.forEach((split) => {
          if (split) {
            split.revert();
          }
        });
      };
    },
    { scope: containerRef, dependencies: [animateOnScroll, delay] }
  );

  if (React.Children.count(children) === 1) {
    return React.cloneElement(children, { ref: containerRef });
  }

  return (
    <div ref={containerRef} data-copy-wrapper="true">
      {children}
    </div>
  );
}
