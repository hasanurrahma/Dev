import Icon from "./Icon";
import Reveal from "@/lib/Reveal";
import styles from "./About.module.css";

const STATS = [
  { value: "2+", label: "Years building for production" },
  { value: "10+", label: "Projects shipped end to end" },
  { value: "12+", label: "Technologies in daily use" },
];

const HIGHLIGHTS = [
  "Front-end lead on live ride & fleet platforms",
  "Comfortable across the full MEAN / MERN stack",
  "Reusable component architecture & clean code",
  "REST API design, integration and delivery",
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">About me</p>
          <h2 className="section-title">
            A developer who cares about the whole product.
          </h2>
        </Reveal>

        <div className={styles.grid}>
          <Reveal className={styles.text}>
            <p>
              I&apos;m a Full Stack Developer based in Bengaluru. I started with
              computer science fundamentals, moved into professional full-stack
              training, and have spent the last couple of years shipping real
              products used by real people — booking flows, operations consoles
              and automation tools.
            </p>
            <p>
              Day to day I work primarily in <strong>Angular</strong> and{" "}
              <strong>TypeScript</strong> on the front end, and{" "}
              <strong>Node.js</strong>, <strong>Express</strong> and{" "}
              <strong>MongoDB</strong> on the back end. I like building
              interfaces that stay clean as they scale, and APIs that are
              predictable to consume.
            </p>
            <p>
              My focus is simple: write maintainable code, keep the user
              experience fast, and deliver features that actually make it to
              production.
            </p>

            <ul className={styles.highlights}>
              {HIGHLIGHTS.map((h) => (
                <li key={h}>
                  <Icon name="check" size={18} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className={styles.side} delay={120} as="aside">
            {STATS.map((s) => (
              <div key={s.label} className={styles.stat}>
                <span className={`${styles.statValue} grad`}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}

            <div className={`${styles.card} card`}>
              <p className={`mono ${styles.cardLabel}`}>// current</p>
              <p className={styles.cardRole}>Full Stack Developer</p>
              <p className={styles.cardCompany}>Cabto · INVEIT INFOTECH</p>
              <p className={`${styles.cardMeta} mono`}>Bengaluru, India</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
