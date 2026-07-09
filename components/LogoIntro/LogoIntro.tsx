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

export default function LogoIntro() {
  const [isVideoIntroDone, setIsVideoIntroDone] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Lock scroll during intro, unlock to allow normal scrolling once video is done
  useEffect(() => {
    if (isVideoIntroDone) {
      document.body.classList.remove("scroll-locked");
    } else {
      document.body.classList.add("scroll-locked");
    }
    return () => {
      document.body.classList.remove("scroll-locked");
    };
  }, [isVideoIntroDone]);



  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div 
      className={`min-h-screen relative select-none ${isVideoIntroDone ? "overflow-visible" : "overflow-hidden"}`}
      style={{ backgroundColor: isVideoIntroDone ? "transparent" : "#0a0a0a" }}
    >
      
      {/* Intro Video Overlay */}
      <div 
        className={`fixed inset-0 bg-black z-50 transition-opacity duration-1000 ${
          isVideoIntroDone ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <video 
          src="/intro.mp4"
          autoPlay 
          muted 
          playsInline 
          onEnded={() => setIsVideoIntroDone(true)}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Static Logo Text "Vgen" (Always top-left now, fade in after video) */}
      <h1 
        className={`fixed font-serif-headline font-normal uppercase tracking-[0.25em] z-40 transition-opacity duration-1000 ${
          isVideoIntroDone ? "opacity-100" : "opacity-0"
        }`}
        style={{
          fontSize: "var(--logo-size)",
          top: "var(--logo-offset)",
          left: "var(--logo-offset)",
          margin: 0,
        }}
      >
        Vgen
      </h1>

      {/* Unified Hamburger Menu Button (visible on all screens after intro) */}
      <button 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className={`${styles.burgerButton} ${isMenuOpen ? styles.open : ""} ${
          isVideoIntroDone ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
        style={{
          top: "var(--logo-offset)",
          right: "var(--logo-offset)",
        }}
      >
        <span className={styles.burgerLine1} />
        <span className={styles.burgerLine2} />
        <span className={styles.burgerLine3} />
      </button>

      {/* Fullscreen Overlay Menu */}
      <div 
        className={`${styles.menuOverlay} ${
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Header spacer inside overlay */}
        <div className={styles.menuHeader} />

        {/* Flowing Menu UI replacing static vertical links */}
        <div style={{ flex: 1, position: 'relative', width: '100%', minHeight: '300px' }}>
          <FlowingMenu 
            items={[
              { link: '#home', text: 'Home', image: 'https://picsum.photos/600/400?random=1' },
              { link: '#work', text: 'Work', image: 'https://picsum.photos/600/400?random=4' },
              { link: '#team', text: 'Team', image: 'https://picsum.photos/600/400?random=5' },
              { link: '#expertise', text: 'Expertise', image: 'https://picsum.photos/600/400?random=6' },
              { link: '#contact', text: 'Contact', image: 'https://picsum.photos/600/400?random=3' }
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

        {/* Footer inside overlay */}
        <div className={styles.menuFooter}>
          <span className={styles.supportLabel}>Need Support?</span>
          <a href="mailto:hello@vgen.co" className={styles.supportEmail}>
            hello@vgen.co
          </a>
        </div>
      </div>

      <main>
        {/* Home Section */}
        <div id="home">
          <HeroSection isVisible={isVideoIntroDone} />
        </div>

        {/* Stacked Sections (Always rendered for SEO and rapid hydration) */}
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
