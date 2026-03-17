import styles from "./Contacts.module.css";
import { useInView } from "../../hooks/useInView";
import { DiscordIcon, MailIcon } from "../Icons";

export default function Contacts() {
  const [ref, inView] = useInView();

  return (
    <section id="contacts" className={styles.section}>
      <h2 className="section-title">
        <span className="hash">#</span>contacts
      </h2>

      <div
        ref={ref}
        className={`${styles.contactBox} ${inView ? styles.visible : ""}`}
      >
        {/* Left: Description */}
        <div className={styles.left}>
          <p className={styles.desc}>
            I'm interested in freelance opportunities. However, if you have
            other request or question, don't hesitate to contact me
          </p>
        </div>

        {/* Right: Message box */}
        <div className={styles.messageBox}>
          <p className={styles.messageTitle}>Message me here</p>
          <a
            href="https://discord.com/ravisukhwal"
            className={styles.contactItem}
          >
            <DiscordIcon size={16} />
            <span>ravisukhwal</span>
          </a>
          <a
            href="mailto:ravisukhwal949@gmail.com"
            className={styles.contactItem}
          >
            <MailIcon size={16} />
            <span>ravisukhwal949@gmail.com</span>
          </a>
        </div>
      </div>
    </section>
  );
}
