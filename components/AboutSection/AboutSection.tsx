"use client";

import React, { useRef, useEffect } from "react";
import styles from "./AboutSection.module.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const topPanelRef = useRef<HTMLDivElement>(null);
  const bottomPanelRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    const container = containerRef.current;
    const topPanel = topPanelRef.current;
    const bottomPanel = bottomPanelRef.current;

    if (!container || !topPanel || !bottomPanel) return;

    const ctx = gsap.context(() => {
      // Pin the top half (Intro + Team picture) when its bottom hits the bottom of the viewport
      // and scrub the clip path of the bottom panel (Mission + Pillars) as it scrolls up
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: topPanel,
          start: "bottom bottom",
          end: "+=100%", // pin for 1 viewport height
          pin: true,
          pinSpacing: false, // critical for smooth overlap without blank space
          scrub: true,
          anticipatePin: 1,
        }
      });

      tl.fromTo(bottomPanel,
        {
          clipPath: "circle(0% at 50% 0%)",
          WebkitClipPath: "circle(0% at 50% 0%)"
        },
        {
          clipPath: "circle(150% at 50% 0%)",
          WebkitClipPath: "circle(150% at 50% 0%)",
          ease: "none"
        }
      );
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className={styles.aboutWrapper}>

      {/* Top Panel: Intro and Team Picture (Pinned on scroll trigger) */}
      <div ref={topPanelRef} id="about-top-panel" className={styles.topPanel}>
        <h2 className={styles.introText}>
          We are Vgen; a <span className={styles.serifItalic}>production</span> agency specialised in <span className={styles.serifItalic}>Web Development, Content creation and AI Automation</span>.
        </h2>

        <div className={styles.teamPictureContainer}>
          <div className={styles.teamPicturePlaceholder}>
            <span className={styles.placeholderText}>Team picture</span>
          </div>
        </div>
      </div>

      {/* Bottom Panel: Mission & Pillars (Revealed via GSAP Ball Expand) */}
      <div
        ref={bottomPanelRef}
        id="about-panel"
        className={styles.bottomPanel}
        style={{
          clipPath: "circle(0px at 50% 0%)",
          WebkitClipPath: "circle(0px at 50% 0%)"
        }}
      >
        <section className={styles.missionSection}>
          <h3 className={styles.label}>Mission</h3>
          <p className={styles.missionText}>
            We build <span className={styles.serifItalic}>high-performance web applications</span>, deploy intelligent <span className={styles.serifItalic}>AI automations</span>, and design high-impact <span className={styles.serifItalic}>content campaigns</span> that captivate audiences, build trust, and drive exponential, <span className={styles.serifItalic}>lasting growth</span>.
          </p>
        </section>


      </div>
    </div>
  );
}
