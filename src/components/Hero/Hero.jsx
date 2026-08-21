import { Link } from "react-router-dom";
import business from "../../data/business";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.glow} aria-hidden="true" />

      <svg className={styles.wave} viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0,90 C220,20 380,150 620,70 C860,-10 1040,140 1440,50 L1440,200 L0,200 Z"
          fill="rgba(79,168,221,0.28)"
        />
        <path
          d="M0,130 C260,70 460,190 720,120 C980,50 1180,170 1440,110 L1440,200 L0,200 Z"
          fill="rgba(234,246,252,0.9)"
        />
        <path
          d="M0,150 C260,110 460,190 720,150 C980,110 1180,190 1440,150 L1440,200 L0,200 Z"
          fill="var(--white)"
        />
      </svg>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>Mission Viejo, CA · Licensed &amp; Insured</span>
          <h1 className={styles.headline}>
            We Haul It All.
            <br />
            <span className={styles.headlineAccent}>You Relax.</span>
          </h1>
          <p className={styles.sub}>
            Same day junk removal for homes and businesses across {business.primaryServiceArea}.
            Point at what needs to go, our crew does the rest.
          </p>
          <div className={styles.ctaRow}>
            <Link to="/get-estimate" className={`btn btn-primary ${styles.ctaPrimary}`}>
              Get Your Free Estimate
            </Link>
            <a href={business.phoneHref} className={`btn btn-ghost-light ${styles.ctaSecondary}`}>
              Call {business.phone}
            </a>
          </div>

          <div className={styles.badges}>
            {business.trustBadges.map((b) => (
              <span key={b} className={styles.badge}>
                {b}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.visual} aria-hidden="true">
          <div className={styles.visualCard}>
            <div className={styles.visualRow}>
              <span className={styles.visualLabel}>Response time</span>
              <span className={styles.visualValue}>Same-day</span>
            </div>
            <div className={styles.visualRow}>
              <span className={styles.visualLabel}>Service area</span>
              <span className={styles.visualValue}>{business.primaryServiceArea}</span>
            </div>
            <div className={styles.visualRow}>
              <span className={styles.visualLabel}>Estimate</span>
              <span className={styles.visualValue}>Always free</span>
            </div>
            <div className={styles.visualFooter}>Local crew · No hidden fees</div>
          </div>
        </div>
      </div>
    </section>
  );
}
