import styles from './Hero.module.css';

export default function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className={styles.hero}>
      {/* Background layers */}
      <div className={styles.bgGradient} />
      <div className={styles.bgGrid} />
      <div className={`${styles.orb} ${styles.orbTeal}`} />
      <div className={`${styles.orb} ${styles.orbPurple}`} />

      <div className={styles.content}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Available for Work
        </div>

        <h1 className={styles.heading}>
          Hello, I'm
          <span className={styles.headingOutline}>PRAVEEN</span>
        </h1>

        <p className={styles.sub}>
          A passionate Full‑Stack Developer crafting elegant digital experiences
          with modern technologies. Turning complex problems into beautiful,
          functional solutions.
        </p>

        <div className={styles.btns}>
          <button className={styles.btnPrimary} onClick={() => scrollTo('projects')}>
            View Projects →
          </button>
          <button className={styles.btnOutline} onClick={() => scrollTo('contact')}>
            Get In Touch
          </button>
        </div>

        {/* Floating tech pills */}
        <div className={styles.pills}>
          {['React', 'Node.js', 'Python', 'TypeScript'].map((t) => (
            <span key={t} className={styles.pill}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
