import AnimatedSection from '../components/AnimatedSection';
import { SKILLS } from '../data/constants';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <section id="skills" className={`${styles.skills} section-padding`}>
      <AnimatedSection>
        <p className={styles.label}>// Skills</p>
        <h2 className={styles.title}>Tech Stack</h2>
        <div className={styles.divider} />
        <p className={styles.sub}>Technologies and tools I work with on a daily basis.</p>
      </AnimatedSection>

      <div className={styles.grid}>
        {SKILLS.map((skill, i) => (
          <AnimatedSection key={skill.name} delay={i * 60}>
            <div className={styles.card}>
              <div className={styles.top}>
                <span className={styles.name}>
                  {skill.icon} {skill.name}
                </span>
                <span className={styles.pct}>{skill.level}%</span>
              </div>
              <div className={styles.barBg}>
                <div
                  className={styles.barFill}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
