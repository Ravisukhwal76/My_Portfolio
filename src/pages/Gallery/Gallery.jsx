import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Gallery.module.css";
import Sidebar from "../../components/Sidebar/Sidebar";
import { LogoIcon } from "../../components/Icons";

// ─────────────────────────────────────────────
// Replace src with your actual image paths:
// import myPhoto from '../../assets/photos/photo1.jpg'
// and use it as src={myPhoto}
// ─────────────────────────────────────────────

const GALLERY_ITEMS = [
  {
    id: 1,
    label: "At the office",
    tags: ["work"],
    aspect: "landscape",
    bg: "#1a2332",
  },
  {
    id: 2,
    label: "Hiking trip",
    tags: ["travel"],
    aspect: "portrait",
    bg: "#1a2a1a",
  },
  {
    id: 3,
    label: "Workspace setup",
    tags: ["work"],
    aspect: "square",
    bg: "#2a1a2a",
  },
  {
    id: 4,
    label: "Evening coding",
    tags: ["work"],
    aspect: "portrait",
    bg: "#1a1a2a",
  },
  {
    id: 5,
    label: "Mountain view",
    tags: ["travel"],
    aspect: "landscape",
    bg: "#1a2420",
  },
  {
    id: 6,
    label: "Coffee & code",
    tags: ["lifestyle"],
    aspect: "square",
    bg: "#2a2010",
  },
  {
    id: 7,
    label: "Team meetup",
    tags: ["work"],
    aspect: "landscape",
    bg: "#101a2a",
  },
  {
    id: 8,
    label: "Street photography",
    tags: ["lifestyle"],
    aspect: "portrait",
    bg: "#201a10",
  },
  {
    id: 9,
    label: "Conference talk",
    tags: ["work"],
    aspect: "landscape",
    bg: "#1a1020",
  },
  {
    id: 10,
    label: "Weekend trip",
    tags: ["travel"],
    aspect: "square",
    bg: "#102010",
  },
  {
    id: 11,
    label: "Sunset shot",
    tags: ["travel"],
    aspect: "landscape",
    bg: "#2a1808",
  },
  {
    id: 12,
    label: "Desk details",
    tags: ["lifestyle"],
    aspect: "portrait",
    bg: "#0a1a2a",
  },
];

const TAGS = ["All", "work", "travel", "lifestyle"];
const LAYOUTS = ["masonry", "grid", "editorial"];

