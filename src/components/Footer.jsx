import { SOCIALS } from '../data/constants';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.copy}>
        © 2026 <span className={styles.accent}>Praveen</span>. Crafted with ♥
      </p>

      <div className={styles.socials}>
        {SOCIALS.map(({ icon, label }) => (
          <button key={label} className={styles.btn} aria-label={label} title={label}>
            {icon}
          </button>
        ))}
      </div>
    </footer>
  );
}
