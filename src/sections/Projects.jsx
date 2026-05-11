import AnimatedSection from '../components/AnimatedSection';
import { PROJECTS } from '../data/constants';
import styles from './Projects.module.css';

export default function Projects() {
  return (
    <section id="projects" className={`${styles.projects} section-padding`}>
      <AnimatedSection>
        <p className={styles.label}>// Projects</p>
        <h2 className={styles.title}>My Work</h2>
        <div className={styles.divider} />
        <p className={styles.sub}>A selection of projects I've built with passion and precision.</p>
      </AnimatedSection>

      <div className={styles.grid}>
        {PROJECTS.map((p, i) => (
          <AnimatedSection key={p.title} delay={i * 80}>
            <div className={styles.card}>
              {/* Corner accent */}
              <div
                className={styles.corner}
                style={{ background: `${p.color}0d` }}
              />

              <div className={styles.body}>
                <div className={styles.icon}>{p.icon}</div>
                <h3 className={styles.cardTitle}>{p.title}</h3>
                <p className={styles.desc}>{p.desc}</p>

                <div className={styles.footer}>
                  <div className={styles.tags}>
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className={styles.tag}
                        style={{
                          background: `${p.color}18`,
                          border: `1px solid ${p.color}35`,
                          color: p.color,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className={styles.links}>
                    <a href={p.github} className={styles.linkBtn} aria-label="GitHub">
                      🐙
                    </a>
                    <a href={p.live} className={styles.linkBtn} aria-label="Live demo">
                      🔗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
