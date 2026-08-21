import business from "../../data/business";
import styles from "./BeforeAfter.module.css";

export default function BeforeAfter() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow">Real Results</span>
          <h2 className={styles.title}>See the difference we make</h2>
        </div>

        <div className={styles.grid}>
          {business.beforeAfter.map((item) =>
            item.image ? (
              <div key={item.id} className={styles.card}>
                <img src={item.image} alt={`Before and after: ${item.label}`} className={styles.image} />
                <span className={styles.cardLabel}>{item.label}</span>
              </div>
            ) : (
              <div key={item.id} className={styles.card}>
                <div className={styles.imagePlaceholder} aria-hidden="true">
                  <span>Before / After</span>
                </div>
                <span className={styles.cardLabel}>{item.label}</span>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}