export default function Gallery() {
  const [activeTag, setActiveTag] = useState("All");
  const [activeLayout, setActiveLayout] = useState("masonry");
  const [lightbox, setLightbox] = useState(null);

  const filtered =
    activeTag === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.tags.includes(activeTag));

  return (
    <div className={styles.page}>
      <Sidebar />

      <div className={styles.main}>
        {/* Topbar */}
        <header className={styles.topbar}>
          <Link to="/" className={styles.logo}>
            <LogoIcon />
            <span>Ravi Sukhwal</span>
          </Link>
          <Link to="/" className={styles.backBtn}>
            ← back to home
          </Link>
        </header>

        <div className={styles.content}>
          {/* Heading */}
          <div className={styles.heading}>
            <h1 className={styles.title}>
              <span className={styles.hash}>#</span>gallery
            </h1>
            <p className={styles.subtitle}>
              Moments, travels and life outside the terminal.
            </p>
          </div>

          {/* Controls */}
          <div className={styles.controls}>
            {/* Tag filters */}
            <div className={styles.tagFilters}>
              {TAGS.map((tag) => (
                <button
                  key={tag}
                  className={`${styles.tag} ${activeTag === tag ? styles.tagActive : ""}`}
                  onClick={() => setActiveTag(tag)}
                >
                  {tag === "All" ? "All photos" : `#${tag}`}
                </button>
              ))}
            </div>

            {/* Layout switcher */}
            <div className={styles.layoutSwitcher}>
              {LAYOUTS.map((l) => (
                <button
                  key={l}
                  className={`${styles.layoutBtn} ${activeLayout === l ? styles.layoutActive : ""}`}
                  onClick={() => setActiveLayout(l)}
                  title={l}
                >
                  <LayoutIcon type={l} />
                </button>
              ))}
            </div>
          </div>

          {/* Photo count */}
          <p className={styles.count}>
            <span className={styles.countNum}>{filtered.length}</span> photos
          </p>

          {/* ── MASONRY LAYOUT ── */}
          {activeLayout === "masonry" && (
            <div className={styles.masonry}>
              {filtered.map((item) => (
                <PhotoCard
                  key={item.id}
                  item={item}
                  onClick={() => setLightbox(item)}
                  className={styles.masonryItem}
                />
              ))}
            </div>
          )}

          {/* ── GRID LAYOUT ── */}
          {activeLayout === "grid" && (
            <div className={styles.uniformGrid}>
              {filtered.map((item) => (
                <PhotoCard
                  key={item.id}
                  item={item}
                  onClick={() => setLightbox(item)}
                  className={styles.gridItem}
                  forceSquare
                />
              ))}
            </div>
          )}

          {/* ── EDITORIAL LAYOUT ── */}
          {activeLayout === "editorial" && (
            <div className={styles.editorial}>
              {filtered.map((item, i) => (
                <EditorialCard
                  key={item.id}
                  item={item}
                  index={i}
                  onClick={() => setLightbox(item)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className={styles.lightboxOverlay}
          onClick={() => setLightbox(null)}
        >
          <div
            className={styles.lightboxContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.lightboxClose}
              onClick={() => setLightbox(null)}
            >
              ✕
            </button>
            <div
              className={styles.lightboxImg}
              style={{ background: lightbox.bg }}
            >
              <PhotoPlaceholder item={lightbox} size="large" />
            </div>
            <div className={styles.lightboxMeta}>
              <p className={styles.lightboxLabel}>{lightbox.label}</p>
              <div className={styles.lightboxTags}>
                {lightbox.tags.map((t) => (
                  <span key={t} className={styles.lightboxTag}>
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Reusable photo card ── */
function PhotoCard({ item, onClick, className, forceSquare }) {
  return (
    <div
      className={`${styles.photoCard} ${className || ""} ${styles[item.aspect]}`}
      onClick={onClick}
      style={{ background: item.bg }}
    >
      <PhotoPlaceholder
        item={item}
        size={forceSquare ? "square" : item.aspect}
      />
      <div className={styles.photoOverlay}>
        <p className={styles.photoLabel}>{item.label}</p>
        <div className={styles.photoTags}>
          {item.tags.map((t) => (
            <span key={t}>#{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Editorial card (big + text side by side) ── */
function EditorialCard({ item, index, onClick }) {
  const isReversed = index % 2 !== 0;
  return (
    <div
      className={`${styles.editorialCard} ${isReversed ? styles.editorialReverse : ""}`}
    >
      <div
        className={styles.editorialImg}
        style={{ background: item.bg }}
        onClick={onClick}
      >
        <PhotoPlaceholder item={item} size="landscape" />
        <div className={styles.photoOverlay}>
          <p className={styles.photoLabel}>{item.label}</p>
        </div>
      </div>
      <div className={styles.editorialText}>
        <div className={styles.editorialTags}>
          {item.tags.map((t) => (
            <span key={t} className={styles.editorialTag}>
              #{t}
            </span>
          ))}
        </div>
        <h3 className={styles.editorialTitle}>{item.label}</h3>
        <p className={styles.editorialDesc}>
          Replace this with a short caption or story about this moment. You can
          add a date, location, or any context you'd like.
        </p>
      </div>
    </div>
  );
}

/* ── SVG placeholder (swap with <img> when you have real photos) ── */
function PhotoPlaceholder({ item, size }) {
  return (
    <div className={styles.placeholder}>
      <div className={styles.placeholderInner}>
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          opacity="0.3"
        >
          <rect
            x="2"
            y="8"
            width="36"
            height="28"
            rx="3"
            stroke="white"
            strokeWidth="1.5"
          />
          <circle cx="14" cy="18" r="4" stroke="white" strokeWidth="1.5" />
          <path
            d="M2 30 L12 22 L20 28 L28 20 L38 28"
            stroke="white"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
        <p className={styles.placeholderHint}>Replace with your photo</p>
      </div>
    </div>
  );
}

/* ── Layout icons ── */
function LayoutIcon({ type }) {
  if (type === "masonry")
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <rect x="0" y="0" width="7" height="9" rx="1" opacity="0.7" />
        <rect x="9" y="0" width="7" height="6" rx="1" opacity="0.7" />
        <rect x="0" y="11" width="7" height="5" rx="1" opacity="0.7" />
        <rect x="9" y="8" width="7" height="8" rx="1" opacity="0.7" />
      </svg>
    );
  if (type === "grid")
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <rect x="0" y="0" width="7" height="7" rx="1" opacity="0.7" />
        <rect x="9" y="0" width="7" height="7" rx="1" opacity="0.7" />
        <rect x="0" y="9" width="7" height="7" rx="1" opacity="0.7" />
        <rect x="9" y="9" width="7" height="7" rx="1" opacity="0.7" />
      </svg>
    );
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <rect x="0" y="0" width="16" height="4" rx="1" opacity="0.7" />
      <rect x="0" y="6" width="16" height="4" rx="1" opacity="0.7" />
      <rect x="0" y="12" width="16" height="4" rx="1" opacity="0.7" />
    </svg>
  );
}
