import { useState } from "react";
import business from "../../data/business";
import styles from "./FAQ.module.css";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className={styles.section} id="faq">
      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow">FAQ</span>
          <h2 className={styles.title}>Common questions</h2>
        </div>

        <div className={styles.list}>
          {business.faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={faq.question} className={styles.item}>
                <button
                  className={styles.question}
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  {faq.question}
                  <span className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`} aria-hidden="true">
                    ⌄
                  </span>
                </button>
                {isOpen && <p className={styles.answer}>{faq.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
