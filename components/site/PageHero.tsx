import type { ReactNode } from "react";
import styles from "./site.module.css";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  lead?: string;
};

export default function PageHero({ eyebrow, title, lead }: Props) {
  return (
    <header className={styles.pageHero}>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <h1 className={styles.pageTitle}>{title}</h1>
      {lead ? <p className={styles.lead}>{lead}</p> : null}
    </header>
  );
}
