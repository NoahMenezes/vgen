"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AGENCY_PILLARS } from "@/lib/site-content";
import { useResponsive } from "@/hooks/useResponsive";

type Props = {
  /** When true, titles link to service pages */
  linkToServices?: boolean;
  id?: string;
};

/** Expertise pillars matching homepage visual language. */
export default function PillarsSection({
  linkToServices = true,
  id = "expertise",
}: Props) {
  const { isMobile } = useResponsive();

  return (
    <section
      id={id}
      className="w-full bg-[#0a0a0a] text-white relative py-24 md:py-48 select-none"
    >
      <div className="w-full max-w-[1200px] mx-auto flex flex-col items-center mb-12 md:mb-24 relative z-10 px-4">
        <h3 className="font-sans text-[13px] uppercase tracking-[0.15em] text-white/40 mb-4">
          Agency Pillars
        </h3>
        <h2 className="text-4xl md:text-5xl font-light font-serif-headline tracking-wide text-center">
          Our Core <span className="italic text-white/80">Expertise</span>
        </h2>
      </div>

      <div className="max-w-[1200px] mx-auto w-full px-6 md:px-16 relative z-10">
        <div className="flex flex-col gap-20 md:gap-28 items-center text-center">
          {AGENCY_PILLARS.map((pillar) => {
            const title = (
              <h4
                className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tighter font-bold leading-[1.1]"
                style={{
                  color: pillar.color,
                  textShadow: `0 0 25px ${pillar.color}80`,
                }}
              >
                {pillar.title}
              </h4>
            );

            return (
              <motion.div
                key={pillar.num}
                initial={{
                  opacity: 0,
                  y: isMobile ? 30 : 60,
                  filter: "blur(10px)",
                }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: isMobile ? "-40px" : "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="flex flex-col items-center w-full max-w-3xl"
              >
                <span
                  className="font-serif-headline text-3xl italic mb-2 drop-shadow-md"
                  style={{ color: pillar.color }}
                >
                  {pillar.num}
                </span>
                {linkToServices ? (
                  <Link href={pillar.href} className="hover:opacity-90 transition-opacity">
                    {title}
                  </Link>
                ) : (
                  title
                )}
                <p className="font-sans text-base sm:text-lg md:text-xl lg:text-2xl text-white/80 font-medium max-w-2xl leading-relaxed mt-4 md:mt-6 drop-shadow-sm px-2 md:px-0">
                  {pillar.content}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
