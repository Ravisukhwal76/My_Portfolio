import { Link } from "react-router-dom";
import styles from "./Projects.module.css";
import { useInView } from "../../hooks/useInView";
import { PROJECTS, FEATURED_PROJECTS } from "../../data/siteData";

const featured = PROJECTS.filter((p) => FEATURED_PROJECTS.includes(p.id));

export default function Projects() {
  const [ref, inView] = useInView(0.08);

  return (
    <section id="works" className={styles.section}>
      <div className={styles.header}>
        <h2 className="section-title">
          <span className="hash">#</span>projects
        </h2>
        <Link to="/projects" className={styles.viewAll}>
          View all ~~&gt;
        </Link>
      </div>

      <div ref={ref} className={styles.grid}>
        {featured.map((p, i) => (
          <ProjectCard key={p.id} project={p} delay={i * 0.1} inView={inView} />
        ))}
      </div>
    </section>
  );
}

export function ProjectCard({ project: p, delay = 0, inView = true }) {
  return (
    <div
      className={`${styles.card} ${inView ? styles.visible : ""}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className={styles.preview} style={{ background: p.color }}>
        <div className={styles.previewInner}>
          <span className={styles.previewEmoji}>{p.emoji}</span>
          <span className={styles.previewTitle} style={{ color: p.accent }}>
            {p.title}
          </span>
        </div>
        {p.category && (
          <span className={styles.categoryBadge}>{p.category}</span>
        )}
      </div>

      <div className={styles.tech}>
        {p.tech.map((t) => (
          <span key={t} className={styles.techTag}>
            {t}
          </span>
        ))}
      </div>

      <div className={styles.info}>
        <h3 className={styles.title}>{p.title}</h3>
        <p className={styles.desc}>{p.desc}</p>
        <div className={styles.actions}>
          {p.liveUrl && (
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noreferrer"
              className={styles.btn}
            >
              Live &lt;~~&gt;
            </a>
          )}
          {p.githubUrl && (
            <a
              href={p.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={styles.btn}
            >
              Github &lt;~~&gt;
            </a>
          )}
          {p.cacheUrl && (
            <a
              href={p.cacheUrl}
              target="_blank"
              rel="noreferrer"
              className={styles.btn}
            >
              Cached &gt;
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
