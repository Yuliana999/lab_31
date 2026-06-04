// CourseCard.jsx
import clsx from "clsx";
import styles from "./CourseCard.module.css";

const CourseCard = ({ title, level, isFree, isNew, duration, viewMode }) => {
  return (
    <div
      className={clsx(
        styles.card,
        {
          [styles.free]: isFree,
          [styles.paid]: !isFree,
          [styles.levelBeginner]: level === "beginner",
          [styles.levelIntermediate]: level === "intermediate",
          [styles.levelAdvanced]: level === "advanced",
          [styles.new]: isNew,
          [styles.cardList]: viewMode === "list",
        }
      )}
    >
      <div className={styles.badges}>
        {isFree && <span className={styles.badgeFree}>FREE ✓</span>}
        {isNew && <span className={styles.badgeNew}>NEW ★</span>}
      </div>

      <h3 className={styles.title}>{title}</h3>
      <p className={styles.info}>
        Level: {level.charAt(0).toUpperCase() + level.slice(1)}
      </p>
      <p className={styles.info}>Duration: {duration} hours</p>
    </div>
  );
};

export default CourseCard;
