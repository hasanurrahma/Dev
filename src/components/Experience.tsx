import Icon from './Icon';
import Reveal from '@/lib/Reveal';
import { EXPERIENCE } from '@/data/site';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Experience</p>
          <h2 className="section-title">Where I&apos;ve been building.</h2>
        </Reveal>

        <div className={styles.timeline}>
          {EXPERIENCE.map((item, i) => (
            <Reveal key={`${item.company}-${i}`} className={styles.item} delay={i * 100} as="article">
              <div className={styles.marker}>
                <Icon name="briefcase" size={18} />
              </div>

              <div className={`${styles.card} card`}>
                <div className={styles.cardHead}>
                  <div>
                    <h3 className={styles.role}>{item.role}</h3>
                    <p className={styles.company}>{item.company}</p>
                  </div>
                  <span className={`${styles.duration} mono`}>{item.duration}</span>
                </div>

                {item.location && (
                  <p className={`${styles.loc} mono`}>
                    <Icon name="location" size={15} /> {item.location}
                  </p>
                )}

                <ul className={styles.points}>
                  {item.responsibilities.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>

                <div className={styles.tech}>
                  {item.technologies.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
