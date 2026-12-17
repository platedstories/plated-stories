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

  const waitForFonts = async () => {
    try {
      await document.fonts.ready;

      const customFonts = [
        "PP Neue Montreal",
        "Ariane Coachella",
      ];
      // `document.fonts.check()` returns a plain boolean, not a promise -
      // wrapping it in Promise.all didn't actually wait for anything, so
      // SplitText could still run against fallback-font metrics.
      // `document.fonts.load()` triggers the load (if needed) and returns a
      // promise that resolves once that family is actually available.
      const fontLoadPromises = customFonts.map((fontFamily) =>
        document.fonts.load(`16px "${fontFamily}"`).catch(() => {})
      );

      await Promise.all(fontLoadPromises);
      await new Promise((resolve) => setTimeout(resolve, 100));

      return true;
    } catch (error) {
      await new Promise((resolve) => setTimeout(resolve, 200));
      return true;
    }
  };

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const initializeSplitText = async () => {
        await waitForFonts();

        splitRefs.current = [];
        lines.current = [];
        elementRefs.current = [];

        let elements = [];
        if (containerRef.current.hasAttribute("data-copy-wrapper")) {
          elements = Array.from(containerRef.current.children);
        } else {
          elements = [containerRef.current];
        }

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
