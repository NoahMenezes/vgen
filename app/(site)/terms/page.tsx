import type { Metadata } from "next";
import { PageHero, siteStyles } from "@/components/site";
import { SITE } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for vgen.studio and Vgen engagements.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        lead="Placeholder terms. Replace with counsel-reviewed language before formal client contracting on this site."
      />

      <section className={`${siteStyles.section} ${siteStyles.sectionNarrow}`}>
        <div className={siteStyles.prose}>
          <p>
            <strong>Last updated:</strong> PLACEHOLDER DATE
          </p>
          <h2>Agreement</h2>
          <p>
            By using {SITE.domain} you agree to these terms. Project work is
            governed by a separate proposal or statement of work.
          </p>
          <h2>Services</h2>
          <p>
            PLACEHOLDER — Description of web, AI automation, and content
            services offered at a high level.
          </p>
          <h2>Intellectual property</h2>
          <p>
            PLACEHOLDER — Ownership of pre-existing IP vs deliverables after
            payment.
          </p>
          <h2>Acceptable use</h2>
          <p>
            PLACEHOLDER — No unlawful use of the site; no attempts to disrupt
            services.
          </p>
          <h2>Disclaimers</h2>
          <p>
            PLACEHOLDER — Site content is informational; warranties limited as
            permitted by law.
          </p>
          <h2>Limitation of liability</h2>
          <p>PLACEHOLDER — Liability caps appropriate for your jurisdiction.</p>
          <h2>Contact</h2>
          <p>
            Questions: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </div>
      </section>
    </>
  );
}
