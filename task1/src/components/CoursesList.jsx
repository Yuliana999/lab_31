// CoursesList.jsx
import styles from "./CoursesList.module.css";
import CourseCard from "./CourseCard";

const CoursesList = ({ courses }) => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Available Courses</h1>
      <div className={styles.grid}>
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            title={course.title}
            level={course.level}
            isFree={course.isFree}
            isNew={course.isNew}
            duration={course.duration}
          />
        ))}
      </div>
    </div>
  );
};

export default CoursesList;
