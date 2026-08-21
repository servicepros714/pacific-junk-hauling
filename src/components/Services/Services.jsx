import business from "../../data/business";
import styles from "./Services.module.css";

export default function Services() {
  return (
    <section className={styles.section} id="services">
      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow">What We Haul</span>
          <h2 className={styles.title}>Services for every kind of cleanout</h2>
        </div>

        <div className={styles.grid}>
          {business.services.map((s) => (
            <div key={s.id} className={styles.card}>
              <div className={styles.iconWrap} aria-hidden="true">
                <ServiceIcon name={s.icon} />
              </div>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.cardDesc}>{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceIcon({ name }) {
  const common = { width: 26, height: 26, stroke: "currentColor", fill: "none", strokeWidth: 2 };
  switch (name) {
    case "home":
      return (
        <svg {...common} viewBox="0 0 24 24"><path d="M3 11l9-8 9 8" strokeLinecap="round" strokeLinejoin="round"/><path d="M5 10v10h14V10" strokeLinecap="round" strokeLinejoin="round"/></svg>
      );
    case "building":
      return (
        <svg {...common} viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 8h1M14 8h1M9 12h1M14 12h1M9 16h1M14 16h1"/></svg>
      );
    case "sofa":
      return (
        <svg {...common} viewBox="0 0 24 24"><path d="M4 12v6h16v-6M4 12a2 2 0 012-2h12a2 2 0 012 2M6 10V8a2 2 0 012-2h8a2 2 0 012 2v2M4 14h16"/></svg>
      );
    case "key":
      return (
        <svg {...common} viewBox="0 0 24 24"><circle cx="8" cy="12" r="4"/><path d="M11 12h10M17 12v4M20 12v3"/></svg>
      );
    case "hammer":
      return (
        <svg {...common} viewBox="0 0 24 24"><path d="M14 6l4 4-2 2-4-4z"/><path d="M12 8l-7 7v3h3l7-7"/></svg>
      );
    case "leaf":
      return (
        <svg {...common} viewBox="0 0 24 24"><path d="M20 4C10 4 4 10 4 18c8 0 14-6 16-14z"/><path d="M6 18c4-4 8-8 14-14"/></svg>
      );
    default:
      return null;
  }
}
