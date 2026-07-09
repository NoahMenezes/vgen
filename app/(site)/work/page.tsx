import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/HeroSection/ScrollReveal";
import { CtaBand, YoutubeSlot } from "@/components/site";
import { CASE_STUDIES, SITE } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Personal projects from the Vgen team—web experiments and content production. Studio launch portfolio while we take on first clients.",
  alternates: { canonical: "/work" },
};

const LABELS: Record<string, string> = {
  web: "Web",
  content: "Content",
  ai: "AI",
};

export default function WorkPage() {
  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen">
      <header className="px-4 md:px-12 lg:px-24 pt-16 md:pt-24 pb-12 max-w-[1200px] mx-auto">
        <p className="font-sans text-[13px] uppercase tracking-[0.15em] text-white/40 mb-4">
          Portfolio · Personal projects
        </p>
        <h1 className="text-4xl md:text-6xl font-light font-serif-headline tracking-wide mb-6">
          Selected <span className="italic text-white/80">work</span>
        </h1>
        <p className="max-w-2xl text-white/55 font-sans text-base md:text-lg leading-relaxed">
          {SITE.launchNote} Double-click live web demos where available; content
          pieces embed from YouTube.
        </p>
      </header>

      <section className="w-full px-4 md:px-12 lg:px-24 pb-8">
        <div className="max-w-3xl mx-auto text-center text-[clamp(22px,2.8vw,36px)] leading-[1.4] font-serif-headline text-white/90 py-12">
          <ScrollReveal
            baseOpacity={0.1}
            enableBlur
            baseRotation={0}
            blurStrength={5}
          >
            {
              "Craft before clients—each piece below is a personal build that shows how we design, ship, and tell stories."
            }
          </ScrollReveal>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 md:px-12 lg:px-24 pb-24 space-y-24">
        {CASE_STUDIES.map((study, i) => (
          <article
            key={study.slug}
            className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center"
          >
            <div className={i % 2 === 1 ? "lg:order-2" : undefined}>
              <YoutubeSlot title={study.title} youtubeId={study.youtubeId} />
            </div>
            <div className={i % 2 === 1 ? "lg:order-1" : undefined}>
              <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-white/40 mb-3">
                {LABELS[study.category]} · {study.projectType} · {study.year}
              </p>
              <h2 className="text-3xl md:text-4xl font-light font-serif-headline mb-4">
                {study.title}
              </h2>
              <p className="text-white/55 font-sans leading-relaxed mb-6">
                {study.summary}
              </p>
              <ul className="space-y-2 mb-8 font-sans text-sm text-white/45">
                {study.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="text-white/25">—</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={`/work/${study.slug}`}
                  className="inline-flex items-center justify-center rounded-full bg-white text-black text-[11px] font-semibold uppercase tracking-[0.16em] px-5 py-3 hover:bg-white/90 transition-colors"
                >
                  Project notes
                </Link>
                {study.liveUrl ? (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-white/20 text-white text-[11px] font-semibold uppercase tracking-[0.16em] px-5 py-3 hover:border-white/40 transition-colors"
                  >
                    Live demo
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </section>

      <CtaBand
        title="Want this level of craft for your brand?"
        text="We're open for first client projects—web, AI automation, or content."
      />
    </div>
  );
}
