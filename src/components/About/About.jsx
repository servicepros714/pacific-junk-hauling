import business from "../../data/business";
import styles from "./About.module.css";

export default function About() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.visual} aria-hidden="true">
          <div className={styles.visualCard}>
            <span className={styles.visualYear}>Since {business.founded}</span>
            <span className={styles.visualText}>Proudly serving South Orange County</span>
          </div>
        </div>

        <div className={styles.copy}>
          <span className="eyebrow">About Us</span>
          <h2 className={styles.title}>Built by locals, for locals</h2>
          <p className={styles.paragraph}>
            Pacific Junk Hauling started with one truck and a simple idea: junk removal shouldn't be
            complicated or expensive. Since {business.founded}, we've grown into a trusted local crew
            serving homeowners, landlords, and businesses across {business.primaryServiceArea}.
          </p>
          <p className={styles.paragraph}>
            We show up on time, quote you fairly, and treat your property like it's our own. Whether
            it's a single couch or a full estate cleanout, our goal is the same: get it done right, the
            first time.
          </p>
        </div>
      </div>
    </section>
  );
}
