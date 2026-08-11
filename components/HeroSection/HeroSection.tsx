"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { useResponsive } from "../../hooks/useResponsive";
import styles from "./HeroSection.module.css";
import ScrollReveal from "./ScrollReveal";
import TeamGrid from "@/components/TeamGrid";
import { registerGsapPlugins } from "@/lib/gsap-plugins";

const StormBackground = dynamic(() => import("./StormBackground"), {
  ssr: false,
  loading: () => null,
});

registerGsapPlugins();

/** Swap `youtubeId` for real YouTube video IDs when ready. */
type WorkItem = {
  id: string;
  title: string;
  youtubeId: string | null;
  projectUrl?: string;
};

const WEB_WORK: WorkItem[] = [
  {
    id: "web-1",
    title: "Sony Earphones",
    youtubeId: "bqM2tFsPUBc",
    projectUrl: "https://sony-headphone-ochre.vercel.app/",
  },
  {
    id: "web-2",
    title: "Military Project",
    youtubeId: "rCx5wnBtZFQ",
    projectUrl: "https://military-project.vercel.app/",
  },
];

const CONTENT_WORK: WorkItem[] = [
  { id: "content-1", title: "Fish Brand", youtubeId: "wME7FUtewrg" },
  {
    id: "content-2",
    title: "Sock Brand  ShowDown",
    youtubeId: "1KNRna0HNfY",
  },
  {
    id: "content-3",
    title: " Sock Brand Sports",
    youtubeId: "Q0TbUa2ioRY",
  },
  { id: "content-4", title: "Walnut Journey", youtubeId: "kvsfyhB-Nzg" },
];

