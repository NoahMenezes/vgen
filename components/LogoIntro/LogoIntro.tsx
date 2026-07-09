"use client";

import { useState, useEffect } from "react";
import styles from "./LogoIntro.module.css";
import HeroSection from "../HeroSection";
import AboutSection from "../AboutSection";
import ContactSection from "../ContactSection";
import StudioNav from "@/components/StudioNav";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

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

        <div id="transition-container" className="w-full relative">
          <AboutSection />
        </div>

        <div id="contact" className="w-full relative z-30">
          <ContactSection />
        </div>
      </main>
    </div>
  );
}
