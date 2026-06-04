// CoursesList.jsx
import { useState, useMemo } from "react";
import styles from "./CoursesList.module.css";
import CourseCard from "./CourseCard";

const CoursesList = ({ courses }) => {
  const [levelFilter, setLevelFilter] = useState("all");
  const [onlyFree, setOnlyFree] = useState(false);
  const [onlyNew, setOnlyNew] = useState(false);
  const [sortBy, setSortBy] = useState("default");
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState("grid");

  const filtered = useMemo(() => {
    let result = [...courses];

    if (search.trim()) {
      result = result.filter((c) =>
        c.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (levelFilter !== "all") {
      result = result.filter((c) => c.level === levelFilter);
    }

    if (onlyFree) {
      result = result.filter((c) => c.isFree);
    }

    if (onlyNew) {
      result = result.filter((c) => c.isNew);
    }

    if (sortBy === "durationAsc") {
      result.sort((a, b) => a.duration - b.duration);
    } else if (sortBy === "durationDesc") {
      result.sort((a, b) => b.duration - a.duration);
    } else if (sortBy === "title") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [courses, levelFilter, onlyFree, onlyNew, sortBy, search]);

  const totalCourses = courses.length;
  const freeCourses = courses.filter((c) => c.isFree).length;
  const avgDuration =
    courses.reduce((sum, c) => sum + c.duration, 0) / courses.length;

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Available Courses</h1>

      {/* Stats */}
      <div className={styles.stats}>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{totalCourses}</div>
          <div className={styles.statLabel}>Total Courses</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{freeCourses}</div>
          <div className={styles.statLabel}>Free Courses</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{avgDuration.toFixed(1)}h</div>
          <div className={styles.statLabel}>Avg Duration</div>
        </div>
      </div>

      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.toolbarGroup}>
          <span className={styles.label}>Level:</span>
          <select
            className={styles.select}
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
          >
            <option value="all">All Levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={onlyFree}
            onChange={(e) => setOnlyFree(e.target.checked)}
          />
          Only Free Courses
        </label>

        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={onlyNew}
            onChange={(e) => setOnlyNew(e.target.checked)}
          />
          Only New Courses
        </label>

        <div className={styles.toolbarGroup}>
          <span className={styles.label}>Sort:</span>
          <select
            className={styles.select}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="durationAsc">Duration ↑</option>
            <option value="durationDesc">Duration ↓</option>
            <option value="title">Title A–Z</option>
          </select>
        </div>

        <input
          className={styles.searchInput}
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className={styles.viewToggle}>
          <button
            className={`${styles.viewBtn} ${viewMode === "grid" ? styles.viewBtnActive : ""}`}
            onClick={() => setViewMode("grid")}
            title="Grid view"
          >
            ⊞
          </button>
          <button
            className={`${styles.viewBtn} ${viewMode === "list" ? styles.viewBtnActive : ""}`}
            onClick={() => setViewMode("list")}
            title="List view"
          >
            ☰
          </button>
        </div>

        <span className={styles.foundCount}>
          Found: {filtered.length} courses
        </span>
      </div>

      {/* Courses */}
      {filtered.length === 0 ? (
        <div className={styles.empty}>No courses match your filters.</div>
      ) : (
        <div className={viewMode === "grid" ? styles.grid : styles.list}>
          {filtered.map((course) => (
            <CourseCard
              key={course.id}
              title={course.title}
              level={course.level}
              isFree={course.isFree}
              isNew={course.isNew}
              duration={course.duration}
              viewMode={viewMode}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CoursesList;
