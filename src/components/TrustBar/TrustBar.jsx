import business from "../../data/business";
import styles from "./TrustBar.module.css";

export default function TrustBar() {
  const stats = [
    { value: `${business.yearsInBusiness}+`, label: "Years Serving OC" },
    { value: "4.9★", label: "Average Rating" },
    { value: "Same-Day", label: "Service Available" },
    { value: "100%", label: "Satisfaction Guaranteed" },
  ];

  return (
    <section className={styles.bar}>
      <div className={`container ${styles.grid}`}>
        {stats.map((s) => (
          <div key={s.label} className={styles.stat}>
            <span className={styles.value}>{s.value}</span>
            <span className={styles.label}>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
