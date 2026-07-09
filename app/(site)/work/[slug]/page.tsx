import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollReveal from "@/components/HeroSection/ScrollReveal";
import { CtaBand, YoutubeSlot } from "@/components/site";
import { CASE_STUDIES } from "@/lib/site-content";

export function generateStaticParams() {
  return CASE_STUDIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find((s) => s.slug === slug);
  if (!study) return {};

  return {
    title: `${study.title} — Personal Project`,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      title: `${study.title} | Vgen personal project`,
      description: study.summary,
      url: `/work/${study.slug}`,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = CASE_STUDIES.find((s) => s.slug === slug);
  if (!study) notFound();

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen">
      <header className="px-4 md:px-12 lg:px-24 pt-16 md:pt-24 pb-10 max-w-[1200px] mx-auto">
        <p className="font-sans text-[13px] uppercase tracking-[0.15em] text-white/40 mb-4">
          {study.projectType} · {study.category} · {study.year}
        </p>
        <h1 className="text-4xl md:text-6xl font-light font-serif-headline tracking-wide mb-6">
          {study.title}
        </h1>
        <p className="max-w-2xl text-white/55 font-sans text-base md:text-lg leading-relaxed">
          {study.summary}
        </p>
      </header>

      <section className="max-w-[1200px] mx-auto px-4 md:px-12 lg:px-24 pb-16">
        <YoutubeSlot title={study.title} youtubeId={study.youtubeId} />
        <div className="flex flex-wrap gap-3 mt-6 items-center">
          <span className="text-[10px] uppercase tracking-[0.16em] px-3 py-1.5 rounded-full border border-white/15 text-white/55">
            {study.projectType}
          </span>
          <span className="text-[10px] uppercase tracking-[0.16em] px-3 py-1.5 rounded-full border border-white/15 text-white/55">
            Stack: {study.stack.join(" · ")}
          </span>
          {study.liveUrl ? (
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-white text-black text-[11px] font-semibold uppercase tracking-[0.16em] px-5 py-3 hover:bg-white/90"
            >
              View live demo
            </a>
          ) : (
            <span className="text-xs text-white/35 font-sans">
              Live URL not applicable · video embed when ID is set
            </span>
          )}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 md:px-12 py-8 space-y-12">
        <div>
          <h2 className="font-sans text-[13px] uppercase tracking-[0.15em] text-white/40 mb-4">
            What we were solving
          </h2>
          <p className="text-lg md:text-xl leading-relaxed text-white/70 font-serif-headline">
            {study.challenge}
          </p>
        </div>
        <div>
          <h2 className="font-sans text-[13px] uppercase tracking-[0.15em] text-white/40 mb-4">
            How we approached it
          </h2>
          <p className="text-lg md:text-xl leading-relaxed text-white/70 font-serif-headline">
            {study.solution}
          </p>
        </div>
        <div>
          <h2 className="font-sans text-[13px] uppercase tracking-[0.15em] text-white/40 mb-4">
            What this shows
          </h2>
          <ul className="space-y-3 font-sans text-white/60">
            {study.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span className="text-white/25">—</span>
                {h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto text-center text-[clamp(20px,2.5vw,30px)] leading-[1.45] font-serif-headline text-white/90">
          <ScrollReveal
            baseOpacity={0.15}
            enableBlur
            baseRotation={0}
            blurStrength={4}
          >
            {
              "Personal project from the Vgen team—craft study while we launch for first clients."
            }
          </ScrollReveal>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 md:px-12 lg:px-24 pb-16">
        <p className="font-sans text-[13px] uppercase tracking-[0.15em] text-white/40 mb-8">
          More personal projects
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CASE_STUDIES.filter((s) => s.slug !== study.slug)
            .slice(0, 3)
            .map((s) => (
              <Link
                key={s.slug}
                href={`/work/${s.slug}`}
                className="block rounded-2xl border border-white/10 bg-[#111] p-6 hover:border-white/25 transition-colors"
              >
                <p className="text-[11px] uppercase tracking-[0.14em] text-white/35 mb-2">
                  {s.projectType}
                </p>
                <h3 className="font-serif-headline text-xl mb-2">{s.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed line-clamp-3">
                  {s.summary}
                </p>
              </Link>
            ))}
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
