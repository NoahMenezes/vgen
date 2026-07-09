import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ScrollReveal from "@/components/HeroSection/ScrollReveal";
import { CtaBand, FaqList } from "@/components/site";
import { SERVICES, type ServiceSlug } from "@/lib/site-content";

const SLUGS = Object.keys(SERVICES) as ServiceSlug[];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES[slug as ServiceSlug];
  if (!service) return {};

  return {
    title: service.title,
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: { canonical: service.href },
    openGraph: {
      title: service.title,
      description: service.metaDescription,
      url: service.href,
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES[slug as ServiceSlug];
  if (!service) notFound();

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen">
      <header className="px-4 md:px-12 lg:px-24 pt-16 md:pt-24 pb-12 max-w-[1200px] mx-auto">
        <p
          className="font-sans text-[13px] uppercase tracking-[0.15em] mb-4"
          style={{ color: service.color }}
        >
          {service.eyebrow}
        </p>
        <h1 className="text-4xl md:text-6xl font-light font-serif-headline tracking-wide mb-6">
          {service.title}
        </h1>
        <p className="max-w-2xl text-white/55 font-sans text-base md:text-lg leading-relaxed">
          {service.description}
        </p>
      </header>

      <section className="px-4 md:px-12 lg:px-24 py-12">
        <div className="max-w-3xl mx-auto text-center text-[clamp(22px,2.8vw,36px)] leading-[1.4] font-serif-headline text-white/90">
          <ScrollReveal
            baseOpacity={0.1}
            enableBlur
            baseRotation={0}
            blurStrength={5}
          >
            {service.pillars[0]?.body ?? service.description}
          </ScrollReveal>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 md:px-12 lg:px-24 py-16">
        <p className="font-sans text-[13px] uppercase tracking-[0.15em] text-white/40 mb-4">
          How we help
        </p>
        <h2 className="text-3xl md:text-4xl font-light font-serif-headline mb-10">
          What you get
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {service.pillars.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-white/10 bg-[#111] p-6"
            >
              <h3 className="font-serif-headline text-xl mb-3">{p.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed font-sans">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 md:px-12 lg:px-24 py-16">
        <p className="font-sans text-[13px] uppercase tracking-[0.15em] text-white/40 mb-4">
          Deliverables
        </p>
        <h2 className="text-3xl md:text-4xl font-light font-serif-headline mb-8">
          Typical outcomes
        </h2>
        <ul className="space-y-3 font-sans text-white/65 max-w-2xl">
          {service.outcomes.map((item) => (
            <li key={item} className="flex gap-3">
              <span style={{ color: service.color }}>—</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 md:px-12 lg:px-24 py-16">
        <p className="font-sans text-[13px] uppercase tracking-[0.15em] text-white/40 mb-4">
          Process
        </p>
        <h2 className="text-3xl md:text-4xl font-light font-serif-headline mb-10">
          How we work
        </h2>
        <div className="grid gap-10 md:grid-cols-2">
          {service.process.map((step) => (
            <div
              key={step.step}
              className="border-t border-white/10 pt-6"
            >
              <span
                className="font-serif-headline text-3xl italic block mb-2"
                style={{ color: service.color }}
              >
                {step.step}
              </span>
              <h3 className="font-serif-headline text-2xl mb-2">{step.title}</h3>
              <p className="text-white/50 font-sans leading-relaxed">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 md:px-12 py-16">
        <p className="font-sans text-[13px] uppercase tracking-[0.15em] text-white/40 mb-4">
          FAQ
        </p>
        <h2 className="text-3xl md:text-4xl font-light font-serif-headline mb-8">
          Common questions
        </h2>
        <FaqList items={service.faqs} />
      </section>

      <CtaBand
        title={`Talk to us about ${service.shortTitle.toLowerCase()}`}
        text="We're launching and taking first projects—share goals and timeline."
      />
    </div>
  );
}
