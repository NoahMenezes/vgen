import type { Metadata } from "next";
import AboutSection from "@/components/AboutSection";
import TeamGrid from "@/components/TeamGrid";
import ScrollReveal from "@/components/HeroSection/ScrollReveal";
import { CtaBand } from "@/components/site";
import { SITE } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Vgen—newly launched digital production studio in Goa. Web, AI automation, and content. Portfolio of personal projects while we take first clients.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      {/* Same AboutSection component as homepage */}
      <AboutSection />

      <section className="w-full bg-[#0a0a0a] text-white py-16 md:py-24 px-4 md:px-12 lg:px-24">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <p className="font-sans text-[13px] uppercase tracking-[0.15em] text-white/40">
            Studio launch
          </p>
          <div className="text-[clamp(20px,2.5vw,32px)] leading-[1.45] font-serif-headline text-white/90">
            <ScrollReveal
              baseOpacity={0.15}
              enableBlur
              baseRotation={0}
              blurStrength={4}
            >
              {SITE.launchNote}
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section
        id="team"
        className="w-full bg-[#0a0a0a] text-white pt-16 md:pt-24 pb-24 md:pb-32 px-4 md:px-12 lg:px-24 flex flex-col items-center"
      >
        <div className="w-full max-w-[1200px] flex justify-start mb-12">
          <h3 className="font-sans text-[13px] uppercase tracking-[0.15em] text-white/40">
            Our Team
          </h3>
        </div>
        <ScrollReveal baseOpacity={0} enableBlur blurStrength={8} baseRotation={2}>
          <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-light font-serif-headline tracking-wide text-white">
              Meet the <span className="italic text-white/80">Minds</span>
            </h2>
          </div>
        </ScrollReveal>
        {/* Same TeamGrid as homepage */}
        <TeamGrid className="mt-4" />
      </section>

      <div className="bg-[#0a0a0a] pb-8">
        <CtaBand />
      </div>
    </>
  );
}
