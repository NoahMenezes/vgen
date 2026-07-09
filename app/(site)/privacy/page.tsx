import type { Metadata } from "next";
import { PageHero, siteStyles } from "@/components/site";
import { SITE } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for vgen.studio — how Vgen handles information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        lead="Draft privacy notes for a newly launched studio. Replace with counsel-reviewed language before heavy marketing."
      />

      <section className={`${siteStyles.section} ${siteStyles.sectionNarrow}`}>
        <div className={siteStyles.prose}>
          <p>
            <strong>Last updated:</strong> PLACEHOLDER DATE
          </p>
          <h2>Who we are</h2>
          <p>
            Vgen (“we”, “us”) operates {SITE.domain}. Contact:{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Location:{" "}
            {SITE.location}.
          </p>
          <h2>Information we collect</h2>
          <p>
            PLACEHOLDER — Describe form fields (name, email, phone, message),
            analytics tools, cookies, and server logs.
          </p>
          <h2>How we use information</h2>
          <p>
            PLACEHOLDER — Responding to inquiries, delivering services,
            improving the website, and legal compliance.
          </p>
          <h2>Sharing</h2>
          <p>
            PLACEHOLDER — Processors (hosting, analytics, messaging). We do not
            sell personal information.
          </p>
          <h2>Retention</h2>
          <p>PLACEHOLDER — Retention periods for inquiry and project data.</p>
          <h2>Your rights</h2>
          <p>
            PLACEHOLDER — Access, correction, deletion, and contact process for
            privacy requests (especially if GDPR/DPDP applies).
          </p>
          <h2>Contact</h2>
          <p>
            Privacy questions:{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </div>
      </section>
    </>
  );
}
