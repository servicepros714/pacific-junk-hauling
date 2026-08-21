import business from "../../data/business";
import styles from "./Reviews.module.css";

export default function Reviews() {
  return (
    <section className={styles.section} id="reviews">
      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow">Reviews</span>
          <h2 className={styles.title}>What {business.primaryServiceArea} is saying</h2>
        </div>

        <div className={styles.grid}>
          {business.reviews.map((r) => (
            <div key={r.name} className={styles.card}>
              <div className={styles.stars} aria-label={`${r.rating} out of 5 stars`}>
                {"★".repeat(r.rating)}
              </div>
              <p className={styles.text}>&ldquo;{r.text}&rdquo;</p>
              <div className={styles.author}>
                <span className={styles.name}>{r.name}</span>
                <span className={styles.area}>{r.area}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
