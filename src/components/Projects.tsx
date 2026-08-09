'use client';

import { useMemo, useState } from 'react';
import Icon from './Icon';
import Reveal from '@/lib/Reveal';
import { PROJECTS, PROJECT_CATEGORIES } from '@/data/projects';
import styles from './Projects.module.css';

export default function Projects() {
  const [active, setActive] = useState('All');

  const filtered = useMemo(
    () =>
      active === 'All'
        ? PROJECTS
        : PROJECTS.filter((p) => p.categories.includes(active)),
    [active],
  );

  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Projects</p>
          <h2 className="section-title">Selected work, from production to side builds.</h2>
          <p className="section-lead">
            A mix of live platforms I contribute to at work and projects that show
            how I structure full-stack applications.
          </p>
        </Reveal>

        <Reveal className={styles.filters}>
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`${styles.filter} ${active === cat ? styles.filterActive : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        <div className={styles.grid}>
          {filtered.map((p, i) => (
            <Reveal key={p.id} className={`${styles.project} card`} delay={i * 70} as="article">
              <div className={styles.cover} data-art={p.image}>
                <span className={`${styles.coverTag} mono`}>{p.categories[0]}</span>
                <span className={`${styles.coverGlyph} mono`}>&lt;/&gt;</span>
              </div>

              <div className={styles.body}>
                <div className={styles.projectHead}>
                  <h3 className={styles.name}>{p.name}</h3>
                  {p.featured && (
                    <span className={styles.star} title="Featured">
                      <Icon name="spark" size={16} />
                    </span>
                  )}
                </div>

                <p className={styles.desc}>{p.description}</p>

                <div className={styles.tech}>
                  {p.technologies.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>

                <div className={styles.links}>
                  {p.liveUrl && (
                    <a
                      className={`btn btn-primary ${styles.btnSm}`}
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live demo <Icon name="external" size={16} />
                    </a>
                  )}
                  {p.githubUrl && (
                    <a
                      className={`btn btn-ghost ${styles.btnSm}`}
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon name="github" size={16} /> Code
                    </a>
                  )}
                  {!p.liveUrl && !p.githubUrl && (
                    <span className={`${styles.private} mono`}>Private / client work</span>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
