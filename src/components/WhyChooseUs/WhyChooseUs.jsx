import business from "../../data/business";
import styles from "./WhyChooseUs.module.css";

export default function WhyChooseUs() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <span className="eyebrow">Why Pacific Junk Hauling</span>
          <h2 className={styles.title}>Neighbors hauling for neighbors</h2>
          <p className={styles.sub}>
            We're not a national franchise — we're a local crew that lives and works in{" "}
            {business.primaryServiceArea}, and we treat every job like it's for our own family.
          </p>
        </div>

        <div className={styles.list}>
          {business.whyChooseUs.map((item) => (
            <div key={item.title} className={styles.item}>
              <span className={styles.check} aria-hidden="true">✓</span>
              <div>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <p className={styles.itemDesc}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
