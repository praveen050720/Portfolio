import AnimatedSection from '../components/AnimatedSection';
import { STATS, TRAITS } from '../data/constants';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={`${styles.about} section-padding`}>
      <AnimatedSection>
        <p className={styles.label}>// About Me</p>
        <h2 className={styles.title}>Who I Am</h2>
        <div className={styles.divider} />
      </AnimatedSection>

      <div className={styles.grid}>
        {/* Left – avatar & stats */}
        <AnimatedSection delay={100}>
          <div className={styles.avatarWrap}>
            <div className={styles.avatar}>👨‍💻</div>
          </div>
          <div className={styles.statsRow}>
            {STATS.map(({ num, label }) => (
              <div key={label} className={styles.stat}>
                <span className={styles.statNum}>{num}</span>
                <span className={styles.statLabel}>{label}</span>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Right – bio */}
        <AnimatedSection delay={200}>
          <div className={styles.card}>
            <p className={styles.bio}>
              I'm <strong>Praveen</strong>, a Full‑Stack Developer with a strong passion for building
              high‑quality web applications. I specialise in React, Node.js, and modern JavaScript
              ecosystems.
            </p>
            <p className={styles.bio}>
              I love solving complex problems and transforming ideas into clean, performant code.
              When I'm not coding, I'm exploring new tech, contributing to open‑source, or learning
              something new every day.
            </p>
            <div className={styles.traits}>
              {TRAITS.map((t) => (
                <span key={t} className={styles.trait}>{t}</span>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
