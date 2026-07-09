import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/HeroSection/ScrollReveal";
import PillarsSection from "@/components/PillarsSection";
import { CtaBand } from "@/components/site";
import { SERVICES, SITE } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Vgen services: web development, AI agent automation, and content creation. Newly launched studio in Goa, India.",
  alternates: { canonical: "/services" },
};

export default function ServicesIndexPage() {
  const list = Object.values(SERVICES);

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen">
      <header className="px-4 md:px-12 lg:px-24 pt-16 md:pt-24 pb-12 max-w-[1200px] mx-auto">
        <p className="font-sans text-[13px] uppercase tracking-[0.15em] text-white/40 mb-4">
          What we do
        </p>
        <h1 className="text-4xl md:text-6xl font-light font-serif-headline tracking-wide mb-6">
          Services built for <span className="italic text-white/80">ambitious brands</span>
        </h1>
        <p className="max-w-2xl text-white/55 font-sans text-base md:text-lg leading-relaxed">
          Three pillars—web, AI automation, and content. {SITE.launchNote}
        </p>
      </header>

      <section className="px-4 md:px-12 lg:px-24 pb-8">
        <div className="max-w-3xl mx-auto text-center text-[clamp(22px,2.8vw,36px)] leading-[1.4] font-serif-headline text-white/90 py-8">
          <ScrollReveal
            baseOpacity={0.1}
            enableBlur
            baseRotation={0}
            blurStrength={5}
          >
            {
              "We don't just build websites; we engineer digital ecosystems—and we're ready for our first partners."
            }
          </ScrollReveal>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 md:px-12 lg:px-24 pb-20 grid gap-6 md:grid-cols-3">
        {list.map((s) => (
          <Link
            key={s.slug}
            href={s.href}
            className="rounded-2xl border border-white/10 bg-[#111] p-8 hover:border-white/25 transition-colors group"
          >
            <p
              className="font-sans text-[11px] uppercase tracking-[0.18em] mb-4"
              style={{ color: s.color }}
            >
              {s.eyebrow}
            </p>
            <h2 className="font-serif-headline text-2xl md:text-3xl font-light mb-3 group-hover:tracking-wide transition-all">
              {s.shortTitle}
            </h2>
            <p className="text-sm text-white/50 leading-relaxed font-sans">
              {s.description}
            </p>
          </Link>
        ))}
      </section>

      {/* Same pillars visual language as homepage */}
      <PillarsSection linkToServices />

      <CtaBand />
    </div>
  );
}
