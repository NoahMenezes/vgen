"use client";

/**
 * HoverPrefetchLink — Next.js 16 App Router aware link component.
 *
 * Disables eager viewport-based prefetching (prefetch={false}) and only
 * triggers a prefetch when the user hovers/focuses, targeting resources
 * the user is actually likely to consume. This reduces cold-load
 * network cost without sacrificing navigation speed.
 */
import Link, { type LinkProps } from "next/link";
import { useState } from "react";

type Props = LinkProps & {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  "aria-label"?: string;
};

export default function HoverPrefetchLink({
  href,
  children,
  className,
  style,
  "aria-label": ariaLabel,
  ...rest
}: Props) {
  const [active, setActive] = useState(false);

  return (
    <Link
      href={href}
      prefetch={active ? null : false}
      onMouseEnter={() => setActive(true)}
      onFocus={() => setActive(true)}
      className={className}
      style={style}
      aria-label={ariaLabel}
      {...rest}
    >
      {children}
    </Link>
  );
}
