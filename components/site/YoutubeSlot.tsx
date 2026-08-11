"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import styles from "./site.module.css";

type Props = {
  title: string;
  youtubeId: string | null;
};

export default function YoutubeSlot({ title, youtubeId }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (youtubeId) {
    if (isPlaying) {
      return (
        <div className={styles.videoFrame}>
          <iframe
            title={title}
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&autoplay=1`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      );
    }

    const thumbnailSrc = `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;

    return (
      <div className={styles.videoFrame}>
        <div
          onClick={() => setIsPlaying(true)}
          className="relative w-full h-full flex flex-col items-center justify-center cursor-pointer select-none group overflow-hidden"
          style={{ height: "100%" }}
        >
          {/* Next.js Image for proper lazy-loading and caching instead of
              a CSS background-image that the browser cannot lazy-load. */}
          <Image
            src={thumbnailSrc}
            alt={title}
            fill
            unoptimized  // external domain — bypass Next.js image optimisation
            loading="lazy"
            className="object-cover"
            style={{ filter: "brightness(0.45)" }}
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60 pointer-events-none" />
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/5 transition-transform duration-300 group-hover:scale-110 group-hover:bg-white/10 group-hover:border-white/40 z-10">
            <Play className="h-7 w-7 text-white/70 group-hover:text-white transition-colors" fill="currentColor" />
          </div>
          <span className="mt-4 text-white/90 font-serif-headline text-lg md:text-xl drop-shadow-md z-10 transition-transform duration-300 group-hover:translate-y-[-2px]">
            {title}
          </span>
          <span className="text-white/45 text-xs tracking-wider font-sans z-10 mt-1">
            Click to watch showcase video
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.videoFrame}>
      <div
        className={styles.placeholderBox}
        style={{
          height: "100%",
          border: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: "0.5rem",
        }}
      >
        <span
          style={{
            color: "rgba(255,255,255,0.75)",
            fontFamily: "var(--font-serif-headline)",
          }}
        >
          {title}
        </span>
        <span>Personal project · YouTube ID pending — add when published</span>
      </div>
    </div>
  );
}
