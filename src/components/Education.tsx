import Icon from './Icon';
import Reveal from '@/lib/Reveal';
import { EDUCATION } from '@/data/site';
import styles from './Education.module.css';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Education</p>
          <h2 className="section-title">Foundations &amp; formal training.</h2>
        </Reveal>

        <div className={styles.grid}>
          {EDUCATION.map((item, i) => (
            <Reveal key={item.degree} className={`${styles.edu} card`} delay={i * 90} as="article">
              <div className={styles.icon}>
                <Icon name="cap" size={22} />
              </div>
              <span className={`${styles.year} mono`}>{item.year}</span>
              <h3 className={styles.degree}>{item.degree}</h3>
              <p className={styles.field}>{item.field}</p>
              <p className={styles.inst}>{item.institution}</p>
              {item.detail && <p className={styles.detail}>{item.detail}</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
