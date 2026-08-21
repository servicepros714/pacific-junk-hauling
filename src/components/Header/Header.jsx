import { useState } from "react";
import { Link } from "react-router-dom";
import business from "../../data/business";
import styles from "./Header.module.css";

export default function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Services", href: "/#services" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Reviews", href: "/#reviews" },
    { label: "FAQ", href: "/#faq" },
  ];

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

        <nav className={`${styles.nav} ${open ? styles.navOpen : ""}`}>
          {links.map((l) => (
            <a key={l.href} href={l.href} className={styles.navLink} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <Link to="/get-estimate" className={`btn btn-primary ${styles.navCta}`} onClick={() => setOpen(false)}>
            Get Free Estimate
          </Link>
        </nav>

        <div className={styles.actions}>
          <a href={business.phoneHref} className={styles.phone}>
            {business.phone}
          </a>
          <button
            className={styles.menuBtn}
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
