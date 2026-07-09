import styles from "./site.module.css";

type Props = {
  title: string;
  youtubeId: string | null;
};

export default function YoutubeSlot({ title, youtubeId }: Props) {
  if (youtubeId) {
    return (
      <div className={styles.videoFrame}>
        <iframe
          title={title}
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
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
