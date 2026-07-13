"use client";

import { useState } from "react";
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

    const thumbnailSrc = `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`;

    return (
      <div className={styles.videoFrame}>
        <div
          onClick={() => setIsPlaying(true)}
          className="relative w-full h-full flex flex-col items-center justify-center cursor-pointer select-none group overflow-hidden bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.7)), url(${thumbnailSrc})`,
            height: "100%",
          }}
        >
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
