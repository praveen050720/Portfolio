import { useState, useEffect } from 'react';
import { NAV_LINKS } from '../data/constants';
import styles from './Navbar.module.css';

export default function Navbar({ active, setActive }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    setActive(id);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.logo}>
        PRV<span className={styles.accent}>.</span>
      </div>

      <ul className={styles.links}>
        {NAV_LINKS.map((link) => (
          <li
            key={link}
            className={`${styles.link} ${active === link ? styles.linkActive : ''}`}
            onClick={() => scrollTo(link)}
          >
            {link}
          </li>
        ))}
      </ul>

      <button
        className={styles.hireBtn}
        onClick={() => scrollTo('Contact')}
      >
        Hire Me
      </button>
    </nav>
  );
}
