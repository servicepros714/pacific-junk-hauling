import { Link } from "react-router-dom";
import business from "../../data/business";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <div className={styles.brand}>
            <img src="/logo.png" alt={business.name} className={styles.brandMark} />
            <span className={styles.brandName}>Pacific Junk Hauling</span>
          </div>
          <p className={styles.about}>
            Local, reliable, responsible junk removal serving {business.primaryServiceArea}.
            Licensed, insured, and ready to haul it all.
          </p>
        </div>

        <div>
          <h4 className={styles.heading}>Contact</h4>
          <a href={business.phoneHref} className={styles.link}>
            {business.phone}
          </a>
          <a href={`mailto:${business.email}`} className={styles.link}>
            {business.email}
          </a>
          <span className={styles.link}>{business.address.full}</span>
        </div>

        <div>
          <h4 className={styles.heading}>Quick Links</h4>
          <a href="/#services" className={styles.link}>Services</a>
          <a href="/#pricing" className={styles.link}>Pricing</a>
          <Link to="/get-estimate" className={styles.link}>Get Free Estimate</Link>
        </div>

        <div>
          <h4 className={styles.heading}>Hours</h4>
          <span className={styles.link}>Monday – Sunday</span>
          <span className={styles.link}>By Appointment</span>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <span>© {new Date().getFullYear()} {business.name}. All rights reserved.</span>
          <span>{business.slogan}</span>
        </div>
      </div>
    </footer>
  );
}
