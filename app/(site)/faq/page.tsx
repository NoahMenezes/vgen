import type { Metadata } from "next";
import ScrollReveal from "@/components/HeroSection/ScrollReveal";
import { CtaBand, FaqList } from "@/components/site";
import { GLOBAL_FAQS, SERVICES, SITE } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "FAQ about Vgen—newly launched Goa studio, personal portfolio work, services, and how to start a project.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const serviceFaqs = Object.values(SERVICES).flatMap((s) =>
    s.faqs.map((f) => ({
      q: `[${s.shortTitle}] ${f.q}`,
      a: f.a,
    }))
  );

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen">
      <header className="px-4 md:px-12 lg:px-24 pt-16 md:pt-24 pb-12 max-w-[1200px] mx-auto">
        <p className="font-sans text-[13px] uppercase tracking-[0.15em] text-white/40 mb-4">
          FAQ
        </p>
        <h1 className="text-4xl md:text-6xl font-light font-serif-headline tracking-wide mb-6">
          Questions, <span className="italic text-white/80">answered</span>
        </h1>
        <p className="max-w-2xl text-white/55 font-sans text-base md:text-lg leading-relaxed">
          {SITE.launchNote}
        </p>
      </header>

      <section className="px-4 py-8">
        <div className="max-w-3xl mx-auto text-center text-[clamp(20px,2.5vw,30px)] leading-[1.45] font-serif-headline text-white/90">
          <ScrollReveal
            baseOpacity={0.15}
            enableBlur
            baseRotation={0}
            blurStrength={4}
          >
            {
              "Honest answers for founders evaluating a newly launched studio."
            }
          </ScrollReveal>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 md:px-12 py-12">
        <p className="font-sans text-[13px] uppercase tracking-[0.15em] text-white/40 mb-6">
          General
        </p>
        <FaqList items={GLOBAL_FAQS} />
      </section>

      <section className="max-w-3xl mx-auto px-4 md:px-12 py-12 pb-20">
        <p className="font-sans text-[13px] uppercase tracking-[0.15em] text-white/40 mb-6">
          By service
        </p>
        <h2 className="text-3xl font-light font-serif-headline mb-8">
          Web · AI · Content
        </h2>
        <FaqList items={serviceFaqs} />
      </section>

      <CtaBand />
    </div>
  );
}
