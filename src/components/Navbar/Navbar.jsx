import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Navbar.module.css";
import { LogoIcon } from "../Icons";
import { NAV_LINKS } from "../../data/siteData";

export default function Navbar({ active }) {
  const [lang, setLang] = useState("EN");
  const location = useLocation();
  const isHome = location.pathname === "/";

  const scrollTo = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.logo}>
        <LogoIcon />
        <span>Ravi Sukhwal</span>
      </Link>

      <ul className={styles.links}>
        {isHome &&
          NAV_LINKS.map((link) => (
            <li key={link}>
              <a
                href={`#${link}`}
                onClick={(e) => scrollTo(e, link)}
                className={`${styles.link} ${active === link ? styles.active : ""}`}
              >
                <span className={styles.hash}>#</span>
                {link}
              </a>
            </li>
          ))}

        <li>
          <Link
            to="/gallery"
            className={`${styles.link} ${location.pathname === "/gallery" ? styles.active : ""}`}
          >
            <span className={styles.hash}>#</span>gallery
          </Link>
        </li>

        <li>
          <button
            className={styles.lang}
            onClick={() => setLang((l) => (l === "EN" ? "UA" : "EN"))}
          >
            {lang} <span>▾</span>
          </button>
        </li>
      </ul>
    </nav>
  );
}