function YoutubeEmbed({ item }: { item: WorkItem }) {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setIsPlaying(false);
  }, [item.id]);

  if (item.youtubeId) {
    if (isPlaying) {
      return (
        <iframe
          title={item.title}
          src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?rel=0&autoplay=1`}
          className="absolute inset-0 h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      );
    }

    const thumbnailSrc = `https://img.youtube.com/vi/${item.youtubeId}/hqdefault.jpg`;

    return (
      <div
        onClick={() => setIsPlaying(true)}
        className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center cursor-pointer select-none group"
      >
        {/* Thumbnail as a real img so browsers can lazy-load / cache it */}
        <Image
          src={thumbnailSrc}
          alt={item.title}
          fill
          unoptimized   // external domain, no Next.js optimisation needed
          loading="lazy"
          className="object-cover"
          style={{ filter: "brightness(0.4)" }}
        />
        {/* gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/70 pointer-events-none" />
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/5 transition-transform duration-300 group-hover:scale-110 group-hover:bg-white/10 group-hover:border-white/40 z-10">
          <Play className="h-7 w-7 text-white/70 group-hover:text-white transition-colors" fill="currentColor" />
        </div>
        <div className="space-y-2 z-10">
          <p className="font-serif-headline text-xl text-white/90 md:text-2xl transition-transform duration-300 group-hover:translate-y-[-2px]">
            {item.title}
          </p>
          <p className="max-w-md text-xs tracking-wide text-white/40 font-sans">
            Click to play project showcase
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-b from-zinc-900 to-black px-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/5">
        <Play className="h-7 w-7 text-white/70" fill="currentColor" />
      </div>
      <div className="space-y-2">
        <p className="font-serif-headline text-xl text-white/90 md:text-2xl">
          {item.title}
        </p>
        <p className="max-w-md text-xs tracking-wide text-white/40 font-sans">
          Personal project · YouTube embed pending — add video ID when published
        </p>
      </div>
    </div>
  );
}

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

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "30%" : "-30%",
    opacity: 0,
    scale: 0.95,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? "30%" : "-30%",
    opacity: 0,
    scale: 0.95,
  }),
};

export default function HeroSection({ isVisible = true }: { isVisible?: boolean }) {
  const landingSectionRef = useRef<HTMLDivElement>(null);
  const centerBlockRef = useRef<HTMLDivElement>(null);
  const servicesSectionRef = useRef<HTMLDivElement>(null);

  const { isMobile } = useResponsive();

  const [currentWebIndex, setCurrentWebIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const handleNextWeb = () => {
    setDirection(1);
    setCurrentWebIndex((prev) => (prev + 1) % WEB_WORK.length);
  };

  const handlePrevWeb = () => {
    setDirection(-1);
    setCurrentWebIndex((prev) => (prev - 1 + WEB_WORK.length) % WEB_WORK.length);
  };

  const [currentContentIndex, setCurrentContentIndex] = useState(0);
  const [direction2, setDirection2] = useState(0);

  const handleNextContent = () => {
    setDirection2(1);
    setCurrentContentIndex((prev) => (prev + 1) % CONTENT_WORK.length);
  };

  const handlePrevContent = () => {
    setDirection2(-1);
    setCurrentContentIndex(
      (prev) => (prev - 1 + CONTENT_WORK.length) % CONTENT_WORK.length
    );
  };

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

      // Entry animation
      gsap.to(`.${styles.heroWrapper}`, {
        opacity: 1,
        y: 0,
        duration: 1.6,
        ease: "power3.out",
        delay: 0.2
      });
    });

    return () => {
      ctx.revert();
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
      title: "AI Agent Automation",
      content: "Deploying intelligent systems, LLMs, and custom automation workflows to enhance operations."
    },
    {
      num: "03",
      title: "Content Creation",
      content: "Crafting compelling narratives and high-quality visuals to elevate your brand identity."
    }
  ];

  return (
    <div className={`${styles.heroWrapper} ${isVisible ? styles.visible : ""}`}>
      {/* Three.js Storm Particles Background */}
      {isVisible && <StormBackground />}
      {/* SECTION 1: Minimal Centered Landing */}
      <section
        ref={landingSectionRef}
        className={`${styles.section} ${styles.landingSection}`}
      >
        <div ref={centerBlockRef} className={styles.centerBlock}>
          <p className={styles.title} aria-hidden>
            Vgen
          </p>
          <h1 className="sr-only">
            Vgen Studio — Web Development, AI Automation &amp; Content Agency in Goa
          </h1>
          <p className={styles.subtitle}>Web · App · AI Agent Services</p>
        </div>
      </section>

      {/* GEO-friendly definition (crawlable plain text) */}
      <section
        className="w-full bg-[#0a0a0a] text-white py-16 md:py-20 px-4 md:px-12 lg:px-24 relative z-20"
        aria-labelledby="about-vgen-heading"
      >
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2
            id="about-vgen-heading"
            className="font-sans text-[13px] uppercase tracking-[0.15em] text-white/40"
          >
            What is Vgen?
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-white/75 font-sans">
            Vgen is a newly launched digital production studio in Goa, India,
            specializing in web development, AI agent automation, and content
            creation. Our public portfolio features personal team projects while
            we open for first clients—and ship work that converts.
          </p>
        </div>
      </section>

      <section className="w-full bg-[#0a0a0a] text-white py-24 md:py-32 px-4 md:px-12 lg:px-24 flex justify-center items-center relative z-20">
        <div className="max-w-4xl text-center text-[clamp(24px,3vw,42px)] leading-[1.4] font-serif-headline text-white/90">
          <ScrollReveal
            baseOpacity={0.1}
            enableBlur
            baseRotation={0}
            blurStrength={6}
          >
            {"We don't just build websites; we engineer digital ecosystems. By fusing AI automation with cutting-edge design, we transform brave visions into magnetic realities that captivate and convert."}
          </ScrollReveal>
        </div>
      </section>

      {/* Work: YouTube embeds (placeholders until IDs are set) */}
      <div id="work" className="w-full flex flex-col" style={{ backgroundColor: "var(--background)" }}>
        <div className="w-full h-[100vh] flex flex-col items-center justify-start relative overflow-hidden bg-black group">
          <div className="absolute top-4 left-6 z-30 text-white/40 text-[10px] font-sans tracking-widest pointer-events-none">
            Web · personal projects
          </div>
          <div className="w-full h-[calc(100vh-120px)] relative overflow-hidden">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={WEB_WORK[currentWebIndex].id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 220, damping: 26 },
                  scale: { duration: 0.4 },
                  opacity: { duration: 0.3 },
                }}
                className="absolute inset-0 transform-gpu"
                style={{ backfaceVisibility: "hidden" }}
                onDoubleClick={() => {
                  const url = WEB_WORK[currentWebIndex].projectUrl;
                  if (url) window.open(url, "_blank", "noopener,noreferrer");
                }}
              >
                <YoutubeEmbed item={WEB_WORK[currentWebIndex]} />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="w-full h-[120px] flex items-center justify-center bg-black z-20">
            <div className={styles.borderBeamContainer}>
              <div className={styles.borderBeamInner}>
                <button
                  type="button"
                  onClick={handlePrevWeb}
                  className="p-2.5 md:p-3 rounded-full hover:bg-white/10 active:bg-white/20 text-white transition-all active:scale-95 cursor-pointer flex items-center justify-center group"
                  aria-label="Previous project"
                >
                  <ArrowLeft className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:-translate-x-0.5" />
                </button>
                <span className="text-white/80 text-xs md:text-sm font-sans tracking-widest min-w-[60px] md:min-w-[70px] text-center font-medium select-none">
                  0{currentWebIndex + 1} &mdash; 0{WEB_WORK.length}
                </span>
                <button
                  type="button"
                  onClick={handleNextWeb}
                  className="p-2.5 md:p-3 rounded-full hover:bg-white/10 active:bg-white/20 text-white transition-all active:scale-95 cursor-pointer flex items-center justify-center group"
                  aria-label="Next project"
                >
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full h-[100vh] flex flex-col items-center justify-start relative overflow-hidden bg-black group">
          <div className="absolute top-4 left-6 z-30 text-white/40 text-[10px] font-sans tracking-widest pointer-events-none">
            Content · personal projects
          </div>
          <div className="w-full h-[calc(100vh-120px)] relative overflow-hidden">
            <AnimatePresence initial={false} custom={direction2} mode="popLayout">
              <motion.div
                key={CONTENT_WORK[currentContentIndex].id}
                custom={direction2}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 220, damping: 26 },
                  scale: { duration: 0.4 },
                  opacity: { duration: 0.3 },
                }}
                className="absolute inset-0 transform-gpu"
                style={{ backfaceVisibility: "hidden" }}
              >
                <YoutubeEmbed item={CONTENT_WORK[currentContentIndex]} />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="w-full h-[120px] flex items-center justify-center bg-black z-20">
            <div className={styles.borderBeamContainer}>
              <div className={styles.borderBeamInner}>
                <button
                  type="button"
                  onClick={handlePrevContent}
                  className="p-2.5 md:p-3 rounded-full hover:bg-white/10 active:bg-white/20 text-white transition-all active:scale-95 cursor-pointer flex items-center justify-center group"
                  aria-label="Previous content project"
                >
                  <ArrowLeft className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:-translate-x-0.5" />
                </button>
                <span className="text-white/80 text-xs md:text-sm font-sans tracking-widest min-w-[60px] md:min-w-[70px] text-center font-medium select-none">
                  0{currentContentIndex + 1} &mdash; 0{CONTENT_WORK.length}
                </span>
                <button
                  type="button"
                  onClick={handleNextContent}
                  className="p-2.5 md:p-3 rounded-full hover:bg-white/10 active:bg-white/20 text-white transition-all active:scale-95 cursor-pointer flex items-center justify-center group"
                  aria-label="Next content project"
                >
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="w-full bg-[#0a0a0a] text-white py-24 md:py-32 px-4 md:px-12 lg:px-24 flex justify-center items-center">
        <div className="max-w-4xl text-center">
          <ScrollReveal
            baseOpacity={0.1}
            enableBlur
            baseRotation={0}
            blurStrength={4}
          >
            We are Vgen; a newly launched production studio in Goa specialized in web development, AI automations, and content creation.
            Our portfolio starts with personal projects that prove the craft—while we open for first clients and build magnetic digital experiences that convert.
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 2.5: Team Section (Dark Theme) */}
      <section id="team" className="cv-auto w-full bg-[#0a0a0a] text-white pt-16 md:pt-32 pb-24 md:pb-48 px-4 md:px-12 lg:px-24 flex flex-col items-center">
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

        <TeamGrid />
      </section>


      {/* FAQ — extractable for GEO / AI citation */}
      <section
        id="faq"
        className="cv-auto w-full bg-[#0a0a0a] text-white py-20 md:py-28 px-4 md:px-12 lg:px-24 relative z-20"
        aria-labelledby="faq-heading"
      >
        <div className="max-w-3xl mx-auto">
          <h2
            id="faq-heading"
            className="text-3xl md:text-4xl font-light font-serif-headline tracking-wide mb-10 text-center"
          >
            Frequently asked <span className="italic text-white/80">questions</span>
          </h2>
          <dl className="space-y-8 font-sans">
            <div>
              <dt className="text-lg font-medium text-white">What does Vgen do?</dt>
              <dd className="mt-2 text-white/60 leading-relaxed">
                We&apos;re a newly launched studio in Goa offering web
                development, AI agent automation, and content creation for
                startups and brands.
              </dd>
            </div>
            <div>
              <dt className="text-lg font-medium text-white">
                Is the portfolio client work?
              </dt>
              <dd className="mt-2 text-white/60 leading-relaxed">
                Not yet. Everything shown is a personal project from the team—
                proof of craft while we take on first clients. Real client work
                will be published as we ship it.
              </dd>
            </div>
            <div>
              <dt className="text-lg font-medium text-white">
                Where is Vgen based?
              </dt>
              <dd className="mt-2 text-white/60 leading-relaxed">
                Goa, India. We work with partners across India and worldwide.
              </dd>
            </div>
            <div>
              <dt className="text-lg font-medium text-white">
                How do I start a project?
              </dt>
              <dd className="mt-2 text-white/60 leading-relaxed">
                Message us on WhatsApp at +91 84210 12788 or email{" "}
                <a
                  href="mailto:support@vgen.studio"
                  className="text-white/80 underline-offset-2 hover:underline"
                >
                  support@vgen.studio
                </a>
                . We&apos;re actively looking for first partners.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* SECTION 5: Agency Pillars Timeline Section (Dark background for glowing beam contrast) */}
      <section
        id="expertise"
        ref={servicesSectionRef}
        className="cv-auto w-full bg-[#0a0a0a] text-white relative py-24 md:py-48 select-none overflow-hidden"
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
