'use client';

import Icon from './Icon';
import { SOCIALS } from '@/data/site';
import { scrollToId } from '@/lib/scroll';
import styles from './Footer.module.css';

const LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Services', id: 'services' },
  { label: 'Contact', id: 'contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brandCol}>
          <a href="#hero" className={styles.brand} onClick={(e) => scrollToId('hero', e)}>
            <span className={`mono ${styles.mark}`}>&lt;/&gt;</span>
            <span>Hasanur Rahman</span>
          </a>
          <p className={styles.tagline}>
            Full Stack Developer building fast, reliable web applications end to end.
          </p>
        </div>

        <nav className={styles.nav} aria-label="Footer">
          <span className={`${styles.heading} mono`}>Navigate</span>
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={(e) => scrollToId(l.id, e)}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className={styles.connect}>
          <span className={`${styles.heading} mono`}>Connect</span>
          <div className={styles.socials}>
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
              >
                <Icon name={s.icon} size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.bar}>
        <div className={`container ${styles.barInner}`}>
          <span>© {year} Hasanur Rahman. All rights reserved.</span>
          <span className="mono">Built with Next.js &amp; TypeScript</span>
        </div>
      </div>
    </footer>
  );
}
