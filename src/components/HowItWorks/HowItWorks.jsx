import { Link } from "react-router-dom";
import styles from "./HowItWorks.module.css";

const steps = [
  {
    step: "01",
    title: "Book Your Free Estimate",
    description: "Tell us what you need hauled and where — takes less than a minute online or by phone.",
  },
  {
    step: "02",
    title: "We Show Up & Give a Price",
    description: "Our crew arrives on time, sizes up the job, and gives you an upfront price before we start.",
  },
  {
    step: "03",
    title: "We Haul, You Relax",
    description: "We do all the lifting and loading, sweep up after, and haul everything away responsibly.",
  },
];

export default function HowItWorks() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow">How It Works</span>
          <h2 className={styles.title}>Junk gone in three easy steps</h2>
        </div>

        <div className={styles.steps}>
          {steps.map((s, i) => (
            <div key={s.step} className={styles.step}>
              <span className={styles.number}>{s.step}</span>
              <h3 className={styles.stepTitle}>{s.title}</h3>
              <p className={styles.stepDesc}>{s.description}</p>
              {i < steps.length - 1 && <span className={styles.connector} aria-hidden="true" />}
            </div>
          ))}
        </div>

        <div className={styles.ctaWrap}>
          <Link to="/get-estimate" className="btn btn-primary">
            Start Your Free Estimate
          </Link>
        </div>
      </div>
    </section>
  );
}
