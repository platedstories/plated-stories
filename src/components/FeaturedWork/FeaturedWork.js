"use client";
import "./FeaturedWork.css";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { workCategories } from "@/app/work/workCategories.js";
import { useViewTransition } from "@/hooks/useViewTransition";
import { optimizeImageUrl } from "@/lib/media-delivery";
import { isVideo } from "@/components/CaseStudy/media";
import Button from "@/components/Button/Button";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// The studies that have their own shot media rather than a slice of the
// shared studio pool. They're listed by slug and resolved against
// workCategories rather than copied, so a renamed project or a moved route
// can't leave the homepage showing a stale name or linking at a page that
// isn't there any more.
const FEATURED_SLUGS = [
  "cafe-srinivasa",
  // Home Bakers has no shot media of its own yet (its page runs on studio
  // placeholders), so Maison Faux - real reels - takes its slot.
  "maison-faux",
  "hive-cafe",
  "cafe-toh",
  "dine-and-discover",
  "baked-by-ninis",
];

const ALL_PROJECTS = workCategories.flatMap((category) =>
  category.projects.map((project) => ({ ...project, category: category.title }))
);

const FEATURED = FEATURED_SLUGS.map((slug) =>
  ALL_PROJECTS.find((project) => project.slug === slug)
).filter(Boolean);

// What each card rotates through: the project's own stills and reels only.
// Reel-frame thumbnails ("ik-thumbnail") are dropped - ImageKit's video
// quota currently refuses most of them - and so are the shared studio
// placeholders a project without stills of its own falls back to.
const STUDIO_PLACEHOLDERS = /compressed_image(%20\(\d\))?\.jpeg|\/(2|34)\.heic/;
const MAX_ITEMS = 6;

// Videos play the original file: ImageKit's transform quota is used up, and
// a transformed URL it hasn't cached already comes back 403.
const playable = (src) => `${src.split("?")[0]}?tr=orig-true`;

const cardMedia = (project) => {
  const stills = (project.images ?? []).filter(
    (src) => !src.includes("ik-thumbnail") && !STUDIO_PLACEHOLDERS.test(src)
  );
  const reels = [
    ...new Set(
      [project.heroVideo, ...(project.videos ?? [])].filter(Boolean).map(playable)
    ),
  ];
  // Two stills, then a reel, so a card never sits on video for long.
  const items = [];
  let s = 0;
  let r = 0;
  while (items.length < MAX_ITEMS && (s < stills.length || r < reels.length)) {
    if (s < stills.length) items.push(stills[s++]);
    if (items.length < MAX_ITEMS && s < stills.length && s % 2 === 1) items.push(stills[s++]);
    if (items.length < MAX_ITEMS && r < reels.length) items.push(reels[r++]);
  }
  return items;
};

// How long each card holds a frame. Neighbouring boxes are offset by half
// of it, so the grid changes one box at a time, alternating.
const HOLD_MS = 6000;

const RotatingMedia = ({ items, name, offset }) => {
  const stageRef = useRef(null);
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(-1);
  const [inView, setInView] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "100px 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || still || items.length < 2) return;
    let interval;
    const advance = () =>
      setCurrent((c) => {
        setPrev(c);
        return (c + 1) % items.length;
      });
    const start = setTimeout(() => {
      advance();
      interval = setInterval(advance, HOLD_MS);
    }, HOLD_MS / 2 + offset);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [inView, still, items.length, offset]);

  // Play the reel on screen, pause the rest.
  useEffect(() => {
    stageRef.current?.querySelectorAll("video").forEach((video) => {
      const active = Number(video.dataset.index) === current && inView;
      if (active) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else video.pause();
    });
  }, [current, inView]);

  const next = (current + 1) % items.length;

  return (
    <div className="featured-work-media" ref={stageRef}>
      {items.map((src, i) => {
        // Only the frame on screen, the one fading out and the one coming
        // next are given a source; the rest stay empty until their turn.
        const load = i === current || i === prev || i === next;
        const className = `featured-work-media-layer${i === current ? " is-active" : ""}`;
        return isVideo(src) ? (
          <video
            key={src}
            className={className}
            data-index={i}
            src={load ? src : undefined}
            muted
            loop
            playsInline
            preload={load ? "auto" : "none"}
            aria-hidden={i !== current}
          />
        ) : (
          <img
            key={src}
            className={className}
            src={load ? optimizeImageUrl(src, 1200) : undefined}
            alt={i === current ? name : ""}
            decoding="async"
          />
        );
      })}
    </div>
  );
};

const ROWS = FEATURED.reduce((rows, project, i) => {
  if (i % 2 === 0) rows.push([project]);
  else rows[rows.length - 1].push(project);
  return rows;
}, []);

export default function FeaturedWork() {
  const featuredWorkContainerRef = useRef(null);
  const { navigateWithTransition } = useViewTransition();

  useGSAP(
    () => {
      // Each row swings its two cards in as it comes up. The offsets are
      // deliberately modest: the previous version threw them 1000px with a
      // 60deg tilt, which on any quick scroll meant a row was still visibly
      // mid-flight - or, if its trigger measured before layout settled,
      // never arrived at all.
      gsap.utils.toArray(".featured-work-list .row").forEach((row) => {
        const items = row.querySelectorAll(".featured-work-item");

        gsap.set(items, {
          y: 180,
          rotation: (i) => (i === 0 ? -12 : 12),
          opacity: 0,
          transformOrigin: "center center",
        });

        ScrollTrigger.create({
          trigger: row,
          start: "top 85%",
          once: true,
          onEnter: () =>
            gsap.to(items, {
              y: 0,
              rotation: 0,
              opacity: 1,
              duration: 1.1,
              ease: "power3.out",
              stagger: 0.12,
            }),
        });
      });
    },
    { scope: featuredWorkContainerRef }
  );

  const openProject = (href) => (e) => {
    e.preventDefault();
    navigateWithTransition(href);
  };

  return (
    <div className="featured-work-list" ref={featuredWorkContainerRef}>
      {ROWS.map((row, rowIndex) => (
        <div className="row" key={rowIndex}>
          {row.map((project, colIndex) => (
            <div className="featured-work-item" key={project.slug}>
              <a
                href={project.href}
                className="featured-work-item-link"
                onClick={openProject(project.href)}
              >
                <div className="featured-work-item-img">
                  <div className="featured-work-item-copy">
                    <h3>{project.name}</h3>
                    <p className="sm">{project.category}</p>
                  </div>
                  <RotatingMedia
                    items={cardMedia(project)}
                    name={project.name}
                    // Left boxes, then right boxes: alternate columns change
                    // half a beat apart, and each row a little later again.
                    offset={(colIndex % 2) * (HOLD_MS / 2) + rowIndex * 400}
                  />
                </div>
              </a>
            </div>
          ))}
        </div>
      ))}

      <div className="featured-work-cta">
        <Button animateOnScroll={true} delay={0.25} variant="dark" href="/work">
          See more
        </Button>
      </div>
    </div>
  );
}
