import business from "../../data/business";
import styles from "./ServiceAreas.module.css";

export default function ServiceAreas() {
  return (
    <section className={styles.section} id="service-areas">
      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow">Service Areas</span>
          <h2 className={styles.title}>Proudly serving {business.primaryServiceArea}</h2>
          <p className={styles.sub}>
            Based in {business.address.full}, we haul junk across the following cities and beyond.
            Don't see yours? Call us — we may still be able to help.
          </p>
        </div>

        <div className={styles.grid}>
          {business.serviceAreas.map((city) => (
            <div key={city} className={styles.city}>
              <span className={styles.pin} aria-hidden="true">📍</span>
              {city}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
