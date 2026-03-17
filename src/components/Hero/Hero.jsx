import styles from "./Hero.module.css";
import { useTypingCursor } from "../../hooks/useInView";

export default function Hero() {
  const cursor = useTypingCursor();

  return (
    <section id="home" className={styles.hero}>
      {/* TOP ROW: Text Left | Visual Right */}
      <div className={styles.topRow}>
        {/* Left */}
        <div className={styles.content}>
          <h1 className={styles.headline}>
            Ravi Sukhwal is a{" "}
            <span className={styles.purple}>web designer</span> and
            <br />
            <span className={styles.purple}>Full Stack Developer</span>
            <span
              className={styles.cursor}
              style={{ opacity: cursor ? 1 : 0 }}
            />
          </h1>

          <p className={styles.sub}>
            He crafts responsive websites where technologies
            <br />
            meet creativity
          </p>

          <a
            href="#contacts"
            className={styles.cta}
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("contacts")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Contact me !!
          </a>
        </div>

        {/* Right */}
        <div className={styles.visual}>
          <svg className={styles.geoSvg} viewBox="0 0 160 160" fill="none">
            <rect
              x="2"
              y="2"
              width="68"
              height="68"
              stroke="#c778dd"
              strokeWidth="1.5"
            />
            <rect
              x="82"
              y="2"
              width="68"
              height="68"
              stroke="#c778dd"
              strokeWidth="1.5"
            />
            <rect
              x="42"
              y="82"
              width="68"
              height="68"
              stroke="#c778dd"
              strokeWidth="1.5"
            />
          </svg>

          <div className={styles.personWrap}>
            <PersonSVG />
            <DotGrid className={styles.dotGrid} />
          </div>

          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Currently working on <strong>Portfolio</strong>
          </div>
        </div>
      </div>

      {/* BOTTOM ROW: Quote */}
      <div className={styles.quoteRow}>
        <div className={styles.quoteBox}>
          <span className={styles.quoteOpenMark}>"</span>
          <div className={styles.quoteLine} />
          <p className={styles.quoteText}>
            With great power comes great electricity bill
          </p>
          <div className={styles.quoteBottom}>
            <div className={styles.quoteBottomLine} />
            <span className={styles.quoteCloseMark}>"</span>
          </div>
        </div>
        <div className={styles.quoteAuthorBox}>
          <p className={styles.quoteAuthor}>– Dr. Who</p>
        </div>
        <div className={styles.decRect} />
      </div>
    </section>
  );
}

function PersonSVG() {
  return (
    <svg viewBox="0 0 220 380" className={styles.personSvg} fill="none">
      <ellipse cx="110" cy="100" rx="50" ry="50" fill="#1a1c22" />
      <ellipse cx="110" cy="75" rx="58" ry="12" fill="#2d2f38" />
      <rect x="52" y="63" width="116" height="36" rx="10" fill="#252830" />
      <ellipse cx="110" cy="105" rx="54" ry="54" fill="#141618" />
      <ellipse cx="110" cy="110" rx="36" ry="38" fill="#0d0e10" opacity="0.9" />
      <rect x="76" y="100" width="68" height="32" rx="8" fill="#1a1a1a" />
      <path
        d="M28 380 Q25 230 65 205 Q85 194 110 192 Q135 194 155 205 Q195 230 192 380Z"
        fill="#181a1f"
      />
      <path
        d="M65 215 Q35 270 48 340"
        stroke="#181a1f"
        strokeWidth="44"
        strokeLinecap="round"
      />
      <path
        d="M155 215 Q183 262 172 325"
        stroke="#181a1f"
        strokeWidth="44"
        strokeLinecap="round"
      />
      <rect x="42" y="295" width="24" height="14" rx="3" fill="#3d3f48" />
    </svg>
  );
}

function DotGrid({ className }) {
  const dots = [];
  for (let r = 0; r < 6; r++)
    for (let c = 0; c < 8; c++)
      dots.push(
        <circle
          key={`${r}-${c}`}
          cx={c * 14}
          cy={r * 14}
          r="2"
          fill="#4a5060"
        />,
      );
  return (
    <svg className={className} viewBox="0 0 98 70" width="98" height="70">
      {dots}
    </svg>
  );
}
