import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Allprojects.module.css";
import { PROJECTS, PROJECT_CATEGORIES } from "../../data/siteData";
import { ProjectCard } from "../../components/Projects/Projects";
import Sidebar from "../../components/Sidebar/Sidebar";
import { LogoIcon } from "../../components/Icons";

export default function AllProjects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = PROJECTS.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.desc.toLowerCase().includes(search.toLowerCase()) ||
      p.tech.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <div className={styles.page}>
      <Sidebar />

      <div className={styles.main}>
        {/* Top bar */}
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
              <span className={styles.hash}>#</span>all-projects
            </h1>
            <p className={styles.subtitle}>
              Complete list of things I've built — backends, frontends, devops
              and everything in between.
            </p>
          </div>

          {/* Controls */}
          <div className={styles.controls}>
            <div className={styles.searchWrap}>
              <SearchIcon />
              <input
                className={styles.search}
                placeholder="Search by name, tech, description..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  className={styles.clearBtn}
                  onClick={() => setSearch("")}
                >
                  ✕
                </button>
              )}
            </div>

            <div className={styles.filters}>
              {PROJECT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className={`${styles.filter} ${activeCategory === cat ? styles.filterActive : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Count */}
          <p className={styles.count}>
            <span className={styles.countNum}>{filtered.length}</span> project
            {filtered.length !== 1 ? "s" : ""} found
          </p>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className={styles.grid}>
              {filtered.map((p, i) => (
                <ProjectCard key={p.id} project={p} delay={i * 0.06} inView />
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <span className={styles.emptyIcon}>🔍</span>
              <p>No projects match your search.</p>
              <button
                className={styles.resetBtn}
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
    </svg>
  );
}
