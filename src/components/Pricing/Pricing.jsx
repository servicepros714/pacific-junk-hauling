import { Link } from "react-router-dom";
import business from "../../data/business";
import styles from "./Pricing.module.css";

export default function Pricing() {
  return (
    <section className={styles.section} id="pricing">
      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow">Pricing</span>
          <h2 className={styles.title}>Simple, upfront pricing</h2>
        </div>

        <div className={styles.card}>
          <ul className={styles.list}>
            {business.pricing.points.map((point) => (
              <li key={point} className={styles.item}>
                <span className={styles.check} aria-hidden="true">✓</span>
                <span className={styles.itemText}>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.ctaWrap}>
          <Link to="/get-estimate" className="btn btn-primary">
            Get My Exact Quote
          </Link>
        </div>
      </div>
    </section>
  );
}