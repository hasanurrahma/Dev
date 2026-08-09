import Icon from './Icon';
import Reveal from '@/lib/Reveal';
import { SKILL_GROUPS } from '@/data/skills';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Skills</p>
          <h2 className="section-title">Tools I use to ship, grouped by layer.</h2>
          <p className="section-lead">
            A pragmatic stack for building complete web applications — from
            interface to API to data.
          </p>
        </Reveal>

        <div className={styles.grid}>
          {SKILL_GROUPS.map((group, i) => (
            <Reveal key={group.category} className={`${styles.group} card`} delay={i * 80} as="article">
              <header className={styles.head}>
                <span className={`${styles.index} mono`}>0{i + 1}</span>
                <h3 className={styles.title}>{group.label}</h3>
              </header>

              <ul className={styles.list}>
                {group.skills.map((skill) => (
                  <li key={skill.name} className={styles.skill}>
                    <div className={styles.top}>
                      <span className={styles.name}>
                        <Icon name={skill.icon} size={18} />
                        {skill.name}
                      </span>
                      <span className={`${styles.pct} mono`}>{skill.level}%</span>
                    </div>
                    <div className={styles.bar}>
                      <span
                        className={styles.fill}
                        style={{ '--target': skill.level } as React.CSSProperties}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
