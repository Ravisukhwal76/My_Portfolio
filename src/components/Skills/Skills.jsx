import styles from "./Skills.module.css";
import { useInView } from "../../hooks/useInView";
import { SKILLS } from "../../data/siteData";

export default function Skills() {
  const [ref, inView] = useInView(0.1);

  return (
    <section id="skills" className={styles.section}>
      <h2 className="section-title">
        <span className="hash">#</span>skills
      </h2>

      <div className={styles.body}>
        {/* Left: Decorations */}
        <div className={styles.decorations}>
          <DotGrid className={styles.dots1} rows={5} cols={5} />
          <svg className={styles.geo1} viewBox="0 0 70 70" fill="none">
            <rect
              x="2"
              y="2"
              width="66"
              height="66"
              stroke="#c778dd"
              strokeWidth="1.5"
            />
          </svg>
          <DotGrid className={styles.dots2} rows={5} cols={5} />
          <svg className={styles.geo2} viewBox="0 0 130 130" fill="none">
            <rect
              x="2"
              y="2"
              width="66"
              height="66"
              stroke="#c778dd"
              strokeWidth="1.5"
            />
            <rect
              x="40"
              y="40"
              width="66"
              height="66"
              stroke="#c778dd"
              strokeWidth="1.5"
            />
          </svg>
          <svg className={styles.geo3} viewBox="0 0 60 60" fill="none">
            <rect
              x="2"
              y="2"
              width="56"
              height="56"
              stroke="#c778dd"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* Right: Skill boxes */}
        <div
          ref={ref}
          className={`${styles.boxes} ${inView ? styles.visible : ""}`}
        >
          {Object.entries(SKILLS).map(([cat, items], i) => (
            <div
              key={cat}
              className={styles.box}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <h3 className={styles.boxTitle}>{cat}</h3>
              <div className={styles.boxItems}>
                {items.map((item) => (
                  <span key={item} className={styles.tag}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DotGrid({ className, rows, cols }) {
  const dots = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      dots.push(
        <circle
          key={`${r}-${c}`}
          cx={c * 14 + 7}
          cy={r * 14 + 7}
          r="2"
          fill="#4a5060"
        />,
      );
  const w = cols * 14;
  const h = rows * 14;
  return (
    <svg className={className} viewBox={`0 0 ${w} ${h}`} width={w} height={h}>
      {dots}
    </svg>
  );
}
