"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useResponsive } from "../../hooks/useResponsive";
import styles from "./HeroSection.module.css";
import ScrollReveal from "./ScrollReveal";
import StormBackground from "./StormBackground";

gsap.registerPlugin(ScrollTrigger);

// Computed once at module load, not on every render
const curvyPathDFullWidth = (() => {
  const points = [];
  const steps = 150;
  const height = 1000;
  const width = 1000;
  const centerX = width / 2;
  const amplitude = 420;
  const cycles = 3;
  for (let i = 0; i <= steps; i++) {
    const y = ((i / steps) * height).toFixed(2);
    const x = (centerX - Math.cos((i / steps) * Math.PI * 2 * cycles) * amplitude).toFixed(2);
    points.push(`${i === 0 ? "M" : "L"} ${x} ${y}`);
  }
  return points.join(" ");
})();

const TEAM_MEMBERS = [
  { id: "noah", name: "Noah Menezes", role: "Developer", desc: "Architecting high-performance applications and writing pristine, robust code.", image: "/Noah.jpeg", color: "#D4EBF6", social: { instagram: "https://www.instagram.com/noah_menezes09/", linkedin: "https://www.linkedin.com/in/noah-menezes-26066a351/" } },
  { id: "vibhu", name: "Vibhu Porobo", role: "SEO Specialist", desc: "Driving organic growth, search visibility, and strategic content optimization.", image: "/Vibhu.jpeg", color: "#E2E2E9", social: { instagram: "https://www.instagram.com/vibhuporobo/", linkedin: "https://www.linkedin.com/in/vibhu-porobo-a26521338/" } },
  { id: "jared", name: "Jared Furtado", role: "Founder & Sales Executive", desc: "Visionary strategist building partnerships and driving the agency's growth.", image: "/Jared.jpeg", color: "#CAD2C5", social: { linkedin: "https://www.linkedin.com/in/jared-furtado/" } },
  { id: "piyush", name: "Piyush Prajapat", role: "Sales Executive & Content Designer", desc: "Bridging creative storytelling with high-impact sales strategies.", image: "/Piyush.jpeg", color: "#FFE5D9", social: { instagram: "https://www.instagram.com/piyush.ing19/", linkedin: "https://www.linkedin.com/in/piyush-prajapat/" } },
  { id: "karrtikeya", name: "Gangavarapu Kaarthikeya", role: "Developer", desc: "Designing scalable, secure, and cost-effective digital architectures.", image: "/Kaarthikeya.jpeg", color: "#F0E6EF", social: { instagram: "https://www.instagram.com/kaarthikeya_450/", linkedin: "https://www.linkedin.com/in/gangavarapu-kaarthikeya-836790324/" } }
];

