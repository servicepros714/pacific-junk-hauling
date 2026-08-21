import { Link } from "react-router-dom";
import business from "../../data/business";
import styles from "./FinalCTA.module.css";

export default function FinalCTA() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <h2 className={styles.title}>Ready to clear the clutter?</h2>
        <p className={styles.sub}>
          Get a free, no-obligation estimate in minutes. Same-day service available across{" "}
          {business.primaryServiceArea}.
        </p>
        <div className={styles.ctaRow}>
          <Link to="/get-estimate" className={`btn btn-primary ${styles.cta}`}>
            Get Your Free Estimate
          </Link>
          <a href={business.phoneHref} className={`btn btn-secondary ${styles.cta}`}>
            Call {business.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
