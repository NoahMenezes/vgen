"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import FlowingMenu from "@/components/FlowingMenu/FlowingMenu";
import { NAV_LINKS, SITE } from "@/lib/site-content";
import styles from "./StudioNav.module.css";

const MENU_PLACEHOLDER =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect fill="#1a1a1a" width="600" height="400"/><text x="50%" y="50%" fill="#666" font-family="system-ui,sans-serif" font-size="24" text-anchor="middle" dy=".3em">Vgen</text></svg>`
  );

const MENU_ITEMS = NAV_LINKS.map((link) => ({
  link: link.href,
  text: link.label,
  image: MENU_PLACEHOLDER,
}));

type Props = {
  /** When false, logo/burger stay hidden (home intro loading). Default true. */
  visible?: boolean;
};

export default function StudioNav({ visible = true }: Props) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  // useTransition marks the navigation as non-urgent, keeping the old UI
  // interactive while Next.js fetches/renders the new route segment.
  const [, startTransition] = useTransition();

  useEffect(() => {
    document.body.classList.toggle("scroll-locked", isMenuOpen);
    return () => document.body.classList.remove("scroll-locked");
  }, [isMenuOpen]);

  // Close overlay after client navigation
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const handleItemClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: string
  ) => {
    e.preventDefault();
    setIsMenuOpen(false);
    if (link === pathname) return;
    // Wrap in startTransition so the current page stays interactive
    // while the new route is being fetched/rendered.
    startTransition(() => {
      router.push(link);
    });
  };

  return (
    <>
      <Link
        href="/"
        className={`${styles.brandMark} ${
          visible
            ? "opacity-100"
            : "opacity-0 pointer-events-none"
        }`}
        style={{
          fontSize: "var(--logo-size)",
          top: "var(--logo-offset)",
          left: "var(--logo-offset)",
        }}
        aria-label="Vgen home"
        prefetch={false}
      >
        Vgen
      </Link>

      <button
        type="button"
        onClick={() => setIsMenuOpen((v) => !v)}
        className={`${styles.burgerButton} ${isMenuOpen ? styles.open : ""} ${
          visible
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
        style={{
          top: "var(--logo-offset)",
          right: "var(--logo-offset)",
        }}
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={isMenuOpen}
      >
        <span className={styles.burgerLine1} />
        <span className={styles.burgerLine2} />
        <span className={styles.burgerLine3} />
      </button>

      <nav
        className={`${styles.menuOverlay} ${
          isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        aria-label="Primary"
        aria-hidden={!isMenuOpen}
      >
        <div className={styles.menuHeader} />

        <div
          style={{
            flex: 1,
            position: "relative",
            width: "100%",
            minHeight: "300px",
          }}
        >
          <FlowingMenu
            items={MENU_ITEMS}
            speed={15}
            textColor="#ffffff"
            bgColor="transparent"
            marqueeBgColor="#ffffff"
            marqueeTextColor="#0a0a0a"
            borderColor="rgba(255,255,255,0.1)"
            onItemClick={handleItemClick}
          />
        </div>

        <div className={styles.menuFooter}>
          <span className={styles.supportLabel}>Need Support?</span>
          <a href={`mailto:${SITE.email}`} className={styles.supportEmail}>
            {SITE.email}
          </a>
        </div>
      </nav>
    </>
  );
}
