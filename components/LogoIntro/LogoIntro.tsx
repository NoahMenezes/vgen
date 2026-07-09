"use client";

import { useState, useEffect } from "react";
import styles from "./LogoIntro.module.css";
import HeroSection from "../HeroSection";
import AboutSection from "../AboutSection";
import ContactSection from "../ContactSection";
import FlowingMenu from "../FlowingMenu/FlowingMenu";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const MENU_PLACEHOLDER =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect fill="#1a1a1a" width="600" height="400"/><text x="50%" y="50%" fill="#666" font-family="system-ui,sans-serif" font-size="24" text-anchor="middle" dy=".3em">Vgen</text></svg>`
  );

export default function LogoIntro() {
  const [isIntroDone, setIsIntroDone] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Brief loading animation, then unlock scroll
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ms = prefersReduced ? 200 : 1400;
    const timer = window.setTimeout(() => setIsIntroDone(true), ms);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isIntroDone) {
      document.body.classList.remove("scroll-locked");
    } else {
      document.body.classList.add("scroll-locked");
    }
    return () => {
      document.body.classList.remove("scroll-locked");
    };
  }, [isIntroDone]);

  const handleScrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const id = href.replace("#", "");
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className={`min-h-screen relative select-none ${isIntroDone ? "overflow-visible" : "overflow-hidden"}`}
      style={{ backgroundColor: isIntroDone ? "transparent" : "#0a0a0a" }}
    >
      {/* Loading overlay */}
      <div
        className={`${styles.loadingOverlay} ${
          isIntroDone ? styles.loadingDone : ""
        }`}
        aria-hidden={isIntroDone}
        aria-busy={!isIntroDone}
      >
        <div className={styles.loadingInner}>
          <span className={styles.loadingBrand}>Vgen</span>
          <div className={styles.loadingBarTrack} role="progressbar">
            <div className={styles.loadingBarFill} />
          </div>
        </div>
      </div>

      {/* Brand mark (not H1 — primary H1 lives in hero) */}
      <div
        className={`fixed font-serif-headline font-normal uppercase tracking-[0.25em] z-40 transition-opacity duration-1000 ${
          isIntroDone ? "opacity-100" : "opacity-0"
        }`}
        style={{
          fontSize: "var(--logo-size)",
          top: "var(--logo-offset)",
          left: "var(--logo-offset)",
          margin: 0,
        }}
        aria-hidden
      >
        Vgen
      </div>

      <button
        type="button"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className={`${styles.burgerButton} ${isMenuOpen ? styles.open : ""} ${
          isIntroDone
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
        style={{
          top: "var(--logo-offset)",
          right: "var(--logo-offset)",
        }}
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={isMenuOpen}
      >
        <span className={styles.burgerLine1} />
        <span className={styles.burgerLine2} />
        <span className={styles.burgerLine3} />
      </button>

      <nav
        className={`${styles.menuOverlay} ${
          isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        aria-label="Primary"
        aria-hidden={!isMenuOpen}
      >
        <div className={styles.menuHeader} />

        <div
          style={{
            flex: 1,
            position: "relative",
            width: "100%",
            minHeight: "300px",
          }}
        >
          <FlowingMenu
            items={[
              { link: "#home", text: "Home", image: MENU_PLACEHOLDER },
              { link: "#work", text: "Work", image: MENU_PLACEHOLDER },
              { link: "#team", text: "Team", image: MENU_PLACEHOLDER },
              { link: "#expertise", text: "Expertise", image: MENU_PLACEHOLDER },
              { link: "#contact", text: "Contact", image: MENU_PLACEHOLDER },
            ]}
            speed={15}
            textColor="#ffffff"
            bgColor="transparent"
            marqueeBgColor="#ffffff"
            marqueeTextColor="#0a0a0a"
            borderColor="rgba(255,255,255,0.1)"
            onItemClick={handleScrollTo}
          />
        </div>

        <div className={styles.menuFooter}>
          <span className={styles.supportLabel}>Need Support?</span>
          <a
            href="mailto:support@vgen.studio"
            className={styles.supportEmail}
          >
            support@vgen.studio
          </a>
        </div>
      </nav>

      <main>
        <div id="home">
          <HeroSection isVisible={isIntroDone} />
        </div>

        {/* <div id="transition-container" className="w-full relative">
          <AboutSection />
        </div> */}

        <div id="contact" className="w-full relative z-30">
          <ContactSection />
        </div>
      </main>
    </div>
  );
}
