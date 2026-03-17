import { Link } from "react-router-dom";
import styles from "./Footer.module.css";
import { LogoIcon, GithubIcon, FigmaIcon, DiscordIcon } from "../Icons";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* Left: Brand */}
        <div className={styles.brand}>
          <div className={styles.brandTop}>
            <LogoIcon />
            <span className={styles.brandName}>Ravi Sukhwal</span>
            <span className={styles.email}>ravisukhwal949@gmail.com</span>
          </div>
          <p className={styles.tagline}>
            Web designer and Full Stack Developer
          </p>
        </div>

        {/* Center: Quick links */}
        <div className={styles.links}>
          <p className={styles.linksTitle}>Pages</p>
          <div className={styles.linkList}>
            <Link to="/" className={styles.link}>
              Home
            </Link>
            <Link to="/projects" className={styles.link}>
              All Projects
            </Link>
            <Link to="/gallery" className={styles.link}>
              Gallery
            </Link>
          </div>
        </div>

        {/* Right: Media */}
        <div className={styles.media}>
          <p className={styles.mediaTitle}>Media</p>
          <div className={styles.socials}>
            <a
              href="https://github.com/Ravisukhwal76/"
              aria-label="GitHub"
              className={styles.social}
            >
              <GithubIcon />
            </a>
            <a href="#" aria-label="Discord" className={styles.social}>
              <DiscordIcon />
            </a>
          </div>
        </div>
      </div>

      <div className={styles.copyright}>
        © Copyright {new Date().getFullYear()}. Made by Ravi Sukhwal
      </div>
    </footer>
  );
}
