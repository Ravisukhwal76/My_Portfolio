import styles from "./Sidebar.module.css";
import { GithubIcon, DribbbleIcon, FigmaIcon } from "../Icons";

const SOCIALS = [
  {
    icon: <GithubIcon />,
    href: "https://github.com/Ravisukhwal76/",
    label: "GitHub",
  },
  { icon: <DribbbleIcon />, href: "https://dribbble.com", label: "Dribbble" },
  // { icon: <FigmaIcon />, href: "https://figma.com", label: "Figma" },
];

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.topBorder} />
      {SOCIALS.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noreferrer"
          aria-label={s.label}
          className={styles.icon}
        >
          {s.icon}
        </a>
      ))}
    </aside>
  );
}
