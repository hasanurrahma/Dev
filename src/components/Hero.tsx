'use client';

import Icon from './Icon';
import { scrollToId } from '@/lib/scroll';
import styles from './Hero.module.css';

const STACK = ['Angular', 'React', 'Node.js', 'Express', 'MongoDB', 'TypeScript', 'AI'];

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.gridBg} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <p className="eyebrow">Full Stack Developer</p>

          <h1 className={styles.title}>
            Hi, I&apos;m Hasanur Rahman.
            <br />
            I build <span className="grad">fast, reliable</span>
            <br />
            web applications.
          </h1>

          <p className={styles.lead}>
            I design and ship products end to end — from clean Angular and React
            interfaces to Node.js APIs and MongoDB data layers. Currently building
            production ride &amp; fleet platforms.
          </p>

          <div className={styles.cta}>
            <a className="btn btn-primary" href="#projects" onClick={(e) => scrollToId('projects', e)}>
              View my work
              <Icon name="arrow" size={18} />
            </a>
            <a className="btn btn-ghost" href="#contact" onClick={(e) => scrollToId('contact', e)}>
              Contact me
            </a>
          </div>

          <ul className={styles.stackList} aria-label="Core technologies">
            {STACK.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.visual} aria-hidden="true">
          <div className={styles.terminal}>
            <div className={styles.bar}>
              <span className={`${styles.dot} ${styles.dotR}`} />
              <span className={`${styles.dot} ${styles.dotY}`} />
              <span className={`${styles.dot} ${styles.dotG}`} />
              <span className={`${styles.file} mono`}>developer.ts</span>
            </div>
            <pre className={`${styles.body} mono`}>
              <span className={styles.ln}>
                <span className={styles.kw}>const</span>{' '}
                <span className={styles.var}>hassan</span>:{' '}
                <span className={styles.type}>Developer</span> = {'{'}
              </span>
              {'\n'}
              <span className={styles.ln}>
                {'  '}role: <span className={styles.str}>&apos;Full Stack Developer&apos;</span>,
              </span>
              {'\n'}
              <span className={styles.ln}>
                {'  '}location: <span className={styles.str}>&apos;Bengaluru, IN&apos;</span>,
              </span>
              {'\n'}
              <span className={styles.ln}>
                {'  '}focus: [<span className={styles.str}>&apos;Web&apos;</span>,{' '}
                <span className={styles.str}>&apos;APIs&apos;</span>,{' '}
                <span className={styles.str}>&apos;AI&apos;</span>,{' '}
                <span className={styles.str}>&apos;UX&apos;</span>],
              </span>
              {'\n'}
              <span className={styles.ln}>{'  '}stack: {'{'}</span>
              {'\n'}
              <span className={styles.ln}>
                {'    '}frontend: [<span className={styles.str}>&apos;Angular&apos;</span>,{' '}
                <span className={styles.str}>&apos;React&apos;</span>],
              </span>
              {'\n'}
              <span className={styles.ln}>
                {'    '}backend: [<span className={styles.str}>&apos;Node&apos;</span>,{' '}
                <span className={styles.str}>&apos;Express&apos;</span>],
              </span>
              {'\n'}
              <span className={styles.ln}>
                {'    '}data: [<span className={styles.str}>&apos;MongoDB&apos;</span>,{' '}
                <span className={styles.str}>&apos;Firebase&apos;</span>],
              </span>
              {'\n'}
              <span className={styles.ln}>
                {'    '}ai: [<span className={styles.str}>&apos;OpenAI&apos;</span>,{' '}
                <span className={styles.str}>&apos;Chatbots&apos;</span>],
              </span>
              {'\n'}
              <span className={styles.ln}>{'  '}{'}'}, </span>
              {'\n'}
              <span className={styles.ln}>
                {'  '}available: <span className={styles.bool}>true</span>,
              </span>
              {'\n'}
              <span className={styles.ln}>
                {'}'};<span className={styles.caret}>▍</span>
              </span>
            </pre>
          </div>
        </div>
      </div>

      <a className={styles.scroll} href="#about" onClick={(e) => scrollToId('about', e)} aria-label="Scroll to about">
        <span className="mono">scroll</span>
        <span className={styles.mouse} />
      </a>
    </section>
  );
}
