import Icon from './Icon';
import Reveal from '@/lib/Reveal';
import { SERVICES } from '@/data/site';
import styles from './Services.module.css';

export default function Services() {
  return (
    <section id="services" className="section section--alt">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Services</p>
          <h2 className="section-title">What I can help you build.</h2>
          <p className="section-lead">
            Whether you need a full product or an extra pair of hands on the stack,
            here&apos;s where I add value.
          </p>
        </Reveal>

        <div className={styles.grid}>
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} className={`${styles.service} card`} delay={i * 70} as="article">
              <div className={styles.icon}>
                <Icon name={s.icon} size={24} />
              </div>
              <h3 className={styles.title}>{s.title}</h3>
              <p className={styles.desc}>{s.description}</p>
              <span className={`${styles.index} mono`}>0{i + 1}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
