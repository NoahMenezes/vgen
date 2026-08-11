"use client";

import { useState, useEffect, Suspense, lazy } from "react";
import styles from "./LogoIntro.module.css";
import HeroSection from "../HeroSection";
import StudioNav from "@/components/StudioNav";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Lazy-load sections that are below the fold — they are NOT needed for the
// initial render and deferring them meaningfully reduces the JS parsed and
// executed on the critical path.
const AboutSection = lazy(() => import("../AboutSection"));
const ContactSection = lazy(() => import("../ContactSection"));

export default function LogoIntro() {
  const [isIntroDone, setIsIntroDone] = useState(false);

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

      <StudioNav visible={isIntroDone} />

      <main>
        <div id="home">
          <HeroSection isVisible={isIntroDone} />
        </div>

        {/* Lazy Suspense wrappers — these sections are below the fold,
            so we defer their JS parsing until the user is ready to scroll. */}
        <div id="transition-container" className="w-full relative">
          <Suspense fallback={<div className="min-h-[200px] bg-[#0a0a0a]" />}>
            <AboutSection />
          </Suspense>
        </div>

        <div id="contact" className="w-full relative z-30">
          <Suspense fallback={<div className="min-h-[100dvh] bg-black" />}>
            <ContactSection />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
