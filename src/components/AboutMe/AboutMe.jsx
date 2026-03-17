import styles from './AboutMe.module.css';
import { useInView } from '../../hooks/useInView';
import { FUN_FACTS } from '../../data/siteData';

export default function AboutMe() {
  const [ref, inView] = useInView(0.1);

  return (
    <section id="about-me" className={styles.section}>
      <h2 className="section-title">
        <span className="hash">#</span>about-me
      </h2>

      <div ref={ref} className={`${styles.body} ${inView ? styles.visible : ''}`}>
        {/* Left: Bio */}
        <div className={styles.bio}>
          <p>Hello, i'm Elias!</p>
          <p>
            I'm a self-taught front-end developer based in Kyiv,
            Ukraine. I can develop responsive websites from
            scratch and raise them into modern user-friendly web
            experiences.
          </p>
          <p>
            Transforming my creativity and knowledge into a
            websites has been my passion for over a year. I have
            been helping various clients to establish their
            presence online. I always strive to learn about the
            newest technologies and frameworks.
          </p>
          <a href="#" className={styles.readMore}>Read more →</a>
        </div>

        {/* Right: Person image */}
        <div className={styles.imageWrap}>
          <DotGrid className={styles.dotGridTop} />
          <PersonSVG2 />
          <DotGrid className={styles.dotGridBottom} />
          <div className={styles.imgLine} />
        </div>
      </div>

      {/* Fun facts */}
      <div className={styles.funFacts}>
        <h3 className={styles.funTitle}>
          <span className="hash">#</span>my-fun-facts
        </h3>
        <div className={styles.factsGrid}>
          {FUN_FACTS.map((fact, i) => (
            <div key={i} className={styles.fact}>{fact}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PersonSVG2() {
  return (
    <svg viewBox="0 0 240 420" className={styles.personSvg} fill="none">
      <ellipse cx="120" cy="105" rx="55" ry="55" fill="#141618" />
      <rect x="62" y="68" width="116" height="36" rx="10" fill="#1a1c22" />
      <ellipse cx="120" cy="80" rx="62" ry="13" fill="#252830" />
      <ellipse cx="120" cy="112" rx="58" ry="58" fill="#0d0f12" />
      <ellipse cx="120" cy="118" rx="38" ry="40" fill="#0a0b0d" opacity="0.95" />
      <path d="M30 420 Q28 245 70 218 Q92 206 120 204 Q148 206 170 218 Q212 245 210 420Z" fill="#15171b" />
      <path d="M70 230 Q38 288 52 360" stroke="#15171b" strokeWidth="48" strokeLinecap="round" />
      <path d="M168 228 Q200 280 188 348" stroke="#15171b" strokeWidth="48" strokeLinecap="round" />
      {/* Hand touching hood */}
      <path d="M170 195 Q200 175 215 160 Q225 155 220 148" stroke="#2a2c34" strokeWidth="22" strokeLinecap="round" />
      <ellipse cx="222" cy="144" rx="14" ry="10" fill="#2a2c34" />
    </svg>
  );
}

function DotGrid({ className }) {
  const dots = [];
  for (let r = 0; r < 6; r++)
    for (let c = 0; c < 8; c++)
      dots.push(<circle key={`${r}-${c}`} cx={c * 14} cy={r * 14} r="2" fill="#4a5060" />);
  return (
    <svg className={className} viewBox="0 0 98 70" width="98" height="70">
      {dots}
    </svg>
  );
}
