"use client";
import "./Menu.css";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { useViewTransition } from "@/hooks/useViewTransition";
import { optimizeImageUrl } from "@/lib/media-delivery";

const MENU_ITEMS = [
  { label: "Home", route: "/" },
  { label: "About Us", route: "/about" },
  { label: "Projects", route: "/work" },
  { label: "Contact", route: "/contact" },
];

const Menu = () => {
  const { navigateWithTransition } = useViewTransition();
  const pathname = usePathname();
  const lenis = useLenis();
  const [isOpen, setIsOpen] = useState(false);
  const toggleBtnRef = useRef(null);

  const isRouteActive = (route) => {
    if (route === "/") return pathname === "/";
    return pathname === route || pathname.startsWith(`${route}/`);
  };

  // Close drawer on route change or viewport growth past mobile/tablet threshold.
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1000) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Lock background scroll and bind Escape while the mobile drawer is open.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, lenis]);

  const handleNavClick = (route) => (e) => {
    e.preventDefault();
    setIsOpen(false);
    const currentPath = window.location.pathname;
    if (currentPath === route) return;
    navigateWithTransition(route);
  };

  return (
    <>
      <nav aria-label="Primary">
        <div className="nav-logo">
          <a href="/" onClick={handleNavClick("/")}>
            <span className="nav-logo-frame">
              <img
                src={optimizeImageUrl("/logo.png", 640)}
                alt="Plated Stories"
                decoding="async"
              />
            </span>
          </a>
        </div>

        <div className="nav-links">
          {MENU_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.route}
              className="sm nav-link"
              aria-current={isRouteActive(item.route) ? "page" : undefined}
              onClick={handleNavClick(item.route)}
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          ref={toggleBtnRef}
          type="button"
          className={`nav-toggle${isOpen ? " is-open" : ""}`}
          aria-expanded={isOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="nav-toggle-text">{isOpen ? "Close" : "Menu"}</span>
          <span className="nav-toggle-icon" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </nav>

      <div
        id="mobile-nav-drawer"
        className={`nav-drawer${isOpen ? " is-open" : ""}`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="nav-drawer-inner">
          <ul className="nav-drawer-list">
            {MENU_ITEMS.map((item, idx) => {
              const active = isRouteActive(item.route);
              return (
                <li key={item.route} className="nav-drawer-item">
                  <a
                    href={item.route}
                    className={`nav-drawer-link${active ? " is-active" : ""}`}
                    aria-current={active ? "page" : undefined}
                    onClick={handleNavClick(item.route)}
                  >
                    <span className="nav-drawer-index">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="nav-drawer-label">{item.label}</span>
                    <span className="nav-drawer-arrow" aria-hidden="true">
                      &#8599;
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="nav-drawer-footer">
            <div className="nav-drawer-meta">
              <p className="nav-drawer-meta-label">Base</p>
              <p className="nav-drawer-meta-value">Mumbai, India</p>
            </div>
            <div className="nav-drawer-meta">
              <p className="nav-drawer-meta-label">Connect</p>
              <div className="nav-drawer-socials">
                <a
                  href="https://www.instagram.com/platedstories"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
                <a href="mailto:hi@platedstories.com">Email</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Menu;