function TeamCarousel() {
  return (
    <div className="w-full mt-12 max-w-[1200px] mx-auto px-4">
      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {TEAM_MEMBERS.map((member, index) => (
          <div key={member.id} className="group overflow-hidden">
            <div className="relative h-96 w-full overflow-hidden rounded-md transition-all duration-500 group-hover:rounded-xl">
              <Image
                className="h-full w-full object-cover object-top"
                src={member.image}
                alt={member.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            <div className="px-2 pt-4 pb-2">
              <div className="flex justify-between items-baseline">
                <h3 className="text-base font-medium transition-all duration-500 group-hover:tracking-wider text-white">
                  {member.name}
                </h3>
                <span className="text-xs text-white/40">_0{index + 1}</span>
              </div>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-white/60 inline-block md:translate-y-6 text-sm md:opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {member.role}
                </span>
                <div className="inline-block md:translate-y-8 md:opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 flex items-center gap-3">
                  {member.social.instagram && (
                    <a
                      href={member.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/60 hover:text-white transition-colors"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                      </svg>
                    </a>
                  )}
                  {member.social.linkedin && (
                    <a
                      href={member.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/60 hover:text-white transition-colors"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HeroSection({ isVisible = true }: { isVisible?: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const landingSectionRef = useRef<HTMLDivElement>(null);
  const centerBlockRef = useRef<HTMLDivElement>(null);
  const servicesSectionRef = useRef<HTMLDivElement>(null);
  
  // Custom Responsive Logic
  const { isMobile } = useResponsive();
  
  // Timeline beam animation hooks
  const { scrollYProgress: servicesProgress } = useScroll({
    target: servicesSectionRef,
    offset: ["start center", "end end"]
  });
  
  const beamColor = useTransform(
    servicesProgress,
    [0, 0.16, 0.33, 0.5, 0.66, 0.83, 1],
    ["#06b6d4", "#ef4444", "#22c55e", "#a855f7", "#ec4899", "#f97316", "#facc15"] // cyan, red, green, purple, pink, orange, yellow
  );

  const [progress, setProgress] = useState(0);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);

  useEffect(() => {
    if (!landingSectionRef.current || !centerBlockRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        centerBlockRef.current,
        {
          scale: 1,
          opacity: 1,
        },
        {
          scale: 2.5,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: landingSectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });

    return () => {
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    let active = true;

    const handleScroll = () => {
      if (!trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const viewHeight = window.innerHeight;
      
      const totalScrollable = rect.height - viewHeight;
      if (totalScrollable <= 0) return;
      
      const currentScroll = -rect.top;
      const pct = Math.min(Math.max(currentScroll / totalScrollable, 0), 1);
      targetProgressRef.current = pct;
    };

    const updateProgress = () => {
      if (!active) return;
      
      const ease = 0.06; // Lower value = more viscous / heavier feel
      const diff = targetProgressRef.current - currentProgressRef.current;
      
      currentProgressRef.current += diff * ease;
      
      if (Math.abs(diff) > 0.0001) {
        setProgress(currentProgressRef.current);
      } else {
        setProgress(targetProgressRef.current);
      }

      requestAnimationFrame(updateProgress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    requestAnimationFrame(updateProgress);
    handleScroll();

    return () => {
      active = false;
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Ball transition effect when reaching the bottom of the page
  useEffect(() => {
    if (!servicesSectionRef.current) return;

    // Scroll to the top on fresh mount to guarantee the entry animation plays correctly
    if (window.scrollY > 0) {
      window.scrollTo(0, 0);
    }

    const ctx = gsap.context(() => {
      // Start the ball off-screen      // We no longer trigger a route transition, scrolling is seamless natively
    });

    return () => {
      ctx.revert();
    };
  }, []);

  const agencyPillars = [
    { 
      num: "01", 
      title: "Web Development", 
      content: "We believe in building digital architectures that are blazing fast, accessible, and designed to convert." 
    },
    { 
      num: "02", 
      title: "App Development", 
      content: "Creating intuitive and powerful mobile experiences for iOS and Android that engage users seamlessly." 
    },
    { 
      num: "03", 
      title: "AI Agent Automation", 
      content: "Deploying intelligent systems, LLMs, and custom automation workflows to enhance operations." 
    },
    { 
      num: "04", 
      title: "Content Creation", 
      content: "Crafting compelling narratives and high-quality visuals to elevate your brand identity." 
    },
    { 
      num: "05", 
      title: "SEO & Digital Marketing", 
      content: "Data-driven strategies to boost visibility, drive traffic, and maximize return on investment." 
    },
    { 
      num: "06", 
      title: "Cloud & DevOps", 
      content: "Designing scalable, secure, and cost-effective hosting setups using modern cloud architectures." 
    },
    { 
      num: "07", 
      title: "E-Commerce Solutions", 
      content: "Tailored digital commerce platforms built for high-performance brands and rapid conversion." 
    }
  ];

  return (
    <div className={`${styles.heroWrapper} ${isVisible ? styles.visible : ""}`}>
      {/* Three.js Storm Particles Background */}
      <StormBackground />
      {/* SECTION 1: Minimal Centered Landing */}
      <section 
        ref={landingSectionRef}
        className={`${styles.section} ${styles.landingSection}`}
      >
        <div ref={centerBlockRef} className={styles.centerBlock}>
          <h2 className={styles.title}>Vgen</h2>
          <p className={styles.subtitle}>Web · App · AI Agent Services</p>
        </div>
      </section>

      {/* SECTION 2: Horizontal Video / Media Track */}
      <div ref={trackRef} className={styles.track}>
        {/* Invisible Vertical Snap Points (ensures browser snaps to each video state) */}
        <div className={styles.snapPoint} style={{ position: "absolute", top: 0 }} />
        <div className={styles.snapPoint} style={{ position: "absolute", top: "100vh" }} />
        <div className={styles.snapPoint} style={{ position: "absolute", top: "200vh" }} />
        
        {/* Sticky viewport content */}
        <div className={styles.sticky}>
          <div 
            className={styles.horizontalContainer}
            style={{ transform: `translate3d(-${progress * 200}vw, 0, 0)` }}
          >
            {/* Slide 1 */}
            <div className={styles.slide}>
              <div className={styles.mediaCard} />
            </div>

            {/* Slide 2 */}
            <div className={styles.slide}>
              <div className={styles.mediaCard} />
            </div>

            {/* Slide 3 */}
            <div className={styles.slide}>
              <div className={styles.mediaCard} />
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2.5: Team Section (Dark Theme) */}
      <section className="w-full bg-[#0a0a0a] text-white pt-16 md:pt-32 pb-24 md:pb-48 px-4 md:px-12 lg:px-24 flex flex-col items-center">
        <div className="w-full max-w-[1200px] flex justify-start mb-12">
          <h3 className="font-sans text-[13px] uppercase tracking-[0.15em] text-white/40">
            Our Team
          </h3>
        </div>

        <ScrollReveal baseOpacity={0} enableBlur blurStrength={8} baseRotation={2}>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light font-serif-headline tracking-wide">
              Meet the <span className="italic text-white/80">Minds</span>
            </h2>
          </div>
        </ScrollReveal>

        <TeamCarousel />
      </section>

      {/* SECTION 3: Overview Section (White background) */}
      <section className={`${styles.section} ${styles.overviewSection}`}>
        <div className={styles.overviewGrid}>
          {/* Left Column Labels */}
          <div className={styles.labelCol}>
            <h3 className={styles.overviewLabel}>Overview</h3>
          </div>

          {/* Right Column Main content */}
          <div className={styles.contentCol}>
            <ScrollReveal
              baseOpacity={0.1}
              enableBlur
              baseRotation={0}
              blurStrength={4}
            >
              Born in a digital-first studio, Vgen is a modern production collective built on craft, quality, and considered design. We bring globally sourced, locally optimized digital systems to thoughtfully designed interfaces across the web and beyond, creating unforgettable experiences for forward-thinking brands.
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SECTION 4: Details Section (Black background) */}
      <section className={`${styles.section} ${styles.detailsSection}`}>
        <div className={styles.overviewGrid}>
          {/* Left Column Labels */}
          <div className={styles.labelCol}>
            <h3 className={styles.overviewLabel}>Details</h3>
          </div>

          {/* Right Column Main content */}
          <div className={styles.contentCol}>
            <ScrollReveal
              baseOpacity={0.1}
              enableBlur
              baseRotation={0}
              blurStrength={4}
            >
              Vgen was brought in to elevate next-generation digital presences and create websites that better reflect each brand&apos;s design-led ethos and distinctive spaces. Each workspace is defined by its own architectural character and sense of place, an approach that informs our work from strategy through execution.
            </ScrollReveal>

            <div className={styles.paragraphGap} />

            <ScrollReveal
              baseOpacity={0.1}
              enableBlur
              baseRotation={0}
              blurStrength={4}
            >
              The result is a design-forward digital suite that showcases identity with clarity and intention, providing a beautifully considered experience.
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SECTION 5: Agency Pillars Timeline Section (Dark background for glowing beam contrast) */}
      <section 
        ref={servicesSectionRef}
        className="w-full bg-[#0a0a0a] text-white relative py-24 md:py-48 select-none overflow-hidden"
      >
        <div className="w-full max-w-[1200px] mx-auto flex flex-col items-center mb-12 md:mb-24 relative z-10">
          <h3 className="font-sans text-[13px] uppercase tracking-[0.15em] text-white/40 mb-4">
            Agency Pillars
          </h3>
          <h2 className="text-4xl md:text-5xl font-light font-serif-headline tracking-wide text-center">
            Our Core <span className="italic text-white/80">Expertise</span>
          </h2>
        </div>

        {/* Full-width Curvy Timeline SVG in background */}
        <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 1000 1000" className="overflow-visible">
            {/* Base curvy track */}
            <path 
              d={curvyPathDFullWidth}
              fill="none"
              stroke="rgba(255, 255, 255, 0.05)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Layer 1: Wide Outer Glow (12px, 15% opacity) */}
            <motion.path 
              d={curvyPathDFullWidth}
              fill="none"
              stroke={beamColor}
              strokeWidth="14"
              strokeLinecap="round"
              opacity="0.12"
              style={{ 
                pathLength: servicesProgress
              }}
            />
            {/* Layer 2: Medium Inner Glow (6px, 35% opacity) */}
            <motion.path 
              d={curvyPathDFullWidth}
              fill="none"
              stroke={beamColor}
              strokeWidth="7"
              strokeLinecap="round"
              opacity="0.35"
              style={{ 
                pathLength: servicesProgress
              }}
            />
            {/* Layer 3: Solid Core (3px, 100% opacity) */}
            <motion.path 
              d={curvyPathDFullWidth}
              fill="none"
              stroke={beamColor}
              strokeWidth="3"
              strokeLinecap="round"
              opacity="1"
              style={{ 
                pathLength: servicesProgress
              }}
            />
          </svg>
        </div>

        <div className="max-w-[1200px] mx-auto w-full px-6 md:px-16 relative z-10">
          {/* Centered Content */}
          <div className="flex flex-col gap-[25vh] md:gap-[40vh] pb-[10vh] md:pb-[20vh] items-center text-center">
            {agencyPillars.map((pillar, index) => {
              const sectionColor = [
                "#06b6d4", // 0: Cyan
                "#ef4444", // 1: Red
                "#22c55e", // 2: Green
                "#a855f7", // 3: Purple
                "#ec4899", // 4: Pink
                "#f97316", // 5: Orange
                "#facc15"  // 6: Yellow
              ][index];

              return (
                <div key={index} className="flex flex-col items-center w-full max-w-3xl">
                  <motion.div
                    initial={{ opacity: 0, y: isMobile ? 30 : 60, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: isMobile ? "-40px" : "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col items-center text-center"
                  >
                    <div className="flex flex-col gap-4 items-center">
                      <span 
                        className="font-serif-headline text-3xl italic mb-2 drop-shadow-md"
                        style={{ color: sectionColor }}
                      >
                        {pillar.num}
                      </span>
                      <h4 
                        className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tighter font-bold leading-[1.1]"
                        style={{ 
                          color: sectionColor, 
                          textShadow: `0 0 25px ${sectionColor}80` // 80 is 50% opacity in hex
                        }}
                      >
                        {pillar.title}
                      </h4>
                      <p className="font-sans text-base sm:text-lg md:text-xl lg:text-2xl text-white/80 font-medium max-w-2xl leading-relaxed mt-4 md:mt-6 drop-shadow-sm px-2 md:px-0">
                        {pillar.content}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
