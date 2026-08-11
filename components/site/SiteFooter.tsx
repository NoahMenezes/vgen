import Link from "next/link";
import { SERVICES, SITE } from "@/lib/site-content";
import styles from "./site.module.css";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        <div>
          <div className={styles.footerBrand}>Vgen</div>
          <p className={styles.footerMuted}>
            Newly launched studio in {SITE.location}. Web, AI automation, and
            content—portfolio of personal projects while we take first clients.
          </p>
        </div>

        <div>
          <span className={styles.footerLabel}>Explore</span>
          <ul className={styles.footerList}>
            <li>
              <Link href="/work" prefetch={false}>Work</Link>
            </li>
            <li>
              <Link href="/about" prefetch={false}>About</Link>
            </li>
            <li>
              <Link href="/faq" prefetch={false}>FAQ</Link>
            </li>
            <li>
              <Link href="/contact" prefetch={false}>Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <span className={styles.footerLabel}>Services</span>
          <ul className={styles.footerList}>
            {Object.values(SERVICES).map((s) => (
              <li key={s.slug}>
                <Link href={s.href} prefetch={false}>{s.shortTitle}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <span className={styles.footerLabel}>Connect</span>
          <ul className={styles.footerList}>
            <li>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {SITE.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={SITE.youtube} target="_blank" rel="noopener noreferrer">
                YouTube
              </a>
            </li>
            <li>
              <a href={SITE.social.linkedin}>LinkedIn (placeholder)</a>
            </li>
            <li>
              <a href={SITE.social.instagram}>Instagram (placeholder)</a>
            </li>
            <li>
              <a href={SITE.social.x}>X (placeholder)</a>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <span>
          © {year} Vgen. {SITE.location}.
        </span>
        <span style={{ display: "flex", gap: "1.25rem" }}>
          <Link href="/privacy" prefetch={false}>Privacy</Link>
          <Link href="/terms" prefetch={false}>Terms</Link>
        </span>
      </div>
    </footer>
  );
}
