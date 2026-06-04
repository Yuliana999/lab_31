// App.jsx
import { courses } from "./coursesData";
import CoursesList from "./components/CoursesList";
import "./App.css";

function App() {
  return (
    <div className="app">
      <CoursesList courses={courses} />
    </div>
  );
}

export default App;
