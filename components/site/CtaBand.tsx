import Link from "next/link";
import { SITE } from "@/lib/site-content";
import styles from "./site.module.css";

type Props = {
  title?: string;
  text?: string;
};

export default function CtaBand({
  title = "Be among our first clients",
  text = "Vgen is launching now. Tell us about web, AI automation, or content—we reply on WhatsApp or email within one business day.",
}: Props) {
  return (
    <div className={styles.ctaBand}>
      <div>
        <h2 className={styles.ctaBandTitle}>{title}</h2>
        <p className={styles.ctaBandText}>{text}</p>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
        <Link href="/contact" prefetch={false} className={styles.cta}>
          Contact us
        </Link>
        <a
          href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi there! I'm interested in your services.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.navLink}
          style={{
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: 999,
            padding: "0.7rem 1.1rem",
            color: "#fff",
          }}
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
