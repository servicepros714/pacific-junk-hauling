import { Link } from "react-router-dom";
import business from "../../data/business";
import styles from "./Header.module.css";

export default function MinimalHeader() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.brand}>
          <img src="/logo.png" alt={business.name} className={styles.brandMark} />
          <span className={styles.brandText}>
            <span className={styles.brandName}>Pacific Junk Hauling</span>
            <span className={styles.brandTagline}>{business.slogan}</span>
          </span>
        </Link>
        <a href={business.phoneHref} className={styles.phone}>
          {business.phone}
        </a>
      </div>
    </header>
  );
}
