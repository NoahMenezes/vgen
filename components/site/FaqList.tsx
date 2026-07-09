import styles from "./site.module.css";

type Item = { q: string; a: string };

export default function FaqList({ items }: { items: Item[] }) {
  return (
    <div>
      {items.map((item) => (
        <div key={item.q} className={styles.faqItem}>
          <h3 className={styles.faqQ}>{item.q}</h3>
          <p className={styles.faqA}>{item.a}</p>
        </div>
      ))}
    </div>
  );
}